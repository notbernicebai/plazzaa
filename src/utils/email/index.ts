// Produced by Gemini 2.5 Pro

/**
 * A helper function to escape user-provided text to prevent
 * HTML/XSS injection in the email.
 */
function escapeHTML(str: string): string {
  if (!str) return ""
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

/**
 * This is the form value type you provided.
 */
type Values = {
  feedback: string
  rating: number // Assuming this is 1-5
  likelihood: string // Assuming this is "1-10" or a similar string
}

/**
 * Generates an email-safe HTML string from the form values.
 * Uses inline styles and table layouts for maximum compatibility.
 * @param values - The form data object.
 * @returns A string of HTML to be used as the email body.
 */
export function generateFeedbackEmail(values: Values): string {
  // Sanitize user input before placing it in the HTML
  const safeFeedback = escapeHTML(values.feedback).replace(/\n/g, "<br>")

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New App Feedback</title>
      <style>
        /* This is a 'style' block, which many clients ignore. 
          The *real* styling is all inline below. 
          This just helps some clients.
        */
        body, table, td, h1 {
          font-family: Arial, sans-serif;
        }
      </style>
    </head>
    <body style="margin: 0; padding: 0; background-color: #f4f4f4;">
      <!-- 
        Email clients are bad at CSS. We use tables for layout.
        This is the main "body" table.
      -->
      <table 
        role="presentation"
        width="100%" 
        border="0" 
        cellspacing="0" 
        cellpadding="0"
        style="font-family: Arial, sans-serif; background-color: #f4f4f4;"
      >
        <tr>
          <td align="center">
            <!-- This is the main content card -->
            <table 
              role="presentation"
              width="600" 
              border="0" 
              cellspacing="0" 
              cellpadding="20"
              style="max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);"
            >
              <!-- Header Row -->
              <tr>
                <td style="padding: 20px 20px 0 20px;">
                  <h1 style="margin: 0; font-size: 24px; color: #333333;">
                    Anonymous User Feedback Submitted
                  </h1>

                </td>
              </tr>
              
              <!-- Data Table Row -->
              <tr>

                <td style="padding: 20px;">
                  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                    <!-- Rating -->
                    <tr>
                      <td style="padding-bottom: 10px; font-size: 16px; color: #555555; width: 200px; vertical-align: top;">
                        <strong>Overall Rating:</strong>
                      </td>
                      <td style="padding-bottom: 10px; font-size: 16px; color: #333333;">
                        ${values.rating} / 5
                      </td>
                    </tr>
                    
                    <!-- Likelihood to Recommend -->
                    <tr>
                      <td style="padding-bottom: 10px; font-size: 16px; color: #555555; vertical-align: top;">
                        <strong>Likelihood to Recommend:</strong>
                      </td>
                      <td style="padding-bottom: 10px; font-size: 16px; color: #333333;">
                        ${values.likelihood === "" ? "<em>No likelihood chosen</em>" : values.likelihood}
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Divider -->
              <tr>
                <td style="padding: 0 20px;">
                  <div style="height: 1px; background-color: #eeeeee;"></div>
                </td>
              </tr>
              
              <!-- Feedback Section -->
              <tr>
                <td style="padding: 20px;">
                  <h2 style="margin: 0 0 10px 0; font-size: 18px; color: #333333;">
                    Feedback Details
                  </h2>

                  <p style="margin: 0; font-size: 16px; color: #555555; line-height: 1.5;">
                    ${safeFeedback === "" ? "<em>No feedback provided.</em>" : safeFeedback}
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `
}
