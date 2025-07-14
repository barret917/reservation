
import { Router } from 'express';
import { getZone, createZone, saveZoneItems, getZoneItems } from '../controllers/zone.controller'; 

const router = Router();

router.get('/zones', getZone); 
router.post('/zones', createZone); 
router.post('/zones/items', saveZoneItems);
router.get('/zones/:zoneId/items', getZoneItems);

export default router;
