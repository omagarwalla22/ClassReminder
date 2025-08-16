import Link from "next/link";

export default function Home() {
  return (
    <section style={{ paddingTop: "32px" }}>
      <div className="card" style={{ textAlign: "center" }}>
        <h1>Class Timetable Reminder</h1>
        <p className="muted" style={{ marginBottom: 20 }}>
          Manage your daily class schedule and send quick email reminders.
        </p>

        <Link href="/timetable">
          <button className="btn-primary">View Timetable</button>
        </Link>
      </div>
    </section>
  );
}
