import domen from './instance';

export const loginUser = (value) => {
    return domen.post('/auth/login', value);
};
export const SignUpQuery = (value) => {
    return domen.post('/auth/register', value);
};

export const getProducts = (value) => {
    return domen.get(`/products`,value).then(res => res.data);
}
export const getProductSearc = (value) => {
    return domen.get(`/products/search`,value).then(res => res.data);
}