import { a as axios } from './property.service-c2c0ec55.js';

class Token {
    constructor() {
        this.baseUrl = 'https://gateway.igloorooms.com/IRBE';
        axios.defaults.baseURL = this.baseUrl;
    }
    initialize() {
        if (Token.isInterceptorAdded) {
            return;
        }
        axios.interceptors.request.use(config => {
            if (!Token.token) {
                throw new MissingTokenError();
            }
            const prevHeaders = config.headers || {};
            if (!prevHeaders.hasOwnProperty('Authorization') || !prevHeaders['Authorization']) {
                config.headers.Authorization = Token.token;
            }
            // config.params = config.params || {};
            // config.params.Ticket = Token.token;
            return config;
        });
        Token.isInterceptorAdded = true;
    }
    getToken() {
        return Token.token;
    }
    setToken(token) {
        if (token === Token.token) {
            return;
        }
        Token.token = token;
        this.initialize();
    }
}
Token.token = '';
Token.isInterceptorAdded = false;
class MissingTokenError extends Error {
    constructor(message = 'Missing token!!') {
        super(message);
        this.name = 'MissingTokenError';
    }
}

export { Token as T };

//# sourceMappingURL=Token-a5c934d8.js.map