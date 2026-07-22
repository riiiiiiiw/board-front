import axios from "axios";
import { ENDPOINTS, axiosConfig } from "../config";

const api = axios.create(axiosConfig);

// 로그인
export const login = async (loginData) => {
    const response = await api.post(
        ENDPOINTS.ACCOUNT.LOGIN,
        loginData
    );

    return response.data;
};

// 로그아웃
export const logout = async() => {
    await api.post(ENDPOINTS.ACCOUNT.LOGOUT);

};

// 로그인 사용자 조회
export const getLoginUser = async () => {
    const response = await api.get(
        ENDPOINTS.ACCOUNT.ME
    );

    return response.data;
    
};