import { useEffect, useState } from "react";
import {
  Loader2,
  Plus,
  Search,
  Shield,
  UserCog,
  X,
  AlertCircle,
  MoreHorizontal,
  ShieldOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { useT } from "@/hooks/useT";
import { useRoleT } from "@/hooks/useRoleT";
import {
  ASSOCIATION_ADMIN_TYPES,
  roleTypeLabel,
  type AdminRoleTypeOption,
} from "@/constants/adminPermissions";
import { useAdminAuthStore, decodeAdminJwt } from "@/stores/adminAuthStore";
import { filterGrantableRoleTypes } from "@/lib/adminAccess";
import { DeactivateAdminDialog } from "@/pages/roles/DeactivateAdminDialog";
import {
  listAdmins,
  createAdmin,
  getAdminById,
  getRoleDefinitions,
  assignAdminRole,
  revokeAdminRole,
  updateAdminStatus,
  resetAdminTwoFactor,
  type AdminAccount,
  type AdminRoleAssignment,
  type RoleDefinition,
} from "@/services/graphql/admin-management";
import { graphqlErrorMessage, safeServerMessage } from "@/lib/graphqlErrors";
import { adminErrorCode } from "@/lib/adminSecurityErrors";
import { Textarea } from "@/components/ui/textarea";

interface AdminsTabProps {
  associationId: string;
  /**
   * Creating admins, assigning / revoking roles and (de)activating accounts.
   * Built-in admins only — a custom role (even with "Manage roles") sees the
   * list read-only, matching the backend.
   */
  canManageAccounts?: boolean;
}

/**
 * Human-readable name for a single role assignment. Custom-role assignments
 * carry a `roleDefinitionId`; resolve it against the loaded role definitions and
 * show the custom role's name instead of the raw "CUSTOM" role type.
 */
function assignmentRoleName(
  r: AdminRoleAssignment,
  roleDefs: RoleDefinition[],
): string {
  if (r.roleDefinitionId) {
    const def = roleDefs.find((d) => d.id === r.roleDefinitionId);
    if (def) return def.name;
  }
  return roleTypeLabel(r.roleType);
}

/** True when the admin has at least one role scoped to this association. */
function hasRoleHere(admin: AdminAccount, associationId: string): boolean {
  return admin.roles.some(
    (r) => r.scopeType === "ASSOCIATION" && r.scopeId === associationId,
  );
}

/** Merge an admin into the list, replacing any existing entry with the same id. */
function upsertAdmin(list: AdminAccount[], admin: AdminAccount): AdminAccount[] {
  const idx = list.findIndex((a) => a.id === admin.id);
  if (idx === -1) return [admin, ...list];
  const next = [...list];
  // getAdminById does not carry the two-step field: keep what the list already knew.
  next[idx] = { ...admin, twoFactorMethod: admin.twoFactorMethod ?? list[idx].twoFactorMethod };
  return next;
}

/** True when the admin has two-step verification (EMAIL or TOTP). */
function twoStepOn(admin: AdminAccount): boolean {
  return admin.twoFactorMethod === "EMAIL" || admin.twoFactorMethod === "TOTP";
}

const RESET_REASON_MAX = 500;

interface ResetTwoStepDialogProps {
  admin: AdminAccount | null;
  onOpenChange: (open: boolean) => void;
  onReset: (adminId: string, method: string) => void;
}

/** Confirms, then turns off another admin's two-step verification. Shows the email, never an id. */
export function ResetTwoStepDialog({ admin, onOpenChange, onReset }: ResetTwoStepDialogProps) {
  const t = useT();
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messageFor = (err: unknown): string => {
    switch (adminErrorCode(err)) {
      case "ADMIN_NOT_FOUND":
        return t.adminsResetTwoStepNotFound;
      case "ADMIN_NOT_ALLOWED":
        return t.adminsResetTwoStepNotAllowed;
      case "ADMIN_CANNOT_RESET_SELF":
        return t.adminsResetTwoStepSelf;
      case "RATE_LIMITED":
        return t.adminsResetTwoStepRateLimited;
      default:
        return t.adminsResetTwoStepFailed;
    }
  };

  const close = (open: boolean) => {
    if (busy) return;
    if (!open) {
      setReason("");
      setError(null);
    }
    onOpenChange(open);
  };

  const confirm = async () => {
    if (!admin) return;
    setBusy(true);
    setError(null);
    try {
      const result = await resetAdminTwoFactor(admin.id, reason);
      toast({ title: t.adminsResetTwoStepDone });
      onReset(admin.id, result?.method ?? "NONE");
      setReason("");
      onOpenChange(false);
    } catch (err) {
      setError(messageFor(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={!!admin} onOpenChange={close}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.adminsResetTwoStepTitle}</DialogTitle>
          <DialogDescription>
            {admin?.email}. {t.adminsResetTwoStepBody}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="reset-two-step-reason">{t.adminsResetTwoStepReason}</Label>
          <Textarea
            id="reset-two-step-reason"
            value={reason}
            maxLength={RESET_REASON_MAX}
            rows={3}
            onChange={(e) => setReason(e.target.value)}
            disabled={busy}
          />
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => close(false)} disabled={busy}>
            {t.cancel}
          </Button>
          <Button variant="destructive" onClick={confirm} disabled={busy}>
            {busy && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {t.adminsResetTwoStepConfirm}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function AdminsTab({ associationId, canManageAccounts = true }: AdminsTabProps) {
  const t = useT();
  const rt = useRoleT();
  const authAdmin = useAdminAuthStore((s) => s.admin);
  const accessToken = useAdminAuthStore((s) => s.accessToken);
  const jwt = decodeAdminJwt(accessToken);
  // Only roles the server lets this admin give: strictly below their own.
  const roleTypes = filterGrantableRoleTypes(ASSOCIATION_ADMIN_TYPES, authAdmin, jwt);

  const [admins, setAdmins] = useState<AdminAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [rowBusy, setRowBusy] = useState<string | null>(null);

  const [lookupId, setLookupId] = useState("");
  const [lookingUp, setLookingUp] = useState(false);

  const [createOpen, setCreateOpen] = useState(false);
  const [assignTarget, setAssignTarget] = useState<AdminAccount | null>(null);
  const [resetTarget, setResetTarget] = useState<AdminAccount | null>(null);
  const [deactivateTarget, setDeactivateTarget] = useState<AdminAccount | null>(null);

  // Only an association owner may reset another admin's two-step verification.
  const isOwner = jwt?.role === "ASSOCIATION_ADMIN";
  const isOwnRow = (admin: AdminAccount) =>
    admin.id === authAdmin?.id || (!!jwt?.sub && admin.id === jwt.sub);

  // Role definitions for this association. Used to (a) offer custom roles in the
  // assign dialog and (b) resolve custom-role names when displaying assignments.
  const [roleDefs, setRoleDefs] = useState<RoleDefinition[]>([]);
  const customRoles = roleDefs.filter((r) => !r.isSystem);
  const taken = takenBuiltInRoles(admins, associationId);

  // The server limits this association's own admins to its list, so an admin in it
  // with no role left is one of theirs. The platform team gets everybody's.
  const listIsOurs = jwt?.scopeType === "ASSOCIATION" && jwt.scopeId === associationId;

  const fetchAdmins = async () => {
    if (!associationId) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await listAdmins({ limit: 100 });
      const scoped = (res.admins ?? []).filter(
        (a) => hasRoleHere(a, associationId) || (listIsOurs && a.roles.length === 0),
      );
      setAdmins(scoped);
    } catch (err) {
      // listAdmins may be unavailable to association admins — degrade gracefully
      // to the manual "look up by ID" + session-created flow rather than blocking.
      setError(graphqlErrorMessage(err, t.adminsErrorLoad));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchAdmins();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [associationId]);

  useEffect(() => {
    if (!associationId) return;
    let active = true;
    void (async () => {
      try {
        const res = await getRoleDefinitions("ASSOCIATION", associationId);
        if (!active) return;
        // Strict scope isolation: only surface roles belonging to THIS association.
        setRoleDefs(
          (res.roles ?? []).filter(
            (r) => r.scopeType === "ASSOCIATION" && r.scopeId === associationId,
          ),
        );
      } catch {
        /* best-effort: custom roles simply won't be offered */
      }
    })();
    return () => {
      active = false;
    };
  }, [associationId]);

  const refreshAdmin = async (adminId: string) => {
    try {
      const res = await getAdminById(adminId);
      if (res.success && res.admin) {
        setAdmins((prev) => upsertAdmin(prev, res.admin as AdminAccount));
      }
    } catch {
      /* best-effort refresh */
    }
  };

  const patchAdmin = (adminId: string, patch: Partial<AdminAccount>) =>
    setAdmins((prev) => prev.map((a) => (a.id === adminId ? { ...a, ...patch } : a)));

  const handleLookup = async () => {
    const id = lookupId.trim();
    if (!id) return;
    setLookingUp(true);
    try {
      const res = await getAdminById(id);
      if (res.success && res.admin) {
        setAdmins((prev) => upsertAdmin(prev, res.admin as AdminAccount));
        setLookupId("");
      } else {
        toast({ title: safeServerMessage(res.message, t.adminsErrorLookup), variant: "destructive" });
      }
    } catch (err) {
      toast({
        title: graphqlErrorMessage(err, t.adminsErrorLookup),
        variant: "destructive",
      });
    } finally {
      setLookingUp(false);
    }
  };

  const handleRevoke = async (admin: AdminAccount, assignmentId: string) => {
    setRowBusy(admin.id);
    try {
      const res = await revokeAdminRole(assignmentId);
      if (res.success) {
        toast({ title: safeServerMessage(res.message, t.adminsRoleRevoked) });
        patchAdmin(admin.id, { roles: admin.roles.filter((r) => r.id !== assignmentId) });
        await refreshAdmin(admin.id);
      } else {
        toast({ title: safeServerMessage(res.message, t.adminsErrorRevoke), variant: "destructive" });
      }
    } catch (err) {
      toast({
        title: graphqlErrorMessage(err, t.adminsErrorRevoke),
        variant: "destructive",
      });
    } finally {
      setRowBusy(null);
    }
  };

  const handleActivate = async (admin: AdminAccount) => {
    setRowBusy(admin.id);
    try {
      const res = await updateAdminStatus({ adminId: admin.id, status: "ACTIVE" });
      if (res.success) {
        toast({ title: t.adminsStatusUpdated });
        patchAdmin(admin.id, { status: "ACTIVE" });
      } else {
        toast({ title: safeServerMessage(res.message, t.adminsErrorStatus), variant: "destructive" });
      }
    } catch (err) {
      toast({
        title: graphqlErrorMessage(err, t.adminsErrorStatus),
        variant: "destructive",
      });
    } finally {
      setRowBusy(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">{t.adminsDescription}</p>
        {canManageAccounts ? (
          <Button onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            {t.adminsCreate}
          </Button>
        ) : (
          <p className="text-xs text-muted-foreground">{rt("readOnly")}</p>
        )}
      </div>

      {/* Manual lookup by ID — fallback path when no scoped list is available */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t.adminsLookupPlaceholder}
            className="pl-10"
            value={lookupId}
            onChange={(e) => setLookupId(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void handleLookup();
            }}
          />
        </div>
        <Button
          variant="outline"
          onClick={handleLookup}
          disabled={lookingUp || !lookupId.trim()}
        >
          {lookingUp && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {t.adminsLookup}
        </Button>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-destructive text-sm p-3 rounded-lg bg-destructive/10">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-12 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin mr-2" />
          {t.loading}
        </div>
      ) : admins.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <UserCog className="h-10 w-10 text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground max-w-md">
              {t.adminsEmpty}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>{t.adminsColAdmin}</TableHead>
                <TableHead className="w-40">{t.adminsColType}</TableHead>
                <TableHead>{t.adminsColRoles}</TableHead>
                <TableHead className="w-24">{t.adminsColStatus}</TableHead>
                <TableHead className="w-32">{t.adminsColTwoStep}</TableHead>
                <TableHead className="w-16" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {admins.map((admin) => {
                const associationRoles = admin.roles.filter(
                  (r) => r.scopeType === "ASSOCIATION" && r.scopeId === associationId,
                );
                const isActive = admin.status?.toLowerCase() === "active";
                return (
                  <TableRow key={admin.id} className="group">
                    <TableCell>
                      <div className="flex flex-col min-w-0">
                        {/* Admin/user ids are never displayed. */}
                        <span className="text-sm font-medium text-foreground truncate">
                          {admin.email}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {admin.roles.length > 0 && (
                        <Badge variant="secondary">
                          {roleTypeLabel(admin.adminType)}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1.5">
                        {associationRoles.length === 0 ? (
                          <span className="text-xs text-muted-foreground">
                            {t.adminsNoRoles}
                          </span>
                        ) : (
                          associationRoles.map((r) => (
                            <Badge
                              key={r.id}
                              variant="outline"
                              className="font-normal gap-1"
                            >
                              {assignmentRoleName(r, roleDefs)}
                              {canManageAccounts && (
                                <button
                                  type="button"
                                  aria-label={t.adminsRevoke}
                                  className="ml-0.5 hover:text-destructive disabled:opacity-50"
                                  disabled={rowBusy === admin.id}
                                  onClick={() => handleRevoke(admin, r.id)}
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              )}
                            </Badge>
                          ))
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={isActive ? "default" : "secondary"}>
                        {admin.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {admin.twoFactorMethod ? (
                        <Badge variant={twoStepOn(admin) ? "default" : "outline"} className="font-normal">
                          {twoStepOn(admin) ? t.adminsTwoStepOn : t.adminsTwoStepOff}
                        </Badge>
                      ) : null}
                    </TableCell>
                    <TableCell>
                      {canManageAccounts && (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-foreground"
                            disabled={rowBusy === admin.id}
                          >
                            {rowBusy === admin.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <MoreHorizontal className="h-4 w-4" />
                            )}
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => setAssignTarget(admin)}
                            className="text-foreground"
                          >
                            <Shield className="h-4 w-4 mr-2" />
                            {t.adminsAssignRole}
                          </DropdownMenuItem>
                          {!isOwnRow(admin) && (
                            <DropdownMenuItem
                              onClick={() => (isActive ? setDeactivateTarget(admin) : void handleActivate(admin))}
                              className="text-foreground"
                            >
                              <UserCog className="h-4 w-4 mr-2" />
                              {isActive ? t.adminsDeactivate : t.adminsActivate}
                            </DropdownMenuItem>
                          )}
                          {isOwner && twoStepOn(admin) && !isOwnRow(admin) && (
                            <DropdownMenuItem
                              onClick={() => setResetTarget(admin)}
                              className="text-foreground"
                            >
                              <ShieldOff className="h-4 w-4 mr-2" />
                              {t.adminsResetTwoStep}
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      <CreateAdminDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        associationId={associationId}
        roleTypes={roleTypes}
        customRoles={customRoles}
        taken={taken}
        onCreated={(admin) => setAdmins((prev) => upsertAdmin(prev, admin))}
      />

      <DeactivateAdminDialog
        target={deactivateTarget}
        onOpenChange={(open) => {
          if (!open) setDeactivateTarget(null);
        }}
        onDeactivated={(adminId) => patchAdmin(adminId, { status: "SUSPENDED" })}
      />

      <ResetTwoStepDialog
        admin={resetTarget}
        onOpenChange={(open) => {
          if (!open) setResetTarget(null);
        }}
        onReset={(adminId, method) => patchAdmin(adminId, { twoFactorMethod: method })}
      />

      <AssignRoleDialog
        admin={assignTarget}
        associationId={associationId}
        roleTypes={roleTypes}
        customRoles={customRoles}
        taken={taken}
        onOpenChange={(open) => {
          if (!open) setAssignTarget(null);
        }}
        onAssigned={(adminId) => refreshAdmin(adminId)}
      />
    </div>
  );
}

interface CreateAdminDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  associationId: string;
  roleTypes: AdminRoleTypeOption[];
  /** This association's custom roles, offered next to the built-in types. */
  customRoles: RoleDefinition[];
  /** Built-in roles somebody here already holds (picker values). */
  taken: ReadonlySet<string>;
  onCreated: (admin: AdminAccount) => void;
}

// The role picker encodes each choice as "builtin:<roleType>" or
// "custom:<roleDefinitionId>" so a single <Select> can offer both kinds.
const BUILTIN_PREFIX = "builtin:";
const CUSTOM_PREFIX = "custom:";

/** Picker values of the roles `admin` already holds here; the server refuses them a second time. */
function heldRoleValues(admin: AdminAccount | null, scopeId: string): Set<string> {
  return new Set(
    (admin?.roles ?? [])
      .filter((r) => r.scopeType === "ASSOCIATION" && r.scopeId === scopeId)
      .map((r) => (r.roleDefinitionId ? `${CUSTOM_PREFIX}${r.roleDefinitionId}` : `${BUILTIN_PREFIX}${r.roleType}`)),
  );
}

/** Built-in roles somebody here already has: the server allows one holder each. */
function takenBuiltInRoles(admins: AdminAccount[], scopeId: string): Set<string> {
  return new Set(
    admins.flatMap((a) => [...heldRoleValues(a, scopeId)]).filter((v) => v.startsWith(BUILTIN_PREFIX)),
  );
}

/** Picker values that can be chosen, built-in roles first. */
function selectableRoles(
  roleTypes: AdminRoleTypeOption[],
  customRoles: RoleDefinition[],
  unavailable: ReadonlySet<string>,
): string[] {
  return [
    ...roleTypes.map((r) => `${BUILTIN_PREFIX}${r.value}`),
    ...customRoles.map((r) => `${CUSTOM_PREFIX}${r.id}`),
  ].filter((v) => !unavailable.has(v));
}

const NONE: ReadonlySet<string> = new Set();

/** The two groups of a role picker: built-in roles, then this association's custom roles. */
function RoleOptions({
  roleTypes,
  customRoles,
  taken,
  held = NONE,
}: {
  roleTypes: AdminRoleTypeOption[];
  customRoles: RoleDefinition[];
  /** Built-in roles somebody already holds: shown as such, not selectable. */
  taken: ReadonlySet<string>;
  /** Roles the admin already has: shown, not selectable. */
  held?: ReadonlySet<string>;
}) {
  const rt = useRoleT();
  return (
    <>
      {roleTypes.length > 0 && (
        <SelectGroup>
          <SelectLabel>{rt("admins.builtInRoles")}</SelectLabel>
          {roleTypes.map((r) => {
            const value = `${BUILTIN_PREFIX}${r.value}`;
            return (
              <SelectItem key={value} value={value} disabled={taken.has(value) || held.has(value)}>
                {taken.has(value) ? rt("admins.roleTaken", { role: r.label }) : r.label}
              </SelectItem>
            );
          })}
        </SelectGroup>
      )}
      {customRoles.length > 0 && (
        <SelectGroup>
          <SelectLabel>{rt("admins.customRoles")}</SelectLabel>
          {customRoles.map((r) => (
            <SelectItem
              key={`${CUSTOM_PREFIX}${r.id}`}
              value={`${CUSTOM_PREFIX}${r.id}`}
              disabled={held.has(`${CUSTOM_PREFIX}${r.id}`)}
            >
              {r.name}
            </SelectItem>
          ))}
        </SelectGroup>
      )}
    </>
  );
}

/** admin-service's policy: at least 12 characters (it also refuses breached passwords and reports that). */
const ADMIN_PASSWORD_MIN_LENGTH = 12;

function CreateAdminDialog({
  open,
  onOpenChange,
  associationId,
  roleTypes,
  customRoles,
  taken,
  onCreated,
}: CreateAdminDialogProps) {
  const t = useT();
  const rt = useRoleT();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // The picked role, else the first one that can be given (roles may load after the dialog opens).
  const [picked, setPicked] = useState("");
  const offered = selectableRoles(roleTypes, customRoles, taken);
  const selection = offered.includes(picked) ? picked : (offered[0] ?? "");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setEmail("");
    setPassword("");
    setPicked("");
    setFormError(null);
  }, [open]);

  const handleSubmit = async () => {
    if (!email.trim()) {
      setFormError(t.adminsFormEmailRequired);
      return;
    }
    if (password.length < ADMIN_PASSWORD_MIN_LENGTH) {
      setFormError(rt("admins.passwordTooShort"));
      return;
    }
    if (!selection) {
      setFormError(t.adminsFormTypeRequired);
      return;
    }
    setFormError(null);
    setSaving(true);
    try {
      // A custom role is sent as roleDefinitionId (the server ignores adminType
      // for role purposes then); the built-in path is unchanged.
      const isCustom = selection.startsWith(CUSTOM_PREFIX);
      const res = await createAdmin({
        email: email.trim(),
        password,
        adminType: isCustom ? roleTypes[0]?.value ?? "ASSOCIATION_ADMIN" : selection.slice(BUILTIN_PREFIX.length),
        ...(isCustom ? { roleDefinitionId: selection.slice(CUSTOM_PREFIX.length) } : {}),
        scopeType: "ASSOCIATION",
        scopeId: associationId,
      });
      if (res.success && res.admin) {
        toast({ title: safeServerMessage(res.message, t.adminsFormCreated) });
        onCreated(res.admin);
        onOpenChange(false);
      } else {
        toast({
          title: safeServerMessage(res.message, t.adminsErrorCreate),
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: graphqlErrorMessage(err, t.adminsErrorCreate),
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{t.adminsFormTitle}</DialogTitle>
          <DialogDescription>{t.adminsFormSubtitle}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="admin-email">{t.adminsFormEmail}</Label>
            <Input
              id="admin-email"
              type="email"
              value={email}
              placeholder="admin@example.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="admin-password">{t.adminsFormPassword}</Label>
            <Input
              id="admin-password"
              type="password"
              value={password}
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">{rt("admins.passwordHint")}</p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="admin-role">{t.adminsFormType}</Label>
            <Select value={selection} onValueChange={setPicked}>
              <SelectTrigger id="admin-role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <RoleOptions roleTypes={roleTypes} customRoles={customRoles} taken={taken} />
              </SelectContent>
            </Select>
            {customRoles.length === 0 && (
              <p className="text-xs text-muted-foreground">{rt("admins.noCustomRoles")}</p>
            )}
          </div>

          {formError && <p className="text-sm text-destructive">{formError}</p>}
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={saving}
          >
            {t.cancel}
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={saving || !selection}
          >
            {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {t.adminsFormSubmit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

interface AssignRoleDialogProps {
  admin: AdminAccount | null;
  associationId: string;
  roleTypes: AdminRoleTypeOption[];
  customRoles: RoleDefinition[];
  /** Built-in roles somebody here already holds (picker values). */
  taken?: ReadonlySet<string>;
  onOpenChange: (open: boolean) => void;
  onAssigned: (adminId: string) => void;
}

export function AssignRoleDialog({
  admin,
  associationId,
  roleTypes,
  customRoles,
  taken = NONE,
  onOpenChange,
  onAssigned,
}: AssignRoleDialogProps) {
  const t = useT();
  const rt = useRoleT();
  const held = heldRoleValues(admin, associationId);
  const offered = selectableRoles(roleTypes, customRoles, new Set([...held, ...taken]));
  // The picked value, else the first role that can be given to this admin.
  const [picked, setPicked] = useState("");
  const selection = offered.includes(picked) ? picked : (offered[0] ?? "");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setPicked("");
  }, [admin]);

  const handleSubmit = async () => {
    if (!admin || !selection) return;
    setSaving(true);
    try {
      // Send EITHER a built-in roleType OR a custom roleDefinitionId — never both.
      const base = {
        adminId: admin.id,
        scopeType: "ASSOCIATION",
        scopeId: associationId,
      };
      const input = selection.startsWith(CUSTOM_PREFIX)
        ? { ...base, roleDefinitionId: selection.slice(CUSTOM_PREFIX.length) }
        : { ...base, roleType: selection.slice(BUILTIN_PREFIX.length) };
      const res = await assignAdminRole(input);
      if (res.success) {
        toast({ title: safeServerMessage(res.message, t.adminsRoleAssigned) });
        onAssigned(admin.id);
        onOpenChange(false);
      } else {
        toast({ title: safeServerMessage(res.message, t.adminsErrorAssign), variant: "destructive" });
      }
    } catch (err) {
      toast({
        title: graphqlErrorMessage(err, t.adminsErrorAssign),
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={!!admin} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t.adminsAssignFormTitle}</DialogTitle>
          <DialogDescription>
            {admin?.email
              ? `${t.adminsAssignFormSubtitle} ${admin.email}`
              : t.adminsAssignFormTitle}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-1.5 py-2">
          <Label>{t.adminsAssignFormRole}</Label>
          <Select value={selection} onValueChange={setPicked}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <RoleOptions roleTypes={roleTypes} customRoles={customRoles} taken={taken} held={held} />
            </SelectContent>
          </Select>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={saving}
          >
            {t.cancel}
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={saving || !selection}
          >
            {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {t.adminsAssignFormSubmit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
