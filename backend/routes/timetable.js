import { Router } from 'express';
import {
  getAllTimetable,
  addClassItem,
  updateClassItem,
  deleteClassItem,
} from '../controllers/timetableController.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try { res.json(await getAllTimetable()); }
  catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  try { res.status(201).json(await addClassItem(req.body)); }
  catch (e) { next(e); }
});

router.put('/:id', async (req, res, next) => {
  try { res.json(await updateClassItem(req.params.id, req.body)); }
  catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
  try { await deleteClassItem(req.params.id); res.status(204).end(); }
  catch (e) { next(e); }
});

export default router;
