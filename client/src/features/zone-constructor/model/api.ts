import { apiClient } from "@/shared/api/apiClient";

export const zones = async (values:any) => {
    try {
        const res = await apiClient.post(`/zones/items`, values);
        return res.data
    } catch (error) {
        console.error("Ошибка запроса при создан")
    }
}