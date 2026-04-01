// src/features/contact/hooks/useGetContacts.ts

import { useQuery } from "@tanstack/react-query";
import { getContacts } from "../api/getContacts";
import { contactKeys } from "../api/contactKeys";

export function useGetContacts() {
  return useQuery({
    queryKey: contactKeys.all,
    queryFn: getContacts,
  });
}