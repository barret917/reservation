import { apiClient } from '@/shared/api/apiClient';

export const getZoneItems = async (zoneId: any) => {
  try {
    const res = await apiClient.get(`zones/${zoneId}/items`);
    console.log(res.data);
    return res.data;
  } catch (error) {
    console.error('Ошибка запроса при получении элементов зоны:', error);
    return [];
  }
};
