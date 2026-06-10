import mongoose from 'mongoose';

const countrySchema = new mongoose.Schema({
    name: {
        official: { type: String, required: true }
    },
    capital: { type: [String], default: [] },
    borders: { type: [String], default: [] },
    area: { type: Number, required: true },
    population: { type: Number, required: true },
    gini: { type: Number, default: null },
    timezones: { type: [String], default: [] },
    creador: { type: String, required: true }
}, { collection: 'Grupo-14' });

const Country = mongoose.model('Country', countrySchema);
export default Country;