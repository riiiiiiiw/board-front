import React, { useState } from "react";
import { createBoard } from "../../api/boardAPI"; // axios 기반 게시글
import { useNavigate } from "react-router-dom"; // 페이지 이동용 훅
// npm install react-router-dom 실행하여 라이브러리 설치
import { useAuth } from "../../context/AuthContext";

const BoardCreate = () => {
    const navigate = useNavigate(); // 페이지 이동을 위한 객체 

    const { loginUser, loading } = useAuth();

    // 폼 상태 데이터를 객체로 관리 : title, content, writer
    const [form, setForm] = useState({
        title: "",
        content: "", // 빈 데이터로 변수 초기화
    });

    // input, textarea 변경 시 호출하는 메소드
    // form의 입력 데이터가 변경되면 name, value에 값을 적용
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,        // 기존 상태 유지
            [name]: value,  // 변경된 필드만 업데이트
        }));
    };

    // 폼 제출시 호출
    const handleSubmit = async (e) => {
        e.preventDefault(); // 페이지 새로고침 방지 
        try {
            await createBoard(form);
            alert("게시글이 성곡적으로 등록되었습니다.");
            navigate("/boards"); // 게시글 목록 페이지로 이동
        } catch (error) {
            alert("게시글 등록에 실패했습니다.");
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!loginUser) {
        return <Navigate to="/login" replace />;
    }
    
    return(
        // onChange : 변경이 일어나면 name, value를 같이 가져오겠다 / 그리고 필드 변경
        <div>
            <h2>게시글 작성</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    name="title"
                    placeholder="제목"
                    value={form.title}
                    onChange={handleChange}
                    required
                />
                <br />
                <textarea 
                    name="content"
                    placeholder="내용"
                    value={form.content}
                    onChange={handleChange}
                    required
                />
                <br />
                
                <button type="submit">작성</button>
            </form>
        </div>
    );
};

export default BoardCreate;