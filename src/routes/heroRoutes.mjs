import express from 'express';
import { getAllHeroes, renderAddForm, createHero, renderEditForm, updateHero, deleteHero } from '../controllers/heroController.mjs';
import { isAuthenticated } from '../middlewares/authMiddleware.mjs';

const router = express.Router();

// Ruta principal
router.get('/heroes', isAuthenticated,  getAllHeroes);
router.get('/heroes/nuevo', isAuthenticated, renderAddForm);
router.post('/heroes/nuevo',isAuthenticated, createHero);
router.get('/heroes/editar/:id', isAuthenticated, renderEditForm);
router.put('/heroes/editar/:id', isAuthenticated, updateHero);
router.get('/heroes/eliminar/:id', isAuthenticated, deleteHero);

export default router;