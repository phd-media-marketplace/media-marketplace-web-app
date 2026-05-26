import { useCallback, useMemo, useState } from "react";
import { Edit, Plus, RotateCcw, Search, Send, UserPlus, Users, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import InviteTeamMemberDialog from "@/components/universal/InviteTeamMemberDialog";
import Header from "@/components/universal/Header";
import { toast } from "sonner";
import {
  ActivateTeamMember,
  CancelInvitation,
  assignRolesToTeamMember,
  createInvitation,
  DeactivateTeamMember,
  getAllInvitations,
  getRoles,
  getTeamMembers,
  resendInvitation,
} from "../api";
import type { Roles } from "../type";
import { DataTable, type UniversalDataTableColumn } from "@/components/universal/DataTable";
import NoDataCard from "@/components/universal/NoDataCard";

type SettingsTab = "invite" | "members";
type TeamMemberRecord = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Roles[];
  isActive: boolean;
};
type InvitationStatus = "PENDING" | "SENT" | "CANCELED";
type InvitationRecord = TeamMemberRecord & { status?: InvitationStatus };

const TAB_PARAM_KEY = "tab";

const MEMBER_STATUS_STYLES: Record<"ACTIVE" | "INACTIVE", string> = {
  ACTIVE: "bg-green-300 text-green-900 border-green-200",
  INACTIVE: "bg-red-100 text-red-700 border-red-200",
};

const INVITATION_STATUS_STYLES: Record<InvitationStatus, string> = {
  PENDING: "bg-amber-100 text-amber-700 border-amber-200",
  SENT: "bg-blue-100 text-blue-700 border-blue-200",
  CANCELED: "bg-slate-100 text-slate-600 border-slate-200",
};

function getRoleLabel(roles: Roles[]) {
  if (roles.length === 0) {
    return "No role assigned";
  }

  return roles.map((role) => role.name).join(", ");
}

function toNameFromEmail(email: string) {
  const localPart = email.split("@")[0] ?? "";
  const normalized = localPart.replace(/[._-]+/g, " ").trim();
  const words = normalized.length > 0 ? normalized.split(/\s+/) : ["New", "Member"];
  const firstName = words[0]?.charAt(0).toUpperCase() + (words[0]?.slice(1) ?? "");
  const lastName = words[1]?.charAt(0).toUpperCase() + (words[1]?.slice(1) ?? "");

  return {
    firstName: firstName || "New",
    lastName: lastName || "Member",
  };
}

function toArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) {
    return value as T[];
  }

  if (value && typeof value === "object" && Array.isArray((value as { data?: unknown }).data)) {
    return (value as { data: T[] }).data;
  }

  return [];
}

