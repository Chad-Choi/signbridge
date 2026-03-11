import apiClient from "./apiClient";

export const getAllUsers = () => {
    return apiClient.get('/users'); // GET /api/users
};

export const createUser = (userData) => {
    return apiClient.post('/users', userData) // POST /api/users
}

export const updateUser = (id, userData) => {
    return apiClient.put(`/users/${id}`, userData); // PUT /api/users/{id}
};

export const deleteUser = (id) => {
    return apiClient.delete(`/users/${id}`); // DELETE /api/users/{id}
};

export const mockVerifyAccess = (nfcQrId) => {
    // POST /api/auth/verify (인증 Mocking)
    return apiClient.post('/auth/verify', {nfcQrId});
};