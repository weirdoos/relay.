import type { Comment } from "../../types/Comment.types";
import CommentCard from "./CommentCard";

const CommentBlock = ({ comments }: { comments: Comment[] }) => {
  return (
    <div className="CommentBlock">
      <p className="CommentBlockText">Комментарии</p>
      <div className="CommentBlockWrapper">
        {comments.map((comment) => {
          return (
            <CommentCard
              username={comment.author.username}
              avatarUrl={comment.author.avatarUrl}
              authorId={comment.authorId}
              likesCount={comment._count.likes}
              text={comment.text}
            />
          );
        })}
      </div>
    </div>
  );
};

export default CommentBlock;
