import axios from "axios"

export const uploadToCloudinary = async (file: File): Promise<string> => {
    const formData = new FormData()
    formData.append('file', file);
    formData.append('upload_preset', 'booking');

    const response = await axios.post('https://api.cloudinary.com/v1_1/dgclbjhp0/image/upload', formData)
    
    return response.data.secure_url
}