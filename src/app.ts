import express, { Express, Request, Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { getTemperatures } from './temperatures';

export function getPublicDirectory(): string {
  const distCandidate = path.resolve(__dirname, '../../public');
  if (fs.existsSync(distCandidate)) {
    return distCandidate;
  }
  return path.resolve(process.cwd(), 'public');
}

export function createApp(publicDir: string = getPublicDirectory()): Express {
  const app = express();

  app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
  });

  app.all('/health', (_req: Request, res: Response) => {
    res.status(405).json({ error: 'Method Not Allowed' });
  });

  app.get('/api/temperatures', (_req: Request, res: Response) => {
    res.status(200).json(getTemperatures());
  });

  app.all('/api/temperatures', (_req: Request, res: Response) => {
    res.status(405).json({ error: 'Method Not Allowed' });
  });

  app.use(express.static(publicDir));

  app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: 'Not Found' });
  });

  return app;
}
