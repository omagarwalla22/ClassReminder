import { useState } from "react";
import { sendEmail } from "../services/emailService";

export default function EmailPage() {
  const [formData, setFormData] = useState({
    to: "",
    subject: "",
    text: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setStatus("Sending...");
      const res = await sendEmail(formData);
      setStatus(res.message || "Email sent!");
    } catch {
      setStatus("Failed to send email");
    }
  };

  return (
    <div>
      <h1>Send Email</h1>
      <form onSubmit={handleSubmit}>
        <input name="to" placeholder="Recipient Email" value={formData.to} onChange={handleChange} required />
        <input name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} required />
        <textarea name="text" placeholder="Message" value={formData.text} onChange={handleChange} required />
        <button type="submit">Send</button>
      </form>
      {status && <p>{status}</p>}
    </div>
  );
}
