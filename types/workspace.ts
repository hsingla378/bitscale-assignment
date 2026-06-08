export interface WorkspaceMember {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface Workspace {
  id: string;
  name: string;
  email: string;
  isDefault?: boolean;
  members: WorkspaceMember[];
}
