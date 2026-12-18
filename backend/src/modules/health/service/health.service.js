import { checkDatabaseConnection } from '../repositories/health.repository.js';

export async function getHealthStatus() {
  let database = { status: 'disconnected' };

  try {
    database = await checkDatabaseConnection();
  } catch (error) {
    database = {
      status: 'disconnected',
      error: error.message,
    };
  }

  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    database,
  };
}
