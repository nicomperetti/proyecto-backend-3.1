import mongoose from 'mongoose';

export function assertObjectId(id) {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error('El identificador no es válido.');
    error.statusCode = 400;
    throw error;
  }
}

export function parsePagination(query, defaults) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || defaults.PAGE);
  const requestedLimit = Number.parseInt(query.limit, 10) || defaults.LIMIT;
  const limit = Math.min(Math.max(1, requestedLimit), defaults.MAX_LIMIT);
  return { page, limit };
}
