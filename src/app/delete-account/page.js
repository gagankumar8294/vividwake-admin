import Link from "next/link";

export const metadata = {
  title: "Delete Account & Data — VividWake",
  description:
    "Instructions to permanently delete your VividWake account and associated data in-app or by request.",
};

const cardStyle = {
  background: "rgba(16, 21, 30, 0.78)",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  borderRadius: "16px",
  padding: "24px",
  marginBottom: "18px",
};

const headingStyle = {
  fontSize: "1.125rem",
  fontWeight: 700,
  color: "#c5a059",
  marginBottom: "10px",
};

const textStyle = {
  fontSize: "0.95rem",
  lineHeight: 1.7,
  color: "#cbd5e1",
};

const listStyle = {
  paddingLeft: "20px",
  marginTop: "8px",
  color: "#cbd5e1",
  fontSize: "0.95rem",
  lineHeight: 1.7,
};

export default function DeleteAccountPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top center, rgba(248, 113, 113, 0.08), transparent 45%), #090c10",
        color: "#f1f5f9",
        padding: "40px 20px 64px",
      }}
    >
      <div style={{ maxWidth: "780px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "28px",
          }}
        >
          <Link
            href="/"
            style={{
              color: "#c5a059",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "1rem",
            }}
          >
            &larr; Back to VividWake
          </Link>
          <Link
            href="/privacy"
            style={{
              color: "#cbd5e1",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              padding: "6px 12px",
              borderRadius: "999px",
            }}
          >
            Privacy Policy
          </Link>
        </div>

        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "8px" }}>
          Delete Your VividWake Account &amp; Data
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: "28px" }}>
          Applies to: <strong>VividWake Live Wallpaper</strong> (<code>com.lockscreen.videowake</code>)
        </p>

        <section style={cardStyle}>
          <h2 style={headingStyle}>Option 1: Instant Self-Service Deletion Inside the App</h2>
          <p style={textStyle}>
            You can immediately and permanently delete your account from within the VividWake Android app:
          </p>
          <ol style={listStyle}>
            <li>Open the <strong>VividWake</strong> app on your Android phone.</li>
            <li>Tap your <strong>Profile icon</strong> in the top-right corner of the home screen.</li>
            <li>Tap <strong>Delete Account &amp; Data</strong> at the bottom of your account sheet.</li>
            <li>Tap <strong>Delete Permanently</strong> to confirm.</li>
          </ol>
          <p style={{ ...textStyle, marginTop: "10px", color: "#94a3b8" }}>
            Your Firebase account, user profile, device lock binding, and server telemetry are erased immediately upon confirmation.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>Option 2: Request Deletion After Uninstalling</h2>
          <p style={textStyle}>
            If you already uninstalled the app or no longer have access to your device, send an email from the Google account address linked to VividWake:
          </p>
          <div
            style={{
              marginTop: "14px",
              padding: "16px",
              borderRadius: "12px",
              background: "rgba(9, 12, 16, 0.7)",
              border: "1px solid rgba(197, 160, 89, 0.3)",
            }}
          >
            <p style={textStyle}>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:gagankumar8294@gmail.com?subject=VividWake%20Account%20Deletion%20Request"
                style={{ color: "#c5a059" }}
              >
                gagankumar8294@gmail.com
              </a>
            </p>
            <p style={{ ...textStyle, marginTop: "4px" }}>
              <strong>Subject:</strong> VividWake Account Deletion Request
            </p>
            <p style={{ ...textStyle, marginTop: "4px", color: "#94a3b8" }}>
              Requests are verified and completed within 7 business days.
            </p>
          </div>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>What Data Is Deleted vs. Retained</h2>
          <ul style={listStyle}>
            <li>
              <strong>Permanently Deleted:</strong> Firebase Authentication record, Firestore user profile and FCM token, MongoDB account/device binding, personalized wallpaper access entries, and associated session telemetry logs.
            </li>
            <li>
              <strong>Local Device Files:</strong> Cloud wallpapers cached inside the app are cleared on deletion. Any personal videos you imported from your phone gallery remain untouched in your phone&apos;s own storage.
            </li>
            <li>
              <strong>Fraud/Abuse Prevention Exception:</strong> If a device was previously restricted for policy abuse, its anonymous hardware ban flag may be retained with all email and account identifiers scrubbed.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
