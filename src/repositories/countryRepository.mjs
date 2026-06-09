import Country from '../models/countryModel.mjs';

class CountryRepository {
    async getAll() {
        return await Country.find();
    }

    async getById(id) {
        return await Country.findById(id);
    }

    // Corregimos las opciones de actualización para las versiones nuevas de Mongoose
    async upsert(countryData) {
        return await Country.findOneAndUpdate(
            { "name.official": countryData.name.official },
            countryData,
            { upsert: true, returnDocument: 'after' } // <-- Cambiado aquí para eliminar el Warning
        );
    }

    async create(countryData) {
        const nuevo = new Country(countryData);
        return await nuevo.save();
    }

    async update(id, countryData) {
        return await Country.findByIdAndUpdate(id, countryData, { returnDocument: 'after' }); // <-- Cambiado aquí también
    }

    async delete(id) {
        return await Country.findByIdAndDelete(id);
    }
}

export default new CountryRepository();