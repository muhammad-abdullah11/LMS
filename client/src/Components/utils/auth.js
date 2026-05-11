// utils/auth.js
export const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expiry = payload.exp * 90000; // Convert to milliseconds
    return Date.now() >= expiry;
  } catch (error) {
    console.error(error);
    return true;
  }
};

export const getToken = () => {
  return localStorage.getItem('token');
};

export const removeToken = () => {
  localStorage.removeItem('token');
};