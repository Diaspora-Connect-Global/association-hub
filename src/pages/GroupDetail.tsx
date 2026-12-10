import { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Lock, Globe, ShieldAlert, Users } from "lucide-react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useT } from "@/hooks/useT";
import { getGroup, getGroupMembers } from "@/services/graphql/groups/queries";
import type { Group, GroupMember } from "@/services/graphql/groups/types";
import OverviewTab from "@/components/groups/OverviewTab";
import MembersTab from "@/components/groups/MembersTab";
import InvitationsTab from "@/components/groups/InvitationsTab";
import JoinRequestsTab from "@/components/groups/JoinRequestsTab";
import BlockedTab from "@/components/groups/BlockedTab";
import SettingsTab from "@/components/groups/SettingsTab";
import ChatTab from "@/components/groups/ChatTab";
import { graphqlErrorMessage } from "@/lib/graphqlErrors";

// Rows fetched per member page. The gateway hard-caps a group member page at
// 200; keep this under that so `hasMore` reliably drives the "Load more" control.
const MEMBERS_PAGE_SIZE = 50;

function PrivacyBadge({ privacy }: { privacy: Group["privacy"] }) {
  const Icon =
    privacy === "PUBLIC" ? Globe : privacy === "SECRET" ? ShieldAlert : Lock;
  const label = privacy.charAt(0) + privacy.slice(1).toLowerCase();
  return (
    <Badge variant="secondary" className="gap-1">
      <Icon className="h-3 w-3" />
      {label}
    </Badge>
  );
}

export default function GroupDetail() {
  const { groupId } = useParams<{ groupId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const t = useT();

  const [group, setGroup] = useState<Group | null>(null);
  const [members, setMembers] = useState<GroupMember[]>([]);
  const [membersTotal, setMembersTotal] = useState(0);
  const [membersHasMore, setMembersHasMore] = useState(false);
  const [loadingMoreMembers, setLoadingMoreMembers] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState("overview");

  const reload = useCallback(async () => {
    if (!groupId) return;
    setLoading(true);
    setError(null);
    try {
      const [g, m] = await Promise.all([
        getGroup(groupId),
        getGroupMembers(groupId, MEMBERS_PAGE_SIZE, 0),
      ]);
      setGroup(g);
      setMembers(m.members);
      setMembersTotal(m.total ?? m.members.length);
      setMembersHasMore(m.hasMore ?? false);
    } catch (err) {
      setError(graphqlErrorMessage(err, "Failed to load group"));
    } finally {
      setLoading(false);
    }
  }, [groupId]);

  const loadMoreMembers = useCallback(async () => {
    if (!groupId) return;
    setLoadingMoreMembers(true);
    try {
      const m = await getGroupMembers(groupId, MEMBERS_PAGE_SIZE, members.length);
      setMembers((prev) => [...prev, ...m.members]);
      setMembersTotal(m.total ?? members.length + m.members.length);
      setMembersHasMore(m.hasMore ?? false);
    } catch (err) {
      toast({
        title: "Load more failed",
        description: graphqlErrorMessage(err, t.errorTryAgain),
        variant: "destructive",
      });
    } finally {
      setLoadingMoreMembers(false);
    }
  }, [groupId, members.length, toast, t]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const handleDeleted = () => {
    toast({ title: "Group deleted" });
    navigate("/groups");
  };

  const handleUpdated = (updated: Group) => {
    setGroup((prev) => (prev ? { ...prev, ...updated } : updated));
  };

  return (
    <AdminLayout title={group?.name ?? "Group"} subtitle="Group administration">
      {!groupId ? (
        <div className="text-sm text-muted-foreground">Invalid group id.</div>
      ) : loading && !group ? (
        <div className="flex items-center gap-2 text-muted-foreground py-12 justify-center">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading group…
        </div>
      ) : error || !group ? (
        <div className="space-y-4">
          <Button variant="ghost" size="sm" onClick={() => navigate("/groups")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to groups
          </Button>
          <div className="text-destructive text-sm">{error ?? "Group not found"}</div>
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/groups")}
              className="-ml-2 mb-2 text-muted-foreground"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to groups
            </Button>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-display font-bold text-foreground break-words">{group.name}</h1>
                <div className="flex flex-wrap lg:flex-nowrap items-center gap-x-3 gap-y-1 mt-2">
                  <PrivacyBadge privacy={group.privacy} />
                  <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {group.memberCount} members
                  </span>
                  {group.category && (
                    <span className="text-sm text-muted-foreground">{group.category}</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <Tabs value={tab} onValueChange={setTab} className="space-y-4">
            <TabsList className="w-full justify-start overflow-x-auto [&>*]:shrink-0">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="members">Members</TabsTrigger>
              <TabsTrigger value="chat">Chat</TabsTrigger>
              <TabsTrigger value="invitations">Invitations</TabsTrigger>
              <TabsTrigger value="requests">Join Requests</TabsTrigger>
              <TabsTrigger value="blocked">Blocked</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <OverviewTab group={group} />
            </TabsContent>

            <TabsContent value="members">
              <MembersTab
                groupId={group.id}
                members={members}
                total={membersTotal}
                hasMore={membersHasMore}
                loadingMore={loadingMoreMembers}
                onLoadMore={loadMoreMembers}
                onChanged={reload}
              />
            </TabsContent>

            <TabsContent value="chat">
              <ChatTab groupId={group.id} members={members} />
            </TabsContent>

            <TabsContent value="invitations">
              <InvitationsTab groupId={group.id} />
            </TabsContent>

            <TabsContent value="requests">
              <JoinRequestsTab groupId={group.id} onChanged={reload} />
            </TabsContent>

            <TabsContent value="blocked">
              <BlockedTab groupId={group.id} />
            </TabsContent>

            <TabsContent value="settings">
              <SettingsTab
                group={group}
                members={members}
                onUpdated={handleUpdated}
                onDeleted={handleDeleted}
              />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </AdminLayout>
  );
}
