import instance from "./apiClient";
import { LOGIN_API } from "./endPoints";

type LoginData = {
    recipient: string,
    action: 'login',
    verification_type: 'password',
    authentication_type: 'email',
    credential: string,
    new_password: string
}

export const login = async (data: LoginData) => {
    const res =  await instance.post(LOGIN_API, data);
    return res.data;
}