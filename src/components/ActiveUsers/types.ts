export interface ActiveUser {
  userId: string;
  userName: string;
  currentTask?: string;
  currentColumn?: string;
  lastSeen: number;
  isActive: boolean;
}

export interface ActiveUsersProps {
  users: ActiveUser[];
  currentUserId?: string;
}