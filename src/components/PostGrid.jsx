import React from "react";
import { useApp } from "../context/AppContext";
import PostCard from "./PostCard";

export default function PostsGrid() {
  const { currentPosts } = useApp();

  if (!currentPosts || currentPosts.length === 0) {
    return (
      <div className="text-center py-5">
        <h5>No posts to display</h5>
      </div>
    );
  }

  return (
    <div className="row gy-4">
      {currentPosts.map((post) => (
        <div key={post.id} className="col-12 col-md-6 col-lg-4">
          <PostCard post={post} />
        </div>
      ))}
    </div>
  );
}
