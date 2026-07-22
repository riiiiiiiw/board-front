import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLoginUser, login } from "../api/accountAPI";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const navigate = useNavigate();
    const { setLoginUser } = useAuth(); // 전역 사용자 정보 변경 변수

    const [ loginData, setLoginData ] = useState({
        username: "",
        password: ""
    });

    const handleChange = (e) => {
        // e(event) : input 태그에 이벤트가 발생되면
        // 발생된 상황에 대한 정보를 저장
        // input 데이터가 변경되면 loginData 변수에 변경된 데이터를 적용
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(loginData);
            alert("로그인 성공");
            const user = await getLoginUser();
            setLoginUser(user); // LoginUser 데이터를 모든 페이지에서 사용 가능
            navigate("/boards");
        } catch (error) {
            alert("아이디 또는 비밀번호가 올바르지 않습니다.");
        }
    };

    return (
        <div>
            <h2>로그인</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="text"
                        name="username"
                        placeholder="아이디"
                        value={loginData.username}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <input
                        type="password"
                        name="password"
                        placeholder="비밀번호"
                        value={loginData.password}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">로그인</button>
            </form>
        </div>
    );

}