import express from 'express';

const router = express.Router();

// Array en memoria para guardar los usuarios temporalmente mientras el servidor esté corriendo
const usuariosEnMemoria = [];

// 1. Mostrar pantalla de Login
router.get('/login', (req, res) => {
    res.render('login', { error: null });
});

// 2. login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        console.log('Intento de login con:', username);

        // Buscamos si el usuario ya se registró en este array
        let user = usuariosEnMemoria.find(u => u.username === username);

        // Si no existe, lo creamos y lo guardamos en el array al toque
        if (!user) {
            console.log('Usuario nuevo. Registrando en memoria...');
            user = { username, password };
            usuariosEnMemoria.push(user);
        }

        // clave
        if (user.password !== password) {
            return res.render('login', { error: 'Credenciales incorrectas.' });
        }

        // Guardamos algo en la sesión para que el middleware lo deje pasar
        req.session.userId = user.username; 
        console.log('¡Login exitoso para!', username);
        
        return res.redirect('/api/heroes');

    } catch (error) {
        console.error('Error en login:', error);
        return res.render('login', { error: 'Error interno del servidor.' });
    }
});

// 3. Cerrar Sesión
router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/api/login');
    });
});

export default router;