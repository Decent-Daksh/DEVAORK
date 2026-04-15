require("dotenv").config(); // Load .env variables
const nodemailer = require("nodemailer");

// Function to send a welcome email
async function sendWelcomeEmail(recipientEmail, recipientName) {
    try {
        // Create a transporter object
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com", // Gmail SMTP server
            port: 587,             // TLS port
            secure: false,         // Use true for 465, false for other ports
            auth: {
                user: process.env.EMAIL_USER, // Use .env variables
                pass: process.env.EMAIL_PASS  // Use .env variables
            },
            debug: true,  // Enable debugging (optional)
            logger: true  // Log details (optional)
        });

        // Email options
        const mailOptions = {
            from: `"DEVAORK" <${process.env.EMAIL_USER}>`, // Sender address
            to: recipientEmail, // Recipient's email
            subject: "Welcome to Our Platform!", // Subject line
            html: `
                <h1>Welcome, ${recipientName}!</h1>
                <p>Thank you for joining our platform. We're excited to have you on board.</p>
                <p>If you have any questions, feel free to reach out to us.</p>
                <p>Best Regards,<br>Devaork Team</p>
            `
        };

        // Send the email
        await transporter.sendMail(mailOptions);
        // console.log("Email sent successfully:", info);
    } catch (error) {
        console.error("Error sending email:", error);
    }
}

module.exports = { sendWelcomeEmail };
// Example usage
// sendWelcomeEmail("7879@coeruniversity.ac.in", "John Doe");