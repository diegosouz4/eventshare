import express from 'express';
import cors from 'cors';

import { defaultMiddleware } from './middlewares/default.middleware';

const app = express();

app.use(cors({
  origin: '*',
  allowedHeaders: ['Content-Type', 'x-access-token'],
  methods: ['GET', 'PUT', 'POST', 'DELETE', 'PATCH'],
  optionsSuccessStatus: 204,
}));

app.use(express.json());
app.use(defaultMiddleware.setHelmet());

import systemRouter from './routers/system.router';
app.use('/api/v1/system', systemRouter);

app.use(defaultMiddleware.handle404());
export default app;