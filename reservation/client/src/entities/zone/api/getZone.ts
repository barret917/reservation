import karaoke from '@/assets/karaoke.png';
import ps4 from '@/assets/ps4.png';
import billyard from '@/assets/billyard.png';
import disco from '@/assets/disco.png';
import { apiClient } from '@/shared/api/apiClient';

export const getZones = async () => {
  try {
    const res = await apiClient.get('/zones');
    return res.data
  } catch (error) {
    console.error('Ошибка при запросе зон',error)
  }
}
