import React, {useEffect, useState} from "react";
import {useParams, Link, useNavigate} from "react-router-dom";
import { getBoard, deleteBoard } from "../../api/boardAPI";
import { getComments, createComment, deleteComment} from "../../api/commentAPI";

import CommentForm from "../../component/comment/CommentForm";
import CommentList from "../../component/comment/CommentList";

export default function BoardDetail() {
    const { boardId } = useParams(); // URL에서 boardId 가져오기
    const navigate= useNavigate(); // 페이지 이동용 훅
    const [board, setBoard] = useState(null);
    const [comments, setComments] = useState([]);

    // 컴포넌트가 마운트되거나 boardId가 바뀔 때 게시글 조회
    const fetchBoard = async () => {
            try {
                const data = await getBoard(boardId);
                setBoard(data); // 조회 데이터를 board 변수에 저장
            } catch (error) {
                console.error("게시글 조회 오류: ", error);
                alert("게시글 조회 중 오류 발생");
            }
        };

    // 댓글 조회
    const fetchComments = async () => {
        try {
            const data = await getComments(boardId);
            setComments(data);
        } catch (error) {
            console.error(error);
            alert("댓글 조회 실패");
        }
    };
        
    useEffect(() => {
        fetchBoard(); // 게시글 조회 호출
        fetchComments(); // 댓글 조회 호출
    }, [boardId]); // boardId 값이 변결될 때마다 컴포넌트 리렌더링

    // 게시글 삭제 핸들러
    const handleDelete = async () => {
        if(!window.confirm("삭제하시겠습니까?")) return;
        try {
            await deleteBoard(boardId);
            alert("게시글이 삭제되었습니다.");
            navigate("/boards");
        } catch (error) {
            console.error ("게시글 삭제 오류 : ", error);
            alert("게시글 삭제 중 오류 발생");
        }
    };

    // 댓글 등록
    const handleCreateComment = async (commentData) => {
        try {
            await createComment(commentData);
            fetchComments();
            alert("댓글 등록 성공");
        } catch (error) {
            console.error(error);
            alert("댓글 등록 실패");
        }
    };

    // 댓글 삭제
    const handleDeleteComment = async (commentId) => {
        if(!window.confirm("댓글을 삭제하시겠습니까?")) return;
        try {
            await deleteComment(commentId);
            fetchComments();
        } catch (error) {
            console.error(error);
            alert("댓글 삭제 실패");
        }
    };

    // 게시글 데이터가 아직 로딩 중 일 때
    if(!board) return <div>로딩 중</div>

    return(
        <div>
            <h1>{board.title}</h1>
            <p>{board.content}</p>
            <p>작성자 : {board.writer}</p>
            <Link to="edit">수정</Link>
            {/*
                - edit은 상대 경로로 설정되어 있음
                - 현재 페이지의 위치(/boards/:boardId)
                에서 하위 경로를 의미하므로
                /boards/:boardId/edit 형태로 연결된다.
            */}
            <button onClick={handleDelete}>삭제</button>
            <br />
            <Link to="/boards">목록</Link>
            <hr />
            <CommentForm 
                boardId={boardId}
                onSubmit={handleCreateComment}
            />
            <hr />
            <CommentList 
                comments={comments}
                onDelete={handleDeleteComment}
            />
        </div>
    );
    
}