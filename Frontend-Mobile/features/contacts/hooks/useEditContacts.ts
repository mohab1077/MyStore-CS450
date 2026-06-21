// src/features/contact/hooks/useEditContacts.ts

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { editContacts } from "../api/editContacts";
import { contactKeys } from "../api/contactKeys";

export function useEditContacts() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: editContacts,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: contactKeys.all });
    },
  });
}