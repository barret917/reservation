import { apiClient } from "@/shared/api/apiClient";


export const createZone = async (value:any) => {
    try {
        const response = await apiClient.post("/zones", value)
        console.log(response)
        return response.data;
    } catch (error) {
        console.error('Ошибка энпоинта при создании зоны')
    }
}