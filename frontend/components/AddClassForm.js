import { useState } from "react";

export default function AddClassForm({ onAdd }) {
  const [form, setForm] = useState({
    subject: "",
    day: "Monday",
    startTime: "",
    endTime: "",
    roomNo: "",
    faculty: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.subject || !form.day || !form.startTime) {
      alert("Subject, Day, Start Time required");
      return;
    }
    onAdd(form);
    setForm({
      subject: "",
      day: "Monday",
      startTime: "",
      endTime: "",
      roomNo: "",
      faculty: "",
      email: "",
    });
  };

  return (
    <div className="card">
      <h2>Add Class</h2>
      <form onSubmit={handleSubmit} className="form-grid cols-2">
        <input
          className="input"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          required
        />

        <select
          className="select"
          name="day"
          value={form.day}
          onChange={handleChange}
        >
          {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
            .map((d) => (
              <option key={d}>{d}</option>
          ))}
        </select>

        <input
          className="input"
          name="startTime"
          placeholder="Start Time HH:mm"
          value={form.startTime}
          onChange={handleChange}
          required
        />

        <input
          className="input"
          name="endTime"
          placeholder="End Time HH:mm"
          value={form.endTime}
          onChange={handleChange}
        />

        <input
          className="input"
          name="roomNo"
          placeholder="Room No"
          value={form.roomNo}
          onChange={handleChange}
        />

        <input
          className="input"
          name="faculty"
          placeholder="Faculty"
          value={form.faculty}
          onChange={handleChange}
        />

        <input
          className="input"
          name="email"
          placeholder="Student Email"
          value={form.email}
          onChange={handleChange}
        />

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button type="submit" className="btn-primary">Add Class</button>
        </div>
      </form>
    </div>
  );
}
 