import axios from 'axios';
import countryRepository from '../repositories/countryRepository.mjs';

class CountryService {
    async fetchAndSeedCountries() {
        const response = await axios.get('https://restcountries.com/v3.1/region/america');
        const listaPaises = response.data;

        const filtrados = listaPaises.filter(item => item.languages && item.languages.spa);

        const limpios = filtrados.map(item => {
            let valorGini = null;
            if (item.gini && typeof item.gini === 'object'){
                const anios = Object.keys(item.gini);
                if (anios.length > 0) {
                    const ultimoAnio = anios[anios.length - 1];
                    valorGini = parseFloat(item.gini[ultimoAnio]) || null;
                }
            }

            return {
                name: {
                    official: item.name.official || "Sin Nombre Oficial"
                },
                capital: item.capital || [],
                borders: item.borders || [],
                area: item.area || 0,
                population: item.population || 0,
                gini: valorGini,
                timezones: item.timezones || [],
                creador: "Maciel Ponce"

            }
        });

        for (const pais of limpios) {
            await countryRepository.upsert(pais);
        }

        return limpios.length;
    }

    async getDashboardData() {
        const lista = await countryRepository.getALL();

        let totalPoblacion = 0;
        let totalArea = 0;
        let sumaGini = 0;
        let contadorGini = 0;

        lista.forEach (p => {
            totalPoblacion += Number(p.population) || 0;
            totalArea += Number(p.area) || 0;

            if (p.gini !== null && p.gini !== undefined && !isNaN(p.gini)) {
                sumaGini += Number(p.gini);
                contadorGini++;
            }
        });

        const promedioGini = contadorGini > 0 ? (sumaGini / contadorGini) : 0;

        return {
            paises: lista,
            totales: {
                population: totalPoblacion,
                area: totalArea,
                gini: promedioGini.toFixed(2)
            }
        };
    }
}

export default new CountryService();