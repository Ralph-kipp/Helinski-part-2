import axios from 'axios';

const getAll = (searchTerm) => {
    if (searchTerm) {
        return axios.get(`https://studies.cs.helsinki.fi/restcountries/api/name/${searchTerm}`)
        .then((response) => {
        console.log(response.data);
        return response.data;
        }).catch((error) => {
         console.error('Error fetching countries:', error);
         return [];
        });
    } else {
        return axios.get('https://studies.cs.helsinki.fi/restcountries/api/all')
        .then((response) => {
        console.log(response.data);
        return response.data;
        }).catch((error) => {
         console.error('Error fetching countries:', error);
         return [];
        });
    }
}

export default {getAll};