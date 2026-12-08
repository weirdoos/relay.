import type { Post } from "../../types/Post.types";
import Avatar from "../Avatar";
import "./Post.css";

const PostCard = ({ post }: { post: Post }) => {
  return (
    <div className="PostContainer">
      <header className="header">
        <div className="img-user">
          <Avatar avatarUrl={post.author?.avatarUrl} id={post.authorId} />
          <p>{`@${post.author?.username}`}</p>
        </div>
        <div className="edit-button">
          <button type="button" className="moreBtn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              height="48px"
              width="48px"
              fill="#ffffff"
            >
              <path d="M6,14q-0.82,0-1.41-0.59T4,12t0.59-1.41T6,10q0.83,0 1.41,0.59Q8,11.18 8,12T7.41,13.41T6,14Zm6,0q-0.82,0-1.41-0.59T10,12t0.59-1.41T12,10t1.41,0.59Q14,11.18 14,12t-0.59,1.41T12,14Zm6,0q-0.82,0-1.41-0.59T16,12t0.59-1.41T18,10t1.41,0.59Q20,11.18 20,12t-0.59,1.41T18,14Z" />
            </svg>
          </button>
        </div>
      </header>
      <div className="data">
        <div className="title">{post.title && <h2>{post.title}</h2>}</div>
        <div className="description">
          {post.description && <h2>{post.description}</h2>}
        </div>
        <div className="media">
          {post.dataUrl && <img className="PostImg" src={post.dataUrl}></img>}
        </div>
      </div>
      <div className="actions">
        <div className="like">❤️ {post._count.likes}</div>
        <div className="comment">+ {post._count.comments}</div>
      </div>
    </div>
  );
};

export default PostCard;
