import axios from 'axios';
import countryRepository from '../repositories/countryRepository.mjs';

class CountryService {
    async fetchAndSeedCountries() {
        try {
            // 1. Consumo estable de la API externa mediante Axios (Punto 2 del PDF)
            const response = await axios.get('https://restcountries.com/v3.1/region/america');
            const data = response.data;

            if (!data || !Array.isArray(data)) {
                throw new Error('La API externa no devolvió un array válido de datos.');
            }

            // 2. Filtrar: conservar solo países que hablen español ("spa")
            const spanishCountries = data.filter(c => c.languages && c.languages.spa);

            // 3. Limpiar y mapear controlando los valores null/undefined (Punto 9 del PDF)
            const cleanedCountries = spanishCountries.map(c => {
                
                // Normalizar Gini: saca el último año disponible o deja null
                let giniValue = null;
                if (c.gini && typeof c.gini === 'object') {
                    const years = Object.keys(c.gini);
                    if (years.length > 0) {
                        const lastYear = years[years.length - 1];
                        giniValue = parseFloat(c.gini[lastYear]) || null;
                    }
                }

                // Fallback de nombres (Punto 9): si no existe name.official, usa un texto por defecto
                const officialName = c.name && c.name.official ? c.name.official : "País Sin Nombre Oficial";

                return {
                    name: {
                        official: officialName
                    },
                    capital: Array.isArray(c.capital) ? c.capital : [],
                    borders: Array.isArray(c.borders) ? c.borders : [],
                    area: typeof c.area === 'number' ? c.area : 0,
                    population: typeof c.population === 'number' ? c.population : 0,
                    gini: giniValue,
                    timezones: Array.isArray(c.timezones) ? c.timezones : [],
                    creador: "TU_NOMBRE_Y_APELLIDO_REAL" // REQUISITO OBLIGATORIO
                };
            });

            // 4. Guardar en MongoDB usando Upsert para evitar duplicados (Punto 9 del PDF)
            for (const country of cleanedCountries) {
                await countryRepository.upsert(country);
            }

            return cleanedCountries.length;
        } catch (error) {
            console.error('❌ Error detallado dentro de fetchAndSeedCountries:', error.message);
            throw error; // Lanza el error para que el controlador lo capture y muestre en la consola
        }
    }

    // Calcular listado y fila de totales (Punto 7 y Desafío 5 del PDF)
    async getDashboardData() {
        try {
            const paises = await countryRepository.getAll();

            let totalPopulation = 0;
            let totalArea = 0;
            let sumGini = 0;
            let countGini = 0;

            paises.forEach(p => {
                totalPopulation += p.population || 0;
                totalArea += p.area || 0;
                
                // Desafío 5: Calcular promedio Gini omitiendo los países que no lo tienen (null)
                if (p.gini !== null && p.gini !== undefined && !isNaN(p.gini)) {
                    sumGini += p.gini;
                    countGini++;
                }
            });

            const promedioGini = countGini > 0 ? (sumGini / countGini) : 0;

            return {
                paises,
                totales: {
                    population: totalPopulation,
                    area: totalArea,
                    gini: promedioGini.toFixed(2)
                }
            };
        } catch (error) {
            console.error('❌ Error en getDashboardData:', error.message);
            throw error;
        }
    }
}

export default new CountryService();