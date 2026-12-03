import Link from "next/link";

export const metadata = {
  title: "Privacy Policy — VividWake Live Wallpaper",
  description:
    "Privacy Policy for the VividWake Android application (com.lockscreen.videowake), detailing data collection, usage, security, and deletion rights.",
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

export default function PrivacyPolicyPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top center, rgba(197, 160, 89, 0.08), transparent 45%), #090c10",
        color: "#f1f5f9",
        padding: "40px 20px 64px",
      }}
    >
      <div style={{ maxWidth: "820px", margin: "0 auto" }}>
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
            href="/delete-account"
            style={{
              color: "#f87171",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
              border: "1px solid rgba(248, 113, 113, 0.3)",
              padding: "6px 12px",
              borderRadius: "999px",
            }}
          >
            Account &amp; Data Deletion
          </Link>
        </div>

        <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "8px" }}>
          Privacy Policy
        </h1>
        <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: "28px" }}>
          App: <strong>VividWake Live Wallpaper</strong> (<code>com.lockscreen.videowake</code>) &bull; Effective Date: December 3, 2026
        </p>

        <section style={cardStyle}>
          <h2 style={headingStyle}>1. Overview</h2>
          <p style={textStyle}>
            VividWake (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the app&rdquo;) provides live video lock-screen and home-screen wallpapers for Android devices. This Privacy Policy explains what information the app collects, how it is used, and how you can delete your account and associated data at any time.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>2. Information We Collect</h2>
          <ul style={listStyle}>
            <li>
              <strong>Google Account Information (Optional Sign-In):</strong> When you sign in with Google via Firebase Authentication, we collect your name, email address, Firebase user ID, and profile picture URL to manage your profile, sync assigned wallpapers, and enforce account licensing.
            </li>
            <li>
              <strong>Device &amp; Hardware Identifiers:</strong> When using account-linked features, the app generates a hashed device fingerprint (from Android ID, device manufacturer, model, hardware sensors, and screen dimensions) to prevent unauthorized multi-device account sharing and abuse.
            </li>
            <li>
              <strong>Push Notification Tokens:</strong> If notifications are enabled, Firebase Cloud Messaging (FCM) generates a device token so we can notify you about new wallpaper drops or account updates.
            </li>
            <li>
              <strong>App Usage Telemetry &amp; Crash Diagnostics:</strong> We collect basic interaction events (such as wallpaper previews, downloads, and apply actions) and crash logs via Firebase Crashlytics to fix bugs and improve performance.
            </li>
            <li>
              <strong>User-Selected Local Videos:</strong> When you tap <em>Add Video</em> to set your own phone video as a wallpaper, the selected video is copied solely into private app storage on your device. Your personal videos are never uploaded to our servers.
            </li>
          </ul>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>3. How We Use Information</h2>
          <ul style={listStyle}>
            <li>Authenticate your Google account and unlock personalized or featured cloud wallpapers.</li>
            <li>Maintain single-device security binding and protect content access.</li>
            <li>Deliver requested in-app or push notifications.</li>
            <li>Monitor app stability, diagnose crashes, and improve wallpaper playback quality.</li>
          </ul>
          <p style={{ ...textStyle, marginTop: "10px" }}>
            We do <strong>not</strong> sell your personal data or share your email/identity with third-party advertisers.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>4. Third-Party Services</h2>
          <p style={textStyle}>
            VividWake relies on trusted infrastructure providers that process limited data strictly to operate the service:
          </p>
          <ul style={listStyle}>
            <li><strong>Google Firebase</strong> (Authentication, Cloud Firestore, Cloud Messaging, and Crashlytics)</li>
            <li><strong>MongoDB Atlas &amp; Render</strong> (encrypted HTTPS backend APIs for catalog delivery, device security binding, and telemetry)</li>
          </ul>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>5. Data Security &amp; Retention</h2>
          <p style={textStyle}>
            All network communication between the VividWake Android app and our servers is encrypted in transit over HTTPS/TLS. We retain your account, device binding, and session telemetry only as long as your account remains active or until you request deletion.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>6. Your Rights &amp; Account Deletion</h2>
          <p style={textStyle}>
            You can permanently delete your VividWake account and all associated server data directly inside the app:
          </p>
          <ul style={listStyle}>
            <li>Open VividWake ➔ tap your <strong>Profile icon</strong> ➔ tap <strong>Delete Account &amp; Data</strong> ➔ confirm <strong>Delete Permanently</strong>.</li>
            <li>
              You may also view deletion instructions or submit an off-app request on our{" "}
              <Link href="/delete-account" style={{ color: "#c5a059" }}>
                Account Deletion page
              </Link>.
            </li>
          </ul>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>7. Children&apos;s Privacy</h2>
          <p style={textStyle}>
            VividWake is not directed at children under 13, and we do not knowingly collect personal information from children under 13.
          </p>
        </section>

        <section style={cardStyle}>
          <h2 style={headingStyle}>8. Contact Us</h2>
          <p style={textStyle}>
            If you have questions about this Privacy Policy or your data, contact us at{" "}
            <a href="mailto:gagankumar8294@gmail.com" style={{ color: "#c5a059" }}>
              gagankumar8294@gmail.com
            </a>.
          </p>
        </section>
      </div>
    </main>
  );
}
