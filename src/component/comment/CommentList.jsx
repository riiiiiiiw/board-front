import CommentItem from "./CommentItem";


export default function CommentList( { comments, onDelete } ) {
    console.log(comments); 
    if(comments.length === 0) {
        return (
            <p>등록된 댓글이 없습니다.</p>
        );
    }

    return (
        <div>
            {comments.map(comment => (
                <CommentItem 
                    key={comment.commentId}
                    comment={comment}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}