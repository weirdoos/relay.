import { useState } from "react";
import type { Post } from "../../types/Post.types";
import Avatar from "../Avatar";
import "./Post.css";
import { ApiClient } from "../../Features/api/app.api";

const PostCard = ({ post }: { post: Post }) => {
  const [isCommentsOpen, setIsCommentsOpen] = useState<Boolean>(false);
  const [comments, setComments] = useState<Comment[]>([]);

  async function getComments(id: string) {
    const response = await ApiClient.get(`/by-post-id/${id}`);
    const comments = response.data;
    setComments(comments);
    setIsCommentsOpen(true);
  }
  return (
    <div className="PostContainer">
      <header className="headerCard">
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
          {post.description && <p>{post.description}</p>}
        </div>
        <div className="media">
          {post.dataUrl && <img className="PostImg" src={post.dataUrl}></img>}
        </div>
      </div>
      <div className="actions">
        <div className="like action">
          <button type="button" className="actionBtn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              height="24px"
              width="24px"
              fill="#e3e3e3"
            >
              <path d="M12,21l-1.45-1.3q-2.53-2.27-4.18-3.92q-1.65-1.65-2.63-2.96Q2.78,11.5 2.39,10.4T2,8.15Q2,5.8 3.58,4.22T7.5,2.65q1.3,0 2.48,0.55T12,4.75q0.85-1 2.03-1.55T16.5,2.65q2.35,0 3.93,1.57T22,8.15q0,1.15-0.39,2.25t-1.36,2.41q-0.97,1.31-2.63,2.96q-1.65,1.65-4.17,3.92L12,21Zm0-2.7q2.4-2.15 3.95-3.69t2.45-2.67t1.25-2.03Q20,9.02 20,8.15q0-1.5-1-2.5t-2.5-1q-1.17,0-2.17,0.66q-1,0.66-1.38,1.69h-1.9Q10.68,5.97 9.68,5.31T7.5,4.65q-1.5,0-2.5,1T4,8.15Q4,9.02 4.35,9.91T5.6,11.94t2.45,2.67T12,18.3Zm0-6.83Z" />
            </svg>
          </button>{" "}
          {post._count.likes}
        </div>
        <div className="comment action">
          <button type="button" className="actionBtn">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              height="24px"
              width="24px"
              fill="#e3e3e3"
            >
              <path d="M2,22V4Q2,3.17 2.59,2.59T4,2H20q0.83,0 1.41,0.59T22,4V16q0,0.82-0.59,1.41T20,18H6L2,22Zm3.15-6H20V4H4V17.13L5.15,16ZM4,16V4V16Z" />
            </svg>
          </button>{" "}
          {post._count.comments}
        </div>
      </div>
    </div>
  );
};

export default PostCard;
