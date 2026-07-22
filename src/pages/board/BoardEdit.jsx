import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBoard, updateBoard } from "../../api/boardAPI"; // axios 기반 API 함수

export default function BoardEdit() {
  const { boardId } = useParams(); // URL에서 게시글 ID 가져오기
  const navigate = useNavigate(); // 페이지 이동용 훅
  const [board, setBoard] = useState({ title: "", content: "", writer: "" }); // 게시글 상태

  // 단일 게시글 조회: 컴포넌트 마운트 시 또는 boardId 변경 시 호출
  useEffect(() => {
    const fetchBoard = async () => {
      try {
        const data = await getBoard(boardId); // axios API로 단일 게시글 조회
        setBoard(data); // 상태에 게시글 데이터 저장
      } catch (error) {
        console.error("게시글 조회 오류:", error);
        alert("게시글을 불러오는 중 오류가 발생했습니다."); // 오류 알림
      }
    };
    fetchBoard();
  }, [boardId]);

  // 게시글 수정 제출 핸들러
  const handleSubmit = async (e) => {
    e.preventDefault(); // 페이지 새로고침 방지
    try {
      await updateBoard(boardId, board); // axios API로 게시글 수정
      alert("게시글이 수정되었습니다."); // 성공 알림
      navigate(`/boards/${boardId}`); // 수정 후 게시글 상세 페이지로 이동
    } catch (error) {
      console.error("게시글 수정 오류:", error);
      alert("게시글 수정 중 오류가 발생했습니다."); // 오류 알림
    }
  };

  return (
    <div>
      <h1>글 수정</h1>
      <form onSubmit={handleSubmit}>
        {/* 제목 입력 */}
        <div>
          <label>제목: </label>
          <input
            value={board.title}
            onChange={(e) => setBoard({ ...board, title: e.target.value })} // 상태 업데이트
            required
          />
        </div>

        {/* 내용 입력 */}
        <div>
          <label>내용: </label>
          <textarea
            value={board.content}
            onChange={(e) => setBoard({ ...board, content: e.target.value })} // 상태 업데이트
            required
          />
        </div>

        {/* 작성자 입력 */}
        <div>
          <label>작성자: </label>
          <input
            value={board.writer}
            onChange={(e) => setBoard({ ...board, writer: e.target.value })} // 상태 업데이트
            required
          />
        </div>

        {/* 제출 버튼 */}
        <button type="submit">수정</button>
      </form>
    </div>
  );
}
