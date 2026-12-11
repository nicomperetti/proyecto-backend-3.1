export const USER_ROLES = Object.freeze({
  ADMIN: 'ADMIN',
  USER: 'USER'
});

export const PRODUCT_STATUS = Object.freeze({
  AVAILABLE: 'AVAILABLE',
  OUT_OF_STOCK: 'OUT_OF_STOCK'
});

export const DEFAULTS = Object.freeze({
  USER_ROLE: USER_ROLES.USER,
  PAGE: 1,
  LIMIT: 10,
  MAX_LIMIT: 100
});
