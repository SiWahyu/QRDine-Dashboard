"use server";

import { ApiError } from "@/lib/api-error";
import type { CreateStaffPayload, UpdateStaffPayload } from "@/types/staff";
import type {
  CreateStaffFormValues,
  UpdateStaffFormValues,
} from "../schemas/staffSchema";
import {
  createStaff,
  deleteStaff,
  updateStaff,
} from "../services/staff.service";

export async function createStaffAction(data: CreateStaffFormValues) {
  const payload: CreateStaffPayload = {
    name: data.name,
    email: data.email,
    role: data.role,
    password: data.password,
  };

  try {
    const res = await createStaff(payload);

    return {
      success: true,
      message: res.message,
      staff: res.data,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        message: error.message,
        errors: error.errors,
        code: error.code,
      };
    }

    return {
      success: false,
      message: "Failed to create staff",
    };
  }
}

export async function updateStaffAction(
  id: number,
  data: UpdateStaffFormValues,
) {
  const payload: UpdateStaffPayload = {
    name: data.name,
    email: data.email,
    role: data.role,
    ...(data.password ? { password: data.password } : {}),
  };

  try {
    const res = await updateStaff(id, payload);

    return {
      success: true,
      message: res.message,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        message: error.message,
        errors: error.errors,
      };
    }

    return {
      success: false,
      message: "Failed to update staff",
    };
  }
}

export async function deleteStaffAction(id: number) {
  try {
    const res = await deleteStaff(id);

    return {
      success: true,
      message: res.message,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        success: false,
        message: error.message,
      };
    }

    return {
      success: false,
      message: "Failed to delete staff",
    };
  }
}
