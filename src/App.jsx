import React from "react";
import Header from "./components/Header";

import PaginationBar from "./components/PaginationBar";
import FeedbackModal from "./components/FeedbackModal";
import { useApp } from "./context/AppContext";
import PostsGrid from "./components/PostGrid";

export default function App() {
  const { loading } = useApp();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="text-center">
          <h3>Loading...</h3>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main className="container my-5">
    <PostsGrid/>
        <PaginationBar />
      </main>
      <FeedbackModal />
    </div>
  );
}
