import React, { useState } from "react";
import { updateComment, deleteComment } from "../../api/commentAPI";

export default function CommentForm({ boardId, onSubmit }) {
    const [writer, setWriter] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        // handleCreateComment의 commentData 파라미터에 적용되는 데이터
        onSubmit({
            boardId,
            writer,
            content
        }); // onSubmit으로 데이터 전송

        setWriter("");
        setContent("");
    };

    return(
        <form onSubmit={handleSubmit}>
            <div>
                <input 
                    type="text"
                    placeholder="작성자"
                    value={writer}
                    onChange={(e) => setWriter(e.target.value)}
                />
            </div>
            <div>
                <textarea 
                    placeholder="댓글을 입력하세요."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
            </div>
            <button type="submit">
                댓글 등록
            </button>
        </form>
    );
}