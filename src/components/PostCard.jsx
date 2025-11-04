import React from "react";
import { useApp } from "../context/AppContext";

export default function PostCard({ post }) {
  const { removePost, viewStyle } = useApp();

  return (
    <div className={`card p-3 h-100 ${viewStyle === "card" ? "card-hover" : ""}`}>
      <div className="d-flex justify-content-between align-items-start">
        <h5 className="card-title mb-1">{post.title}</h5>
        {/* red cross icon to remove */}
        <div
          className="close-icon ms-2"
          onClick={() => removePost(post.id)}
          title="Remove post"
        >
          &times;
        </div>
      </div>

      {viewStyle === "card" ? (
        <div>
          <p className="card-text text-muted">{post.body}</p>
          <div className="mt-auto d-flex justify-content-between align-items-center">
            <small className="text-secondary">Post ID: {post.id}</small>
            <button className="btn btn-sm btn-outline-primary">Read</button>
          </div>
        </div>
      ) : (
        <div className="d-flex justify-content-between align-items-center mt-2">
          <p className="mb-0 text-muted small">{post.body.substring(0, 80)}...</p>
          <button className="btn btn-sm btn-outline-secondary">Read</button>
        </div>
      )}
    </div>
  );
}
