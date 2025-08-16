export default function TimetableItem({ cls, onDelete, onSendReminder }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '10px' }}>
      <h3>{cls.subject} ({cls.day} {cls.startTime}{cls.endTime ? `–${cls.endTime}` : ''})</h3>
      <p>Faculty: {cls.faculty || '-'}</p>
      <p>Room No: {cls.roomNo || '-'}</p>
      <p>Recipient Email: {cls.email || '(fallback to default)'}</p>
      <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
        <button onClick={onDelete} style={{ cursor: 'pointer' }}>Delete</button>
        <button onClick={onSendReminder} style={{ cursor: 'pointer' }}>Send Reminder</button>
      </div>
    </div>
  );
}
