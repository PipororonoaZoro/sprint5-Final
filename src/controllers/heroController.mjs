import Superhero from '../models/superheroModel.mjs';

// Funcion para obtener todos los heroes
export const getAllHeroes = async (req, res) => {
    try {
        const heroes = await Superhero.find();
        res.render('dashboard', { heroes });
    }
    catch (error) {
        console.error('Error al obtener heroes:', error);
        res.status(500).send('Error del servidor');
    }
};

export const renderAddForm = (req, res) => {
    res.render('addHero');
};

export const createHero = async (req, res) => {
    try {
        const { nombreSuperheroe, nombreReal, edad, planetaOrigen, poderes } = req.body;
        const arrayPoderes = poderes ? poderes.split(',').map(p => p.trim()) : [];
        const nuevoHeroe = new Superhero({
            nombreSuperheroe,
            nombreReal,
            edad: edad ? parseInt(edad) : undefined,
            planetaOrigen: planetaOrigen || 'Desconocido',
            poderes: arrayPoderes
        });

        await nuevoHeroe.save();
        res.redirect('/api/heroes');
    }
    catch (error) {
        console.error('Error al crear héroe:', error);
        res.status(500).send('Error al intentar guardar el héroe');
    }
};

export const renderEditForm = async (req, res) => {
    try {
        const hero = await Superhero.findById(req.params.id);
        if (!hero) {
            return res.status(404).send('Heroe no encontrado');
        }
        res.render('editHero', { hero });
    }
    catch (error) {
        console.error('Error al cargar el formulario', error);
        res.status(500).send('Error del servidor');
    }
};

export const updateHero = async (req, res) => {
    try {
        const { nombreSuperheroe, nombreReal, edad, planetaOrigen, poderes } = req.body;
        const arrayPoderes = poderes ? poderes.split(',').map(p => p.trim()) : [];

        await Superhero.findByIdAndUpdate(req.params.id, {
            nombreSuperheroe,
            nombreReal,
            edad: edad ? parseInt(edad) : undefined,
            planetaOrigen: planetaOrigen || 'Desconocido',
            poderes: arrayPoderes
        });
        res.redirect('/api/heroes');
    }
    catch (error) {
        console.error('Error al actualizar heroe:', error);
        res.status(500).send('Error al intentar actualizar');
    }
};

export const deleteHero = async (req, res) => {
    try {
        await Superhero.findByIdAndDelete(req.params.id);
        res.redirect('/api/heroes');
    }
    catch (error) {
        console.error('Error al eliminar heroe:', error);
        res.status(500).send('Error al intentar eliminar cualquier personaje');
    }
};
