import { Resend } from "resend";
import PaperApprovalEmail from "@/app/component/emailTemplates/PaperApprovalEmail";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendPaperApprovalEmail({ user, isFirstUpload, paper }) {
  if (!user?.email) return;

  const baseUrl = (process.env.NEXTAUTH_URL || "https://vault.test").replace(/\/+$/, "");
  const firstName = user.name?.split(" ")[0] || user.email.split("@")[0] || "there";

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "Vault <onboarding@resend.dev>",
      to: user.email,
      subject: isFirstUpload
        ? "Your first contribution is now part of Vault ✨"
        : "Thank you for building Vault with us ✨",
      react: (
        <PaperApprovalEmail
          userName={firstName}
          isFirstUpload={isFirstUpload}
          paper={paper}
          dashboardUrl={`${baseUrl}/user/dashboard`}
          uploadUrl={`${baseUrl}/user/upload`}
          websiteUrl={baseUrl}
        />
      ),
    });
  } catch (error) {
    // Email delivery must never undo a successful moderation decision.
    console.error("Failed to send paper approval email:", error);
  }
}
