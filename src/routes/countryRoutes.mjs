import express from 'express';
import { showDashboard, seedCountries, renderAddForm, createCountry, deleteCountry, renderEditForm, updateCountry } from '../controllers/countryController.mjs';

const router = express.Router();

// Rutas del CRUD del práctico [cite: 10]
router.get('/paises', showDashboard);
router.get('/paises/sync', seedCountries);
router.get('/paises/nuevo', renderAddForm);
router.post('/paises/nuevo', createCountry);
router.get('/paises/editar/:id', renderEditForm);
router.post('/paises/editar/:id', updateCountry);
router.get('/paises/eliminar/:id', deleteCountry);

export default router;