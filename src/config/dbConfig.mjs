import mongoose from 'mongoose';

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Conexión exitosa a MongoDB Atlas');
    }
    catch (error) {
        console.error('Error al conectar la base de datos;', error.message);
        process.exit(1);
    }
};

export default dbConnection;