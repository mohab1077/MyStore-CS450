import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { ChangePasswordInput2 } from "../types/user.types";

export async function changePassword2(body: ChangePasswordInput2) {
  const { data } = await api.put(ENDPOINTS.user.CHANGE_PASSWORD2, body);
  return data;
}