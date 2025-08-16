import { v4 as uuid } from 'uuid';
import { readTimetable, writeTimetable } from '../services/storage.js';
import { isValidDay, isValidTime } from '../utils/time.js';

export async function getAllTimetable() {
  const data = await readTimetable();
  return data.classes;
}

export async function addClassItem(payload) {
  const item = validatePayload(payload, true);
  const data = await readTimetable();
  data.classes.push(item);
  await writeTimetable(data);
  return item;
}

export async function updateClassItem(id, payload) {
  const data = await readTimetable();
  const idx = data.classes.findIndex(c => c.id === id);
  if (idx === -1) throw httpError(404, 'Class not found');
  const merged = validatePayload({ ...data.classes[idx], ...payload }, false);
  data.classes[idx] = { ...data.classes[idx], ...merged };
  await writeTimetable(data);
  return data.classes[idx];
}

export async function deleteClassItem(id) {
  const data = await readTimetable();
  const before = data.classes.length;
  data.classes = data.classes.filter(c => c.id !== id);
  if (data.classes.length === before) throw httpError(404, 'Class not found');
  await writeTimetable(data);
}

function httpError(status, message) { const err = new Error(message); err.status = status; return err; }

function validatePayload(p, generateId) {
  const subject = (p.subject || '').toString().trim();
  const day = (p.day || '').toString().trim();
  const startTime = (p.startTime || '').toString().trim();
  const endTime = (p.endTime || '').toString().trim();
  const roomNo = (p.roomNo || '').toString().trim() || null;
  const faculty = (p.faculty || '').toString().trim() || null;
  const email = (p.email || '').toString().trim() || null;
  const enabled = typeof p.enabled === 'boolean' ? p.enabled : true;

  if (!subject) throw httpError(400, 'subject is required');
  if (!isValidDay(day)) throw httpError(400, 'day must be Monday..Sunday');
  if (!isValidTime(startTime)) throw httpError(400, 'startTime must be HH:mm 24h');
  if (endTime && !isValidTime(endTime)) throw httpError(400, 'endTime must be HH:mm 24h');

  return {
    id: generateId ? uuid() : p.id,
    subject,
    day,
    startTime,
    endTime: endTime || null,
    roomNo,
    faculty,
    email,
    enabled,
  };
}
