import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllBoards } from "../../api/boardAPI";
import { useAuth } from "../../context/AuthContext";

export default function BoardList() {
    const [boards, setBoards] = useState([]); // 빈 배열로 초기화

    // 로그인 사용자 정보
    const { loginUser } = useAuth();

    // useEffect : 컴포넌트가 렌더링된 이후에 실행되는 훅
    // 데이터 불러오기, 이벤트 리스너 등록, 타이머 설정 등에 사용
    // useEffect(() => { ... }, [deps])
    // deps의 값이 바뀔 때마다 렌더링 다시 실행
    // [] (빈 배열 상태) : 처음 한 번만 실행
    // [state, props] : 특정 값이 변할 때마다 실행

    // 컴포넌트 마운트 시 전체 게시글 조회
    useEffect(() => {
        const fetchBoards = async () => {
            const data = await getAllBoards();
            console.log(data);
            setBoards(data);
        };

        fetchBoards();
    }, []);

    return(
        <div>
            <h1>게시판 리스트</h1>
            {loginUser && (
                <Link to="create">글 작성</Link>
            )}
            {/* /boards/create로 이동 */}

            <ul>
                {boards.length === 0 ? (
                    <li>게시글이 없습니다.</li>
                ) : (
                    // 게시글이 있을 때
                    boards.map((board) => (
                        <li key={board.boardId}>
                            <Link to={`${board.boardId}`}>{board.boardId}</Link> - 작성자 : {board.writer}
                            {/* /boards/:boardId 라우터 경로랑 매핑 */}
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
}