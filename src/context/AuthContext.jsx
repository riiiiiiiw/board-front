// 로그인 사용자 정보 관리
import { createContext, useContext, useEffect, useState } from "react";
import { getLoginUser } from "../api/accountAPI";
import { create } from "axios";

// Context 생성
const AuthContext = createContext();

export function AuthProvider({ children }) {
    // 로그인 사용자 정보
    const [loginUser, setLoginUser] = useState(null);

    // 로딩 여부
    const [loading, setLoading] = useState(true);

    // 앱 시작 시 로그인 여부 확인
    useEffect(() => {
        const fetchLoginUser = async () => {
            try {
                const user = await getLoginUser();
                setLoginUser(user);
            } catch (error) {
                setLoginUser(null);
            } finally {
                setLoading(false);
            }
        };
        fetchLoginUser();
    }, []);

    return(
        <AuthContext.Provider
            value={{
                // 로그인 사용자 정보
                loginUser, 
                // 로그인/로그아웃 시 사용자 정보 변경 함수
                setLoginUser,
                // 로그인 확인 완료 여부
                loading
            }}
        >
            {/* 하위 컴포넌트에서 Context 사용 가능 */}
            {children}
        </AuthContext.Provider>
    );

}

// Context 사용 Hook
// 로그인 정보를 사용 가능
export function useAuth() {
    return useContext(AuthContext);
}