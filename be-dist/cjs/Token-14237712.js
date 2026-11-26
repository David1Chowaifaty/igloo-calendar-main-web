'use strict';

const property_service = require('./property.service-3685d0ea.js');

class Token {
    constructor() {
        this.baseUrl = 'https://gateway.igloorooms.com/IRBE';
        property_service.axios.defaults.baseURL = this.baseUrl;
    }
    initialize() {
        if (Token.isInterceptorAdded) {
            return;
        }
        property_service.axios.interceptors.request.use(config => {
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

exports.Token = Token;

//# sourceMappingURL=Token-14237712.js.map