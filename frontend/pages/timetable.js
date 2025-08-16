// frontend/pages/timetable.js
import { useState, useEffect } from 'react';
import axios from 'axios';
import TimetableItem from '../components/TimetableItem';
import AddClassForm from '../components/AddClassForm';
import { sendEmail } from '../services/emailService';

const API_URL = process.env.NEXT_PUBLIC_API_URL; // e.g. http://localhost:5000/api

export default function Timetable() {
  const [classes, setClasses] = useState([]);
  const [status, setStatus] = useState('');

  const fetchClasses = async () => {
    try {
      const res = await axios.get(`${API_URL}/timetable`);
      setClasses(res.data);
    } catch (err) {
      console.error(err);
      setStatus('Failed to load classes');
    }
  };

  const addClass = async (newClass) => {
    try {
      const res = await axios.post(`${API_URL}/timetable`, newClass);
      setClasses(prev => [...prev, res.data]);
      setStatus('Class added');
    } catch (err) {
      console.error(err);
      setStatus('Failed to add class');
    }
  };

  const deleteClass = async (id) => {
    try {
      await axios.delete(`${API_URL}/timetable/${id}`);
      setClasses(prev => prev.filter(c => c.id !== id));
      setStatus('Class deleted');
    } catch (err) {
      console.error(err);
      setStatus('Failed to delete class');
    }
  };

  const sendReminderForClass = async (cls) => {
    try {
      setStatus('Sending reminder...');
      await sendEmail({
        to: cls.email, 
        subject: `Reminder: ${cls.subject} at ${cls.startTime}`,
        text: `Your class ${cls.subject} starts at ${cls.startTime} in room ${cls.roomNo || '-'}.`,
        html: `<p>Your class <strong>${cls.subject}</strong> starts at <strong>${cls.startTime}</strong> in room <strong>${cls.roomNo || '-'}</strong>.</p>`
      });
      setStatus('Reminder sent!');
    } catch (err) {
      console.error('sendReminderForClass error', err);
      setStatus('Failed to send reminder');
    }
  };

  useEffect(() => { fetchClasses(); }, []);

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto' }}>
      <h1>My Timetable</h1>
      <AddClassForm onAdd={addClass} />
      {status && <p style={{ marginTop: '12px' }}>{status}</p>}
      <div style={{ marginTop: '2rem' }}>
        {classes.length === 0 ? <p>No classes yet.</p> :
          classes.map(cls => (
            <TimetableItem
              key={cls.id}
              cls={cls}
              onDelete={() => deleteClass(cls.id)}
              onSendReminder={() => sendReminderForClass(cls)}
            />
          ))
        }
      </div>
    </div>
  );
}
