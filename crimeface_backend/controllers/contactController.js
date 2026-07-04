import Contact from "../models/Contact.js";
import nodemailer from "nodemailer";

// 📤 Send Contact Message
export const sendContactMessage = async (req, res) => {
  try {
    const { fullName, email, organization, message } = req.body;

    if (!fullName || !email || !message) {
      return res
        .status(400)
        .json({ message: "Please fill all required fields" });
    }

    const newMessage = new Contact({ fullName, email, organization, message });
    await newMessage.save();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"CrimeFace Contact" <${process.env.SMTP_EMAIL}>`,
      to: process.env.SMTP_EMAIL,
      subject: `New Contact Message from ${fullName}`,
      html: `
        <div style="font-family: 'Segoe UI', Roboto, Arial, sans-serif; background-color: #f9fafb; padding: 30px;">
          <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 10px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); overflow: hidden;">
            
            <div style="background: linear-gradient(135deg, #0f172a, #10b981); padding: 20px;">
              <h2 style="color: #ffffff; margin: 0; font-size: 22px;">📩 New Contact Message</h2>
            </div>
            
            <div style="padding: 25px;">
              <p style="font-size: 16px; color: #334155; line-height: 1.6;">
                You’ve received a new contact request from your website.
              </p>

              <table style="width: 100%; margin-top: 20px; border-collapse: collapse;">
                <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Full Name:</td><td>${fullName}</td></tr>
                <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Email:</td><td>${email}</td></tr>
                <tr><td style="padding: 8px 0; color: #64748b; font-weight: 600;">Organization:</td><td>${organization || "N/A"}</td></tr>
              </table>

              <div style="margin-top: 25px;">
                <p style="color: #64748b; font-weight: 600; margin-bottom: 8px;">Message:</p>
                <div style="background-color: #f1f5f9; padding: 15px; border-radius: 8px; color: #334155; line-height: 1.6;">
                  ${message}
                </div>
              </div>

              <p style="margin-top: 30px; font-size: 14px; color: #94a3b8;">
                This message was sent from the <b>CrimeFace Contact Form</b>.
              </p>
            </div>
          </div>
        </div>
      `,
    });

    res.status(201).json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Error sending contact message:", error);
    res.status(500).json({ message: "Failed to send message" });
  }
};


export const getAllContacts = async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(messages);
  } catch (error) {
    console.error("Error fetching contacts:", error);
    res.status(500).json({ message: "Failed to fetch contact messages" });
  }
};


export const getContactById = async (req, res) => {
  try {
    const { id } = req.params;
    const contact = await Contact.findById(id);
    if (!contact) return res.status(404).json({ message: "Message not found" });
    res.status(200).json(contact);
  } catch (error) {
    console.error("Error fetching contact:", error);
    res.status(500).json({ message: "Failed to fetch contact" });
  }
};


export const deleteContactById = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Message not found" });
    res.status(200).json({ message: "Message deleted successfully" });
  } catch (error) {
    console.error("Error deleting contact:", error);
    res.status(500).json({ message: "Failed to delete message" });
  }
};

export const deleteAllContacts = async (req, res) => {
  try {
    await Contact.deleteMany({});
    res.status(200).json({ message: "All contact messages deleted successfully" });
  } catch (error) {
    console.error("Error deleting all contacts:", error);
    res.status(500).json({ message: "Failed to delete all messages" });
  }
};
