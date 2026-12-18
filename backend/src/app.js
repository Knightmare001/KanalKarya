import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { ensureUploadDirExists, storageConfig } from './config/storage.js';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js';
import apiRoutes from './routes/index.js';

const app = express();

ensureUploadDirExists();

app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (storageConfig.driver === 'local') {
  app.use('/uploads', express.static(storageConfig.uploadPath));
}

app.use('/api', apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
