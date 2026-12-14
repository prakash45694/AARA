/**
 * Centralized API Client prepared for Phase 2 (Java Spring Boot + JWT + MySQL).
 * Currently resolves Phase 1 local catalog data using the exact same async contract.
 */
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1',
  TIMEOUT: 10000,
};

export function getAuthHeaders() {
  const token = localStorage.getItem('aara_jwt_token');
  return token
    ? { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
    : { 'Content-Type': 'application/json' };
}
