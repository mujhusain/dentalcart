import instance from "./apiClient";
import { LOGIN_API } from "./endPoints";

type LoginData = {
    recipient: string,
    action: 'Login',
    verification_type: 'password',
    authentication_type: 'email',
    credential: string,
    new_password: string
}

export const login = (data: LoginData) => {
    return instance.post(LOGIN_API, data);
}