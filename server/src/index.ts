import express from 'express';
import { prisma } from "./prisma"
import zoneRoutes from './routes/zone.routes'
import cors from 'cors'

const app = express();

app.use(cors())
app.use(express.json());
app.use('/api',zoneRoutes)

const PORT = process.env.PORT || 3008;

app.listen(PORT, () => console.log(`success connect in port:${PORT}`));

process.on('SIGINT', async () => {
  
  await prisma.$disconnect();
  process.exit(0);
});