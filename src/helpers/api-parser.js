const isValidDomain = require('is-valid-domain')
const isValidPath = require('is-valid-path');
const validation = require('../config/validation.constants')

const isValidApi = (api) => {
    try {
        const { method, host, path } = splitFullApi(api);
    
        return method && validation.SUPPORTED_METHOD.includes(method) &&
               host && isValidHost(host) &&
               path && isValidDomainPath(path);    
    }
    catch {
        return false;
    }
}

const splitFullApi = (api) => {
    const [method, hostAndPath] = api.split(' ');
    const seperatorIndex = hostAndPath.indexOf('/');

    return { 
        method: method,
        host: seperatorIndex === -1 ? hostAndPath : hostAndPath.slice(0, seperatorIndex),
        path: seperatorIndex === -1 ? "/" : hostAndPath.slice(seperatorIndex)
    }
}

const isValidHost = (host) => {
    return isValidDomain(host);
}

const isValidDomainPath = (path) => {
    return path.startsWith('/') && isValidPath(path);
}


module.exports = {
    splitFullApi,
    isValidApi,
    isValidHost,
    isValidDomainPath
};