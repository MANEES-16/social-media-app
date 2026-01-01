import { useState } from "react";

const Post = ({ post, onDelete }) => {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(post.comments || []);

  const addComment = () => {
    if (!comment) return;

    setComments([...comments, { text: comment }]);
    setComment("");
  };

  return (
    <div className="card mb-3">
      <div className="card-header d-flex align-items-center">
        <img
          src={post.user.profilePic || "https://via.placeholder.com/40"}
          alt="user"
          className="rounded-circle me-2"
          width="40"
          height="40"
        />
        <strong>{post.user.name}</strong>

        <button
          className="btn btn-sm btn-danger ms-auto"
          onClick={() => onDelete(post._id)}
        >
          Delete
        </button>
      </div>

      <div className="card-body">
        <p>{post.text}</p>

        {post.image && (
          <img
            src={`http://localhost:5000/uploads/${post.image}`}
            alt="post"
            className="img-fluid rounded"
          />
        )}
      </div>

      <div className="card-footer">
        <div className="mb-2">
          {comments.map((c, i) => (
            <div key={i} className="border rounded p-1 mb-1">
              {c.text}
            </div>
          ))}
        </div>

        <div className="d-flex">
          <input
            className="form-control me-2"
            placeholder="Add a comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <button className="btn btn-primary" onClick={addComment}>
            Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default Post;
