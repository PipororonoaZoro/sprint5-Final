import countryService from '../services/countryService.mjs';
import countryRepository from '../repositories/countryRepository.mjs';

export const showDashboard = async (req, res) => {
    try {
        const { paises, totales } = await countryService.getDashboardData();
        res.render('dashboard', { countries: paises, totales });
    }
    catch (error) {
        res.status(500).send('Error al cargar el panel de control');
    }
};

// Boton de carga
export const seedCountries = async (req, res) => {
    try {
        await countryService.fetchAndSeedCountries();
        res.redirect('/api/paises');
    }
    catch (error) {
        console.error("❌ ERROR REAL EN SEED_COUNTRIES:", error);
        res.status(500).send('Error al cargar con la API');
    }
};

// Formulario
export const renderAddForm = (req, res) => {
    res.render('addCountry', { errors: null,formData: {} });
};

export const createCountry = async (req, res) => {
    const formData =req.body;
    const errors = [];

    if (!formData.nombreOfficial || formData.nombreOfficial.trim() === "") {
        errors.push("El nombre oficial del país es obligatorio");
    }

    if (!formData.capital || formData.capital.trim() === "") {
        errors.push("Debe ingresar la Capital del país");
    }

    const areaNum = parseFloat(formData.area);
    if (isNaN(areaNum) || areaNum <= 0) {
        errors.push("el Área debe ser un número positivo mayor a cero");
    }

    const popNum = parseInt(formData.population);
    if (isNaN(popNum) || popNum <= 0) {
        errors.push("La población debe ser un número  positivo mayor a cero");
    }

    if (errors.length > 0) {
        return res.render('addCountry', { errors, formData });
    }

    try {
        const nuevoPais = {
            name: { official: formData.nombreOfficial },
            capital: formData.capital.split(',').map(c => c.trim()),
            area: areaNum,
            population: popNum,
            gini: formData.gini ? parseFloat(formData.gini) : null,
            creador: "Maciel Ponce"
        };

        await countryRepository.create(nuevoPais);
        res.redirect('/api/paises');
        }
        catch (error) {
        res.render('addCountry', { errors: ["Error al guardar el pais"], formData });
    }
};

export const deleteCountry = async (req, res) => {
    try {
        await countryRepository.delete(req.params.id);
        res.redirect('/api/paises');
    }
    catch (error) {
        res.status(500).send('Error al eliminar el pais');
    }
};

export const renderEditForm = async (req, res) => {
    try {
        const pais = await countryRepository.getById(req.params.id);
        if (!pais) return res.status(404).send('Pais no encontrado');

        const formData = {
            id:pais._id,
            nombreOfficial: pais.name.official,
            capital: pais.capital.join(', '),
            area: pais.area,
            population: pais.population,
            gini: pais.gini
        };

        res.render('editCountry', { errors: null, formData });
    }
    catch (error) {
        res.status(500).send('Error al cargar el formulario de edicion');
    }
};

export const updateCountry = async (req, res) => {
    const formData = req.body;
    const { id } = req.params;
    const errors = [];

    if (!formData.nombreOfficial || formData.nombreOfficial.trim().length < 3 || formData.nombreOfficial.trim().length > 90) {
        errors.push("El nombre Oficial debe tener entre 3 y 90 caracteres");
    }

    if (!formData.capital || formData.capital.trim().length < 3) {
        errors.push("La capital debe tener al menos 3 caracteres");
    }

    const areaNum = parseFloat(formData.area);
    if (isNaN(areaNum) || areaNum <= 0) {
        errors.push("El Área debe ser un número positivo mayor a cero");
    }

    const popNum = parseInt(formData.population);
    if (isNaN(popNum) || popNum <= 0) {
        errors.push("La población debe ser un número positivo mayor a cero");
    }

    if (errors.length > 0) {
        formData.id = id;
        return res.render('editCountry', { errors, formData });
    }

    try {
        const datosActualizados = {
            name: { official: formData.nombreOfficial.trim() },
            capital: formData.capital.split(',').map(c => c.trim()),
            area: areaNum,
            population: popNum,
            gini: formData.gini ? parseFloat(formData.gini) : null,
            creador: "Maciel Ponce"
        };

        await countryRepository.update(id, datosActualizados);
        res.redirect('/api/paises');
    }
    catch (error) {
        res.render('editCountry', { errors: ["Error al actualizar el pais"], formData: { ...formData } });
    }
};