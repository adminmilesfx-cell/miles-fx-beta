/**
 * MiLES-FX Early Beta — Google Sheets Form Backend
 *
 * Receives JSON POST requests from index.html, appends a timestamped row
 * to the active Google Sheet, and optionally emails a notification.
 */

const NOTIFY_EMAIL = "admin.miles.fx@gmail.com";
const SEND_EMAIL_NOTIFICATION = true;

const HEADERS = [
  "Submitted At",
  "Name",
  "Email",
  "Portfolio / Social",
  "OS",
  "GPU Model",
  "Blender Version",
  "Primary Use Case",
  "Planned Usage",
  "Other Usage",
  "Agreed Terms",
  "Agreed Emails",
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    }

    const submittedAt = new Date();
    const row = [
      submittedAt,
      data.name || "",
      data.email || "",
      data.portfolio || "",
      data.os || "",
      data.gpu || "",
      data.blender_version || "",
      data.primary_use_case || "",
      data.planned_usage || "",
      data.planned_usage_other || "",
      data.agreed_to_terms || "",
      data.agreed_to_emails || "",
    ];

    sheet.appendRow(row);

    if (SEND_EMAIL_NOTIFICATION && NOTIFY_EMAIL) {
      try {
        const subject = `New MiLES-FX Beta Application: ${data.name || "Unknown"}`;
        const body = [
          `Submitted At: ${submittedAt.toISOString()}`,
          `Name: ${data.name || ""}`,
          `Email: ${data.email || ""}`,
          `Portfolio / Social: ${data.portfolio || ""}`,
          `OS: ${data.os || ""}`,
          `GPU Model: ${data.gpu || ""}`,
          `Blender Version: ${data.blender_version || ""}`,
          `Primary Use Case: ${data.primary_use_case || ""}`,
          `Planned Usage: ${data.planned_usage || ""}`,
          `Other Usage: ${data.planned_usage_other || ""}`,
          `Agreed Terms: ${data.agreed_to_terms || ""}`,
          `Agreed Emails: ${data.agreed_to_emails || ""}`,
        ].join("\n");

        MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
      } catch (mailErr) {
        Logger.log("Notification email failed: " + mailErr);
      }
    }

    return jsonResponse({ status: "success" });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.message });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