export default function TeamsSettings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [openInviteDialog, setOpenInviteDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMemberRecord | null>(null);
  const [memberSearchQuery, setMemberSearchQuery] = useState("");
  const [inviteSearchQuery, setInviteSearchQuery] = useState("");
  const queryClient = useQueryClient();

  const rolesQuery = useQuery({
    queryKey: ["settings", "roles"],
    queryFn: async () => toArray<Roles>(await getRoles()),
  });

  const teamMembersQuery = useQuery({
    queryKey: ["settings", "teamMembers"],
    queryFn: async () =>
      toArray<TeamMemberRecord>(await getTeamMembers()).map((member) => ({
        ...(member as Partial<TeamMemberRecord>),
        id: (member as Partial<TeamMemberRecord>).id ?? member.email,
        firstName: member.firstName,
        lastName: member.lastName,
        email: member.email,
        role: member.role,
        isActive: member.isActive,
      })) as TeamMemberRecord[],
    
  });

  const invitationsQuery = useQuery({
    queryKey: ["settings", "invitations"],
    queryFn: async () =>
      toArray<InvitationRecord>(await getAllInvitations()).map((invitation) => ({
        ...(invitation as Partial<InvitationRecord>),
        id: (invitation as Partial<InvitationRecord>).id ?? invitation.email,
        firstName: invitation.firstName,
        lastName: invitation.lastName,
        email: invitation.email,
        role: invitation.role,
        isActive: invitation.isActive,
        status: (invitation as Partial<InvitationRecord>).status ?? "PENDING",
      })) as InvitationRecord[],
    
  });

  const members = useMemo(() => (teamMembersQuery.data as TeamMemberRecord[] | undefined) ?? [], [teamMembersQuery.data]);
  const invitations = useMemo(() => (invitationsQuery.data as InvitationRecord[] | undefined) ?? [], [invitationsQuery.data]);
  const roles = useMemo(() => (rolesQuery.data as Roles[] | undefined) ?? [], [rolesQuery.data]);

  const createInvitationMutation = useMutation({
    mutationFn: (payload: Parameters<typeof createInvitation>[0]) => createInvitation(payload),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["settings", "invitations"] });
      queryClient.invalidateQueries({ queryKey: ["settings", "teamMembers"] });
      setOpenInviteDialog(false);
      toast.success(`Invitation sent to ${variables.email}.`);
    },
    onError: () => toast.error("Unable to send invitation."),
  });

  const assignRolesMutation = useMutation({
    mutationFn: ({ id, roleIds }: { id: string; roleIds: string[] }) => assignRolesToTeamMember(id, roleIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings", "teamMembers"] });
      setOpenEditDialog(false);
      setEditingMember(null);
      toast.success("Team member updated successfully.");
    },
    onError: () => toast.error("Unable to update the team member."),
  });

  const activateMemberMutation = useMutation({
    mutationFn: (id: string) => ActivateTeamMember(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings", "teamMembers"] });
      toast.success("Team member activated successfully.");
    },
    onError: () => toast.error("Unable to update the team member status."),
  });

  const deactivateMemberMutation = useMutation({
    mutationFn: (id: string) => DeactivateTeamMember(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings", "teamMembers"] });
      toast.success("Team member deactivated successfully.");
    },
    onError: () => toast.error("Unable to update the team member status."),
  });

  const resendInvitationMutation = useMutation({
    mutationFn: (id: string) => resendInvitation(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings", "invitations"] });
      toast.success(`Invitation resent.`);
    },
    onError: () => toast.error("Unable to resend the invitation."),
  });

  const cancelInvitationMutation = useMutation({
    mutationFn: (id: string) => CancelInvitation(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["settings", "invitations"] });
      toast.success(`Invitation canceled.`);
    },
    onError: () => toast.error("Unable to cancel the invitation."),
  });

  const requestedTab = searchParams.get(TAB_PARAM_KEY);
  const activeTab: SettingsTab = requestedTab === "members" ? "members" : "invite";

  const setActiveTab = useCallback((tab: SettingsTab) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set(TAB_PARAM_KEY, tab);
      return next;
    }, { replace: true });
  }, [setSearchParams]);

  const inviteRoleOptions = useMemo(
    () => roles.map((role) => ({ label: role.name, value: role.id })),
    [roles],
  );

  const activeMemberCount = useMemo(() => members.filter((member) => member.isActive).length, [members]);
  const pendingInvitationCount = useMemo(() => invitations.filter((invitation) => (invitation.status ?? "PENDING") === "PENDING").length, [invitations]);

  // React Query handles loading of roles, members and invitations

  const knownEmails = useMemo(() => {
    const emails = [...members.map((member) => member.email), ...invitations.map((invitation) => invitation.email)];
    return new Set(emails.map((email) => email.toLowerCase()));
  }, [invitations, members]);

  const filteredMembers = useMemo(() => {
    const query = memberSearchQuery.trim().toLowerCase();
    if (!query) return members;

    return members.filter((member) => {
      const fullName = `${member.firstName} ${member.lastName}`.toLowerCase();
      return (
        fullName.includes(query) ||
        member.email.toLowerCase().includes(query) ||
        getRoleLabel(member.role).toLowerCase().includes(query) ||
        (member.isActive ? "active" : "inactive").includes(query)
      );
    });
  }, [memberSearchQuery, members]);

  const filteredInvitations = useMemo(() => {
    const query = inviteSearchQuery.trim().toLowerCase();
    if (!query) {
      return invitations;
    }

    return invitations.filter((invitation) => {
      const fullName = `${invitation.firstName} ${invitation.lastName}`.toLowerCase();
      return (
        fullName.includes(query) ||
        invitation.email.toLowerCase().includes(query) ||
        getRoleLabel(invitation.role).toLowerCase().includes(query) ||
        (invitation.status ?? "PENDING").toLowerCase().includes(query)
      );
    });
  }, [inviteSearchQuery, invitations]);

  const handleInvite = async (email: string, roleId: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const duplicate = knownEmails.has(normalizedEmail);

    if (duplicate) {
      toast.error("This team member already exists.");
      return;
    }

    const selectedRole = roles.find((role) => role.id === roleId);

    if (!selectedRole) {
      toast.error("Select a valid role before sending the invitation.");
      return;
    }

    const { firstName, lastName } = toNameFromEmail(normalizedEmail);
    try {
      await createInvitationMutation.mutateAsync({
        firstName,
        lastName,
        email: normalizedEmail,
        role: [selectedRole],
        isActive: false,
      });
    } catch (error) {
      toast.error("Unable to send invitation.");
      throw error;
    }
  };

  const openMemberEditDialog = useCallback((member: TeamMemberRecord) => {
    setEditingMember(member);
    setOpenEditDialog(true);
  }, []);

  const handleEditMember = async (_email: string, roleId: string) => {
    if (!editingMember) return;

    const selectedRole = roles.find((role) => role.id === roleId);

    if (!selectedRole) {
      toast.error("Select a valid role before saving changes.");
      return;
    }

    try {
      await assignRolesMutation.mutateAsync({ id: editingMember.id, roleIds: [selectedRole.id] });
    } catch (error) {
      toast.error("Unable to update the team member.");
      throw error;
    }
  };

  const handleToggleMemberStatus = useCallback(async (member: TeamMemberRecord) => {
    try {
      if (member.isActive) {
        await deactivateMemberMutation.mutateAsync(member.id);
      } else {
        await activateMemberMutation.mutateAsync(member.id);
      }
    } catch (error) {
      toast.error("Unable to update the team member status.");
      throw error;
    }
  }, [activateMemberMutation, deactivateMemberMutation]);

  const handleResendInvitation = useCallback(async (invitation: InvitationRecord) => {
    try {
      await resendInvitationMutation.mutateAsync(invitation.id);
    } catch (error) {
      toast.error("Unable to resend the invitation.");
      throw error;
    }
  }, [resendInvitationMutation]);

  const handleCancelInvitation = useCallback(async (invitation: InvitationRecord) => {
    try {
      await cancelInvitationMutation.mutateAsync(invitation.id);
    } catch (error) {
      toast.error("Unable to cancel the invitation.");
      throw error;
    }
  }, [cancelInvitationMutation]);

  const memberTableColumns = useMemo<UniversalDataTableColumn<TeamMemberRecord>[]>(() => [
    {
      id: "name",
      header: "Name",
      cell: (member) => <span className="font-medium text-slate-900">{`${member.firstName} ${member.lastName}`}</span>,
      widthPx: 280,
      minWidthPx: 220,
      widthClassName: "w-70",
      minWidthClassName: "min-w-56",
      sticky: true,
      headerClassName: "px-0 pl-4 pr-3",
      cellClassName: "px-0 pl-4 pr-3",
    },
    {
      id: "email",
      header: "Email",
      cell: (member) => <span className="text-sm text-slate-700">{member.email}</span>,
      widthPx: 200,
      minWidthPx: 170,
      widthClassName: "w-50",
      minWidthClassName: "min-w-36",
    },
    {
      id: "roles",
      header: "Roles",
      cell: (member) => <span className="text-sm text-slate-700">{getRoleLabel(member.role)}</span>,
      widthPx: 220,
      minWidthPx: 180,
      widthClassName: "w-56",
      minWidthClassName: "min-w-44",
    },
    {
      id: "status",
      header: "Status",
      cell: (member) => (
        <Badge
          variant="outline"
          className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold ${MEMBER_STATUS_STYLES[member.isActive ? "ACTIVE" : "INACTIVE"]}`}
        >
          {member.isActive ? "ACTIVE" : "INACTIVE"}
        </Badge>
      ),
      widthPx: 140,
      minWidthPx: 120,
      widthClassName: "w-35",
      minWidthClassName: "min-w-30",
    },
    {
      id: "actions",
      header: "Actions",
      headerAlign: "center",
      cell: (member) => (
        <div className="flex items-center justify-evenly gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={`h-8 rounded-md border ${member.isActive ? "border-red-200 text-red-500 hover:bg-red-100" : "border-green-200 text-green-500 hover:bg-green-100"}`}
            onClick={() => void handleToggleMemberStatus(member)}
          >
            {member.isActive ? "Deactivate" : "Activate"}
          </Button>
          <Button
            type="button"
            variant="default"
            size="sm"
            className="h-8 rounded-md border-primary/20 text-white hover:bg-primary/10"
            onClick={() => openMemberEditDialog(member)}
          >
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
        </div>
      ),
      widthPx: 230,
      minWidthPx: 190,
      widthClassName: "w-56",
      minWidthClassName: "min-w-48",
    },
  ], [handleToggleMemberStatus, openMemberEditDialog]);

  const invitationTableColumns = useMemo<UniversalDataTableColumn<InvitationRecord>[]>(() => [
    {
      id: "name",
      header: "Name",
      cell: (invitation) => <span className="font-medium text-slate-900">{`${invitation.firstName} ${invitation.lastName}`}</span>,
      widthPx: 280,
      minWidthPx: 220,
      widthClassName: "w-70",
      minWidthClassName: "min-w-56",
      sticky: true,
      headerClassName: "px-0 pl-4 pr-3",
      cellClassName: "px-0 pl-4 pr-3",
    },
    {
      id: "email",
      header: "Email",
      cell: (invitation) => <span className="text-sm text-slate-700">{invitation.email}</span>,
      widthPx: 220,
      minWidthPx: 180,
      widthClassName: "w-56",
      minWidthClassName: "min-w-44",
    },
    {
      id: "roles",
      header: "Roles",
      cell: (invitation) => <span className="text-sm text-slate-700">{getRoleLabel(invitation.role)}</span>,
      widthPx: 220,
      minWidthPx: 180,
      widthClassName: "w-56",
      minWidthClassName: "min-w-44",
    },
    {
      id: "status",
      header: "Status",
      cell: (invitation) => {
        const invitationStatus = invitation.status ?? "PENDING";

        return (
          <Badge
            variant="outline"
            className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold ${INVITATION_STATUS_STYLES[invitationStatus]}`}
          >
            {invitationStatus}
          </Badge>
        );
      },
      widthPx: 140,
      minWidthPx: 120,
      widthClassName: "w-35",
      minWidthClassName: "min-w-30",
    },
    {
      id: "actions",
      header: "Actions",
      headerAlign: "center",
      cell: (invitation) => (
        <div className="flex items-center justify-evenly gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 rounded-md border border-blue-200 text-blue-600 hover:bg-blue-100"
            onClick={() => void handleResendInvitation(invitation)}
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Resend
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-8 rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100"
            onClick={() => void handleCancelInvitation(invitation)}
          >
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
        </div>
      ),
      widthPx: 250,
      minWidthPx: 210,
      widthClassName: "w-64",
      minWidthClassName: "min-w-52",
    },
  ], [handleCancelInvitation, handleResendInvitation]);

  const inviteHeaderSlot = (
    <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-slate-800">Invitations</h3>
        <Badge variant="outline" className="text-xs">{filteredInvitations.length}</Badge>
      </div>

      <div className="relative w-full sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={inviteSearchQuery}
          onChange={(event) => setInviteSearchQuery(event.target.value)}
          placeholder="Search invitations, email, or role..."
          className="filter-input-field"
        />
      </div>
    </div>
  );

  const memberHeaderSlot = (
    <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-slate-800">Team Members</h3>
        <Badge variant="outline" className="text-xs">{filteredMembers.length}</Badge>
      </div>

      <div className="relative w-full sm:max-w-xs">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={memberSearchQuery}
          onChange={(event) => setMemberSearchQuery(event.target.value)}
          placeholder="Search by name, email, or role..."
          className="filter-input-field"
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6 pb-10">
      <Header
        title="Teams"
        description="Manage invitations, team members, and access levels."
        backbtnVisible={false}
        ctaIcon={Plus}
        ctabtnText="Invite Member"
        ctaFunc={() => {
          setActiveTab("invite");
          setOpenInviteDialog(true);
        }}
      />

      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as SettingsTab)} className="space-y-6">
        <TabsList className="inline-flex h-auto rounded-xl border border-primary/15 bg-white p-1 shadow-sm">
          <TabsTrigger value="invite" className="gap-2 rounded-lg px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">
            <UserPlus className="h-4 w-4" />
            Invite
          </TabsTrigger>
          <TabsTrigger value="members" className="gap-2 rounded-lg px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-white">
            <Users className="h-4 w-4" />
            Members
          </TabsTrigger>
        </TabsList>

        <TabsContent value="invite" className="mt-0 space-y-6">
          <Card className="border border-slate-200 bg-white shadow-sm">
            <CardHeader className="flex flex-col gap-4 border-b border-slate-100 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <CardTitle className="text-lg text-slate-900">Invite new people</CardTitle>
                <p className="mt-1 text-sm text-slate-600">Send invitations from here and track pending invites below.</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-slate-200 text-xs">{roles.length} roles</Badge>
                <Badge variant="outline" className="border-amber-200 text-xs text-amber-700">{pendingInvitationCount} pending</Badge>
                <Badge variant="outline" className="border-green-200 text-xs text-green-700">{activeMemberCount} active members</Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 pt-6">
              <div className="rounded-xl border border-primary/15 bg-primary/5 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">Invite a new team member</p>
                    <p className="text-sm text-slate-600">Choose a role from the current API payload and send the invitation immediately.</p>
                  </div>
                  <Button type="button" className="rounded-lg bg-primary text-white hover:bg-primary/90" onClick={() => setOpenInviteDialog(true)}>
                    <Send className="mr-2 h-4 w-4" />
                    Open Invite Form
                  </Button>
                </div>
              </div>

              <DataTable
                rows={filteredInvitations}
                columns={invitationTableColumns}
                rowKey={(invitation) => invitation.id}
                containerClassName="overflow-hidden rounded-xl border border-slate-200 bg-white"
                headerSlot={inviteHeaderSlot}
                minTableWidthClassName="min-w-220"
                emptyState={
                  <NoDataCard
                    title="No invitations yet"
                    message="Send an invite to start building out your team."
                    btnText="Invite Member"
                    redirectFunc={() => setOpenInviteDialog(true)}
                    className="mx-auto max-w-xl"
                  />
                }
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="members" className="mt-0 space-y-6">
          <DataTable
            rows={filteredMembers}
            columns={memberTableColumns}
            rowKey={(member) => member.id}
            containerClassName="overflow-hidden rounded-xl border border-slate-200 bg-white"
            headerSlot={memberHeaderSlot}
            minTableWidthClassName="min-w-220"
            emptyState={
              <NoDataCard
                title="No team members yet"
                message="Invite team members to collaborate on your agency account."
                btnText="Invite Member"
                redirectFunc={() => setOpenInviteDialog(true)}
                className="mx-auto max-w-xl"
              />
            }
          />
        </TabsContent>
      </Tabs>

      <InviteTeamMemberDialog
        open={openInviteDialog}
        onOpenChange={setOpenInviteDialog}
        onSubmit={(email, roleId) => void handleInvite(email, roleId)}
        inviteRoleOptions={inviteRoleOptions}
        mode="invite"
      />

      <InviteTeamMemberDialog
        open={openEditDialog}
        onOpenChange={(nextOpen) => {
          setOpenEditDialog(nextOpen);
          if (!nextOpen) {
            setEditingMember(null);
          }
        }}
        onSubmit={(email, roleId) => void handleEditMember(email, roleId)}
        inviteRoleOptions={inviteRoleOptions}
        mode="edit"
        title="Edit Team Member"
        description="Adjust team member access without changing their email address."
        submitLabel="Save Changes"
        emailDisabled
        initialValues={{
          email: editingMember?.email ?? "",
          role: editingMember?.role[0]?.id ?? "",
        }}
      />
    </div>
  );
}
