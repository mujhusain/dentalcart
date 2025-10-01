import axios from 'axios';
const instance = axios.create({
    baseURL: 'https://apis.dentalkart.com/',
    timeout: 30000,
});

export const imagesBaseURL = 'https://images.dentalkart.com/media/catalog/product/'
export default instance;