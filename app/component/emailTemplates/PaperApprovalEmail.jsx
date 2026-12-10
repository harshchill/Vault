import { Body, Button, Container, Head, Heading, Hr, Html, Img, Link, Preview, Section, Text } from "@react-email/components";
import * as React from "react";

export default function PaperApprovalEmail({ userName = "there", isFirstUpload, paper, dashboardUrl, uploadUrl, websiteUrl }) {
  const title = isFirstUpload ? "You just made Vault better" : "You are helping Vault grow";
  const intro = isFirstUpload
    ? "Thank you for trusting Vault with your first paper. It is now approved and ready to help another student study with a little more confidence. That first contribution means more than you know."
    : "Another paper from you is now approved. Thank you for continuing to share, care, and make Vault a more generous place for students everywhere.";
  const feedbackLink = `mailto:Harshmahto02@gmail.com?subject=${encodeURIComponent("Feedback for Vault")}&body=${encodeURIComponent("Hi Team Vault,\n\nI wanted to share some feedback:\n\nWhat I loved:\n\nWhat could be better:\n\nThank you,\n")}`;
  return <Html><Head /><Preview>{title} — a note of thanks from Team Vault.</Preview><Body style={main}>
    <Container style={container}>
      <Section style={header}><Img src={websiteUrl && !websiteUrl.includes("localhost") ? `${websiteUrl}/icon-192x192.png` : "https://raw.githubusercontent.com/harshchill/Vault/main/public/icon-192x192.png"} width="58" height="58" alt="Vault" style={logo} /><Text style={brand}>VAULT</Text></Section>
      <Section style={hero}><Text style={eyebrow}>A LITTLE NOTE FROM US</Text><Heading style={heading}>Thank you, <span style={name}>{userName}</span></Heading><Text style={introText}>{intro}</Text>
        <Section style={approvedBadge}><Text style={checkmark}>✓</Text><Text style={badgeTitle}>Your paper has been approved</Text><Text style={badgeCopy}>It is now part of the Vault library.</Text></Section>
        <Section style={paperCard}><Text style={paperLabel}>YOUR CONTRIBUTION</Text><Text style={paperTitle}>{paper?.subject || "Your uploaded paper"}</Text><Text style={paperMeta}>{[paper?.program, paper?.semester && `Semester ${paper.semester}`, paper?.year].filter(Boolean).join("  ·  ")}</Text></Section>
        <Button href={dashboardUrl} style={primaryButton}>See it in Vault</Button>
      </Section>
      <Hr style={divider} />
      <Section style={heartSection}><Text style={heart}>♡</Text><Heading style={subheading}>{isFirstUpload ? "A small upload. A lasting impact." : "Every contribution counts."}</Heading><Text style={bodyText}>Vault is built one thoughtful contribution at a time. We are genuinely grateful that you chose to be part of it.</Text><Text style={signature}>With love,<br /><strong>Team Vault</strong></Text><Button href={uploadUrl} style={secondaryButton}>Share another paper →</Button></Section>
      <Section style={footer}><Text style={footerText}><Link href={websiteUrl} style={footerLink}>Vault</Link> · Built for students, by students.</Text><Text style={footerText}>Thank you for helping us make studying a little easier.</Text><Button href={feedbackLink} style={feedbackButton}>Share feedback with Team Vault →</Button></Section>
    </Container>
  </Body></Html>;
}

const main = { backgroundColor: "#f8fafc", fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif", padding: "40px 0" };
const container = { backgroundColor: "#ffffff", maxWidth: "600px", margin: "0 auto", border: "1px solid #e2e8f0", borderRadius: "16px", overflow: "hidden" };
const header = { padding: "34px 40px 20px", textAlign: "center" }; const logo = { margin: "0 auto", borderRadius: "14px", border: "2px solid #f1f5f9" }; const brand = { color: "#00baa4", fontSize: "20px", fontWeight: "700", letterSpacing: "-0.5px", margin: "14px 0 0" };
const hero = { padding: "18px 42px 42px", textAlign: "center" }; const eyebrow = { color: "#00baa4", fontSize: "11px", fontWeight: "800", letterSpacing: "2px", margin: "0 0 14px" }; const heading = { color: "#0f172a", fontSize: "30px", lineHeight: "1.2", margin: "0 0 18px" }; const name = { color: "#00baa4", fontFamily: "Georgia, serif", fontStyle: "italic", fontWeight: "700" }; const introText = { color: "#475569", fontSize: "16px", lineHeight: "26px", margin: "0 auto 26px" };
const approvedBadge = { backgroundColor: "#effcf8", border: "1px solid #d4f4ea", borderRadius: "14px", padding: "18px", margin: "0 0 18px" }; const checkmark = { backgroundColor: "#00baa4", borderRadius: "50%", color: "#fff", fontSize: "18px", fontWeight: "700", lineHeight: "30px", width: "30px", margin: "0 auto 8px" }; const badgeTitle = { color: "#0f766e", fontSize: "15px", fontWeight: "700", margin: "0 0 4px" }; const badgeCopy = { color: "#5f817b", fontSize: "13px", margin: "0" };
const paperCard = { backgroundColor: "#f8fafc", borderRadius: "12px", padding: "18px 20px", margin: "0 0 26px", textAlign: "left" }; const paperLabel = { color: "#00a991", fontSize: "10px", fontWeight: "800", letterSpacing: "1.5px", margin: "0 0 7px" }; const paperTitle = { color: "#0f172a", fontSize: "17px", fontWeight: "700", margin: "0 0 6px" }; const paperMeta = { color: "#64748b", fontSize: "13px", margin: "0" }; const primaryButton = { backgroundColor: "#00baa4", borderRadius: "8px", color: "#ffffff", fontSize: "14px", fontWeight: "700", padding: "13px 25px", textDecoration: "none", boxShadow: "0 4px 12px rgba(0, 186, 164, .2)" };
const divider = { borderColor: "#e2e8f0", margin: "0 42px" }; const heartSection = { padding: "34px 42px 38px", textAlign: "center" }; const heart = { color: "#00baa4", fontSize: "28px", lineHeight: "1", margin: "0 0 10px" }; const subheading = { color: "#0f172a", fontSize: "21px", margin: "0 0 10px" }; const bodyText = { color: "#475569", fontSize: "15px", lineHeight: "24px", margin: "0 auto 18px" }; const signature = { color: "#475569", fontFamily: "Georgia, serif", fontSize: "17px", lineHeight: "26px", margin: "0 0 22px" }; const secondaryButton = { color: "#00a991", fontSize: "14px", fontWeight: "700", textDecoration: "none" };
const footer = { backgroundColor: "#f8fafc", padding: "22px 42px", textAlign: "center" }; const footerText = { color: "#94a3b8", fontSize: "12px", lineHeight: "18px", margin: "3px 0" }; const footerLink = { color: "#00a991", fontWeight: "700" };
const feedbackButton = { backgroundColor: "#ffb703", borderRadius: "8px", color: "#173b35", display: "inline-block", fontSize: "12px", fontWeight: "800", marginTop: "14px", padding: "11px 16px", textDecoration: "none" };
