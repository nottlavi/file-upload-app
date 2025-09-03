const mongoose = require("mongoose");
const nodemailer = require("nodemailer");

require("dotenv").config();

const fileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
  },
  fileUrl: {
    type: String,
  },
  vidUrl: {
    type: String,
  },
  tags: {
    type: String,
  },
  email: {
    type: String,
  },
});

fileSchema.post("save", async function (doc) {
  try {
    console.log("Doc: ", doc);
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: process.env.MAIL_USER || "From Me",
      to: doc.email,
      subject: "New File Uploaded to Cloudinary",
      html: `<h2>File uploaded successfully!</h2>
             <p>Hello ${doc.name},</p>
             <p>Your file has been uploaded successfully to our cloud storage.</p>
             <p>File details:</p>
             <ul>
               <li>Name: ${doc.name}</li>
               <li>Tags: ${doc.tags}</li>
             </ul>`,
    });
    
    console.log("Email sent successfully:", info.messageId);
  } catch (err) {
    console.error("Error sending email:", err);
  }
});

module.exports = mongoose.model("File", fileSchema);
