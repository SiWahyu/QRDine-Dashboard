export const STAFF_ROLES = ["admin", "kitchen", "cashier"] as const;

export type StaffRole = (typeof STAFF_ROLES)[number];

export interface StaffType {
  id: number;
  name: string;
  email: string;
  role: StaffRole;
  created_at: string;
}

export interface StaffResponse {
  data: StaffType[];
}

export interface StaffMutationResponse {
  message: string;
  data?: StaffType;
}

export interface StaffDeleteResponse {
  message: string;
}

export interface CreateStaffPayload {
  name: string;
  email: string;
  role: StaffRole;
  password: string;
}

export interface UpdateStaffPayload {
  name: string;
  email: string;
  role: StaffRole;
  password?: string;
}
