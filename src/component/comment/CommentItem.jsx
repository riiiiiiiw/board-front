export default function CommentItem({ comment, onDelete }) {
    return(
        <div>
            <div>
                <strong>{comment.writer}</strong>
            </div>
            <div>
                {comment.content}
            </div>
            <div>
                {comment.regDate}
            </div>
            <button onClick={() => onDelete(comment.commentId)}>
                삭제</button>
        </div>
    );
}