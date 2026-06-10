import express from 'express';
import { showDashboard, seedCountries, renderAddForm, createCountry, deleteCountry } from '../controllers/countryController.mjs';

const router = express.Router();

router.get('/paises', showDashboard);
router.get('/paises/sync', seedCountries);
router.get('/paises/nuevo', renderAddForm);
router.post('/paises/nuevo', createCountry);
router.get('/paises/eliminar/:id', deleteCountry);

export default router;