// src/features/contact/api/getContacts.ts

import { api } from "../../../api/axios";
import { ENDPOINTS } from "../../../api/endpoints";

export async function getContacts() {
  const { data } = await api.get(ENDPOINTS.contact.GET);
  return data;
}