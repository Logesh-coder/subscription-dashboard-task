import cors from 'cors';
import express, { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { errorHandler } from './middlewares/error.middleware';
import routes from './routes';
import { errorResponse } from './utils/apiResponse';

const app = express();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(morgan('dev'));

app.use('/api', routes);

app.use((_req: Request, res: Response, _next: NextFunction) => {
    res.status(404).json(errorResponse('Route not found'));
});

app.use(errorHandler);

export default app;
