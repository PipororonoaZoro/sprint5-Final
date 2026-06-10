import countryService from "../services/countryService.mjs";
import countryRepository from "../repositories/countryRepository.mjs";

export const showDashboard = async (req, res) => {
    try {
        const { paises, totales } = await countryService.getDashboardData();
        res.render('dashboard', { countries: paises, totales });
    }
    catch (error) {
        res.status(500).send('Error al cargar la vista del panel.');
    }
};

export const seedCountries = async (req, res) => {
    try {
        await countryService.fetchAndSeedCountries();
        res.redirect('/api/paises');
    }
    catch (error) {
        res.status(500).send('Error en el proceso de llamar la API.');
    }
};

export const renderAddForm = (req, res) => {
    res.render('addCountry', { errors: null, formData: {} });
};

export const createCountry = async (req, res) => {
    const formData = req.body;
    const errors = [];

    if (!formData.nombreOfficial || formData.nombreOfficial.trim() === "") {
        errors.push("El nombre oficial es un campo requerido.");
    }
    if (!formData.capital || formData.capital.trim() === "") {
        errors.push("Debe ingresar la capital.");
    }
    if (isNaN(parseFloat(formData.area)) || parseFloat(formData.area) <= 0) {
        errors.push("El área territorial debe ser un número mayor a cero.");
    }
    if (isNaN(parseInt(formData.population)) || parseInt(formData.population) <= 0) {
        errors.push("La población total debe ser un número entero positivo.");
    }

    if (errors.length > 0) {
        return res.render('addCountry', { errors, formData });
    }

    try {
        const nuevo = {
            name: { official: formData.nombreOfficial.trim() },
            capital: formData.capital.split(',').map(item => item.trim()),
            area: parseFloat(formData.area),
            population: parseInt(formData.population),
            gini: formData.gini ? parseFloat(formData.gini) : null,
            creador: "Maciel Ponce"
        };

        await countryRepository.create(nuevo);
        res.redirect('/api/paises');
    }
    catch (error) {
        res.render('addCountry', { errors: ["Error interno al guardar en MongoDB"], formData });
    }
};

export const deleteCountry = async (req, res) => {
    try {
        await countryRepository.delete(req.params.id);
        res.redirect('/api/paises');
    }
    catch (error) {
        res.status(500).send('Error al intentar eliminar el registro.');
    }
};