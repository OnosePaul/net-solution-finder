import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { deliverStaffInvitation, staffInvitationSchema } from "./staff-invitations";

export const inviteStaff = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => staffInvitationSchema.parse(input))
  .handler(async ({ data, context }) => {
    const { data: isAdmin, error } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (error || isAdmin !== true) throw new Error("Only admins can invite staff.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    return deliverStaffInvitation(data, {
      invite: async (email) => {
        const result = await supabaseAdmin.auth.admin.inviteUserByEmail(email, {
          redirectTo: "https://wifistore.ng/accept-invitation",
        });
        return { userId: result.data.user?.id ?? null, error: result.error ? (result.error.status === 422 ? "This email may already have an account. Select it under Add existing staff instead." : "The email service could not send the invitation. Please try again.") : null };
      },
      grant: async (userId, role) => {
        const result = await supabaseAdmin.from("user_roles").upsert({ user_id: userId, role }, { onConflict: "user_id,role", ignoreDuplicates: true });
        return !result.error;
      },
    });
  });