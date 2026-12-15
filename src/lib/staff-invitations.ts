import { z } from "zod";

export const staffInvitationSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  role: z.enum(["sales", "admin"]),
});

export async function deliverStaffInvitation(
  input: z.infer<typeof staffInvitationSchema>,
  actions: {
    invite: (email: string) => Promise<{ userId: string | null; error: string | null }>;
    grant: (userId: string, role: "sales" | "admin") => Promise<boolean>;
  },
) {
  const invited = await actions.invite(input.email);
  if (invited.error || !invited.userId) return { ok: false, message: invited.error ?? "Invitation could not be sent." };
  if (!await actions.grant(invited.userId, input.role)) {
    return { ok: false, message: "The invitation was sent, but the role could not be saved. Select this email under Add existing staff to grant access." };
  }
  return { ok: true, message: `Invitation sent to ${input.email}. They can set their password from the email.` };
}