import { apiFetch } from "@/lib/client";
import type {
  CreateStaffPayload,
  StaffDeleteResponse,
  StaffMutationResponse,
  StaffResponse,
  UpdateStaffPayload,
} from "@/types/staff";

export const getStaff = async () => {
  const res = await apiFetch<StaffResponse>("/admin/users", {
    cache: "no-store",
  });

  return res.data;
};

export const createStaff = async (data: CreateStaffPayload) => {
  return apiFetch<StaffMutationResponse>("/admin/users", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const updateStaff = async (id: number, data: UpdateStaffPayload) => {
  return apiFetch<StaffMutationResponse>(`/admin/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
};

export const deleteStaff = async (id: number) => {
  return apiFetch<StaffDeleteResponse>(`/admin/users/${id}`, {
    method: "DELETE",
  });
};
