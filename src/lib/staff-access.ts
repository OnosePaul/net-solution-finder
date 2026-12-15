export type StaffRole = "sales" | "admin";

export function staffAccessRequest(email: string, role: StaffRole, grant: boolean) {
  return { _email: email.trim().toLowerCase(), _role: role, _grant: grant };
}

export function staffAccessError(result: string | null): string | null {
  if (result === "ok") return null;
  if (result === "no_account") return "No account with that email yet. Ask them to sign in to WiFi Store first.";
  if (result === "self") return "You can't remove your own admin role.";
  return "Staff access was not saved. Please try again.";
}