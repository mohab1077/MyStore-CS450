// src/features/contact/api/editContacts.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";
import type { EditContactsInput } from "../types/contact.types";

export async function editContacts(body: EditContactsInput) {
  const { data } = await api.post(ENDPOINTS.contact.EDIT, body);
  return data;
}