import { useMutation } from "@tanstack/react-query";
import { changePassword2 } from "../api/changePassword2";

export function useChangePassword2() {
  return useMutation({
    mutationFn: changePassword2,
  });
}