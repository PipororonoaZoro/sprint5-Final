import Country from '../models/countryModel.mjs';

class CountryRepository {
    async getALL () {
        return await Country.find();
    }

    async getById(id) {
        return await Country.findById(id);
    }

    async create(data) {
        const nuevoPais = new Country(data);
        return await nuevoPais.save();
    }

    async update(id, data) {
        return await Country.findByIdAndUpdate(id, data, { returnDocument: 'after' });
    }

    async delete(id) {
        return await Country.findByIdAndDelete(id);
    }

    async upsert(data) {
        return await Country.findOneAndUpdate({ "name.official": data.name.official }, data, { upsert: true, returnDocument: 'after' });
    }
}

export default new CountryRepository();