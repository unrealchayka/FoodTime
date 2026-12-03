export type SettingsTab = "appearance" | "notifications" | "language" | "security";

export type SettingsState = {
  theme: string;
  language: string;
  currency: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  orderUpdates: boolean;
  twoFactor: boolean;
};