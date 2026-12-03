export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  ip?: string;
  read: boolean;
  createdAt: string;
}
