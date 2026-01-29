// ១. ប្រើ api (axios instance) ដែលយើងបានបង្កើតដើម្បីឱ្យវា Refresh Token ស្វ័យប្រវត្តិ
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/',
});

// កន្លែងស្ទាក់ Request: បន្ថែម Access Token ទៅក្នុង Header ជានិច្ច
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// កន្លែងស្ទាក់ Response: បើអស់សុពលភាព (401) វានឹង Refresh Token
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        // បើ Error 401 និងមិនទាន់បានព្យាយាម Refresh ទេ
        if (error.response.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                const refreshToken = localStorage.getItem('refreshToken');
                
                // ហៅទៅកាន់ Django API ដើម្បីប្តូរយក Access Token ថ្មី
                const res = await axios.post('http://127.0.0.1:8000/api/token/refresh/', {
                    refresh: refreshToken,
                });

                if (res.status === 200) {
                    // រក្សាទុក Access Token ថ្មី
                    localStorage.setItem('accessToken', res.data.access);
                    
                    // ផ្ញើ Request ចាស់ដែលធ្លាប់ Error នោះទៅម្តងទៀតជាមួយ Token ថ្មី
                    originalRequest.headers.Authorization = `Bearer ${res.data.access}`;
                    return axios(originalRequest);
                }
            } catch (refreshError) {
                // បើ Refresh Token ក៏អស់សុពលភាពដែរ ត្រូវឱ្យ User Login ម្តងទៀត
                localStorage.clear();
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);

export default api;