import { apiFetch } from "@/lib/client";
import { UserProfileResponse, UserType } from "@/types/user";

export async function getCurrentUser() {
  const res = await apiFetch<UserProfileResponse | UserType>("/me");

  if ("user" in res) {
    return res.user;
  }

  return res;
}
