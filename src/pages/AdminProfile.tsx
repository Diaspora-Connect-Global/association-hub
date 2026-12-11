import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  User,
  Shield,
  Upload,
  Eye,
  EyeOff,
  Phone,
  Mail,
  Trash2,
} from "lucide-react";
import { useT } from "@/hooks/useT";
import {
  useGetCurrentAdmin,
  useUpdateAdminProfile,
  useUpdateAdminPassword,
  useAdminAvatarUpload,
} from "@/hooks/adminProfile";
import { AdminTwoFactorCard } from "@/components/profile/AdminTwoFactorCard";
import { passwordIssue } from "@/lib/setPassword";
import { signOutAdmin } from "@/stores/adminAuthStore";
import { toast } from "@/hooks/use-toast";

// ── Schemas ─────────────────────────────────────────────────────────────────

const personalInfoSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(60),
  lastName: z.string().trim().min(1, "Last name is required").max(60),
  // Optional; spaces, dashes and brackets are stripped, then it must be international (+233...).
  phone: z
    .string()
    .max(32)
    .optional()
    .or(z.literal(""))
    .refine((v) => !v || /^\+[1-9]\d{6,14}$/.test(v.replace(/[\s()-]/g, "")), {
      message: "Use international format, for example +233201234567",
    }),
});
type PersonalInfoValues = z.infer<typeof personalInfoSchema>;

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(1, "New password is required"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
type PasswordValues = z.infer<typeof passwordSchema>;

// ── Component ────────────────────────────────────────────────────────────────

export default function AdminProfile() {
  const t = useT();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { hash } = useLocation();
  const initialTab = searchParams.get("tab") === "security" ? "security" : "personal";
  const twoFactorRef = useRef<HTMLDivElement>(null);

  // Password visibility toggles
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Avatar upload
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatarUrl, setAvatarUrl] = useState<string>("");

  // Hooks
  const { profile, loading: profileLoading, fetchProfile } = useGetCurrentAdmin();
  const { loading: saving, saveProfile } = useUpdateAdminProfile();
  const { changePassword, loading: changingPassword } = useUpdateAdminPassword();
  const { uploadAvatar, uploading } = useAdminAvatarUpload();

  // ── Personal Info Form ───────────────────────────────────────────────────
  const {
    register: registerPersonal,
    handleSubmit: handleSubmitPersonal,
    reset: resetPersonalForm,
    formState: { errors: personalErrors, isSubmitting: isSubmittingPersonal },
  } = useForm<PersonalInfoValues>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: { firstName: "", lastName: "", phone: "" },
  });

  // ── Password Form ────────────────────────────────────────────────────────
  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    reset: resetPasswordForm,
    setError: setPasswordFormError,
    formState: { errors: passwordErrors, isSubmitting: isSubmittingPassword },
  } = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  // Populate personal form and avatar when profile loads
  useEffect(() => {
    if (!profile) return;
    resetPersonalForm({
      firstName: profile.firstName ?? "",
      lastName: profile.lastName ?? "",
      phone: profile.phone ?? "",
    });
    setAvatarUrl(profile.avatarUrl ?? "");
  }, [profile, resetPersonalForm]);

  // Arriving from the two-step recommendation: bring the card into view once the tab has rendered.
  useEffect(() => {
    if (hash !== "#two-factor") return;
    const id = window.setTimeout(() => twoFactorRef.current?.scrollIntoView?.({ block: "center" }), 150);
    return () => window.clearTimeout(id);
  }, [hash]);

  // ── Handlers ─────────────────────────────────────────────────────────────

  const handleSave = async (values: PersonalInfoValues) => {
    await saveProfile({
      firstName: values.firstName.trim() || undefined,
      lastName: values.lastName.trim() || undefined,
      phone: values.phone?.replace(/[\s()-]/g, "") || undefined,
    });
  };

  const handleAvatarFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const { readUrl, avatarKey } = await uploadAvatar(file);
        // A refused save resolves with success: false; only show the new photo when it was kept.
        const saved = await saveProfile({ avatarKey });
        if (saved.success) setAvatarUrl(readUrl);
      } catch {
        // error toast already shown by the hooks
      } finally {
        // reset the input so the same file can be re-selected
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    },
    [uploadAvatar, saveProfile],
  );

  const handleRemovePhoto = async () => {
    try {
      const saved = await saveProfile({ avatarKey: "" });
      if (saved.success) setAvatarUrl("");
    } catch {
      // error toast already shown by the hook
    }
  };

  const handlePasswordChange = async (values: PasswordValues) => {
    const issue = passwordIssue(values.newPassword);
    if (issue) {
      setPasswordFormError("newPassword", {
        type: "manual",
        message: t[`setPassword${issue[0].toUpperCase()}${issue.slice(1)}` as keyof typeof t],
      });
      return;
    }
    try {
      const result = await changePassword(values.currentPassword, values.newPassword);
      // A refusal resolves with success: false (toast already shown) — keep the typed values.
      if (result.success) {
        resetPasswordForm();
        // Every other session of this admin ends at its next refresh, so sign in again here too.
        toast({ title: t.adminSecPasswordChangedTitle, description: t.adminSecPasswordChangedBody });
        signOutAdmin();
        navigate("/login", { replace: true });
      }
    } catch {
      // error toast already shown by hook
    }
  };

  // ── Derived ───────────────────────────────────────────────────────────────
  const firstInitial = profile?.firstName?.[0] ?? "";
  const lastInitial = profile?.lastName?.[0] ?? "";
  const initials = `${firstInitial}${lastInitial}`.toUpperCase();

  return (
    <AdminLayout
      title="My Profile"
      subtitle="Manage your personal information and security settings"
    >
      {/* Hidden file input for avatar */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleAvatarFileChange}
      />

      {/* Header Actions */}
      <div className="mb-6 flex flex-wrap lg:flex-nowrap items-center justify-end gap-3">
        <Button
          variant="outline"
          onClick={() => resetPersonalForm()}
          disabled={saving || profileLoading || isSubmittingPersonal}
        >
          {t.cancel}
        </Button>
        <Button
          onClick={handleSubmitPersonal(handleSave)}
          disabled={saving || profileLoading || isSubmittingPersonal || uploading}
        >
          {saving || isSubmittingPersonal ? t.loading : t.saveChanges}
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue={initialTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 bg-muted p-1 rounded-lg max-w-md">
          <TabsTrigger value="personal" className="flex items-center gap-2 body-small">
            <User className="h-4 w-4" />
            Personal Info
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2 body-small">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
        </TabsList>

        {/* ── Personal Information Tab ─────────────────────────────────── */}
        <TabsContent value="personal">
          <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
            <div className="mb-6">
              <h3 className="section-header">Personal Information</h3>
              <p className="body-small text-muted-foreground mt-1">
                Update your personal details and profile picture.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Avatar */}
              <div className="space-y-4 lg:col-span-2">
                <Label className="label-small">Profile Picture</Label>
                <div className="flex flex-wrap lg:flex-nowrap items-center gap-4 sm:gap-6">
                  <Avatar className="h-24 w-24 border-4 border-primary/20">
                    <AvatarImage
                      src={avatarUrl}
                      alt={`${profile?.firstName ?? ""} ${profile?.lastName ?? ""}`}
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-semibold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2"
                      disabled={uploading}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="h-4 w-4" />
                      {uploading ? "Uploading…" : "Upload New Photo"}
                    </Button>
                    {avatarUrl && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-2 text-destructive hover:text-destructive"
                        disabled={saving || uploading}
                        onClick={handleRemovePhoto}
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove Photo
                      </Button>
                    )}
                    <p className="caption-small text-muted-foreground">
                      JPG, PNG or WebP. Max 5MB.
                    </p>
                  </div>
                </div>
              </div>

              {/* First Name */}
              <div className="space-y-2">
                <Label htmlFor="firstName" className="label-small">
                  First Name
                </Label>
                <Input
                  id="firstName"
                  placeholder={profileLoading ? "—" : "Enter your first name"}
                  disabled={profileLoading}
                  {...registerPersonal("firstName")}
                />
                {personalErrors.firstName && (
                  <p className="text-xs text-destructive mt-1">
                    {personalErrors.firstName.message}
                  </p>
                )}
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <Label htmlFor="lastName" className="label-small">
                  Last Name
                </Label>
                <Input
                  id="lastName"
                  placeholder={profileLoading ? "—" : "Enter your last name"}
                  disabled={profileLoading}
                  {...registerPersonal("lastName")}
                />
                {personalErrors.lastName && (
                  <p className="text-xs text-destructive mt-1">
                    {personalErrors.lastName.message}
                  </p>
                )}
              </div>

              {/* Email (read-only) */}
              <div className="space-y-2">
                <Label htmlFor="email" className="label-small flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={profile?.email ?? ""}
                  readOnly
                  placeholder={profileLoading ? "—" : "your@email.com"}
                  className="bg-muted cursor-default"
                />
                <p className="caption-small text-muted-foreground">
                  Used for login and notifications.
                </p>
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="label-small flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder={profileLoading ? "—" : "+233 55 555 5555"}
                  disabled={profileLoading}
                  {...registerPersonal("phone")}
                />
                {personalErrors.phone && (
                  <p className="text-xs text-destructive mt-1">
                    {personalErrors.phone.message}
                  </p>
                )}
                <p className="caption-small text-muted-foreground">
                  Optional. Used for SMS notifications and 2FA.
                </p>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* ── Security Tab ──────────────────────────────────────────────── */}
        <TabsContent value="security">
          <div className="space-y-6">
            {/* Password Change */}
            <div className="rounded-xl border border-border bg-card p-4 sm:p-6">
              <div className="mb-6">
                <h3 className="section-header">{t.changePassword}</h3>
                <p className="body-small text-muted-foreground mt-1">
                  Update your password to keep your account secure.
                </p>
              </div>

              <div className="grid gap-4 max-w-md">
                {/* Current Password */}
                <div className="space-y-2">
                  <Label htmlFor="currentPassword" className="label-small">
                    Current Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="currentPassword"
                      type={showCurrentPassword ? "text" : "password"}
                      placeholder="Enter current password"
                      className="pr-10"
                      {...registerPassword("currentPassword")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showCurrentPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {passwordErrors.currentPassword && (
                    <p className="text-xs text-destructive mt-1">
                      {passwordErrors.currentPassword.message}
                    </p>
                  )}
                </div>

                {/* New Password */}
                <div className="space-y-2">
                  <Label htmlFor="newPassword" className="label-small">
                    New Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showNewPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      className="pr-10"
                      {...registerPassword("newPassword")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showNewPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {passwordErrors.newPassword && (
                    <p className="text-xs text-destructive mt-1">
                      {passwordErrors.newPassword.message}
                    </p>
                  )}
                  <p className="caption-small text-muted-foreground">
                    {t.setPasswordRules}
                  </p>
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="label-small">
                    Confirm New Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm new password"
                      className="pr-10"
                      {...registerPassword("confirmPassword")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {passwordErrors.confirmPassword && (
                    <p className="text-xs text-destructive mt-1">
                      {passwordErrors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <Button
                  onClick={handleSubmitPassword(handlePasswordChange)}
                  disabled={changingPassword || isSubmittingPassword}
                  className="w-fit mt-2"
                >
                  {changingPassword || isSubmittingPassword ? t.loading : "Update Password"}
                </Button>
              </div>
            </div>

            {/* Two-Factor Authentication (admin operations: app or email codes) */}
            <div id="two-factor" ref={twoFactorRef} className="scroll-mt-24">
              <AdminTwoFactorCard
                initialMethod={profile?.twoFactorMethod}
                onChanged={() => void fetchProfile()}
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>

    </AdminLayout>
  );
}
