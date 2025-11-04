import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AppContext = createContext();

export function useApp() {
  return useContext(AppContext);
}

export function AppProvider({ children }) {
  const PAGE_SIZE = 6;

  const [posts, setPosts] = useState([]); 
  const [currentPage, setCurrentPage] = useState(0);
  const [viewStyle, setViewStyle] = useState("card"); 
  const [loading, setLoading] = useState(true); 


  useEffect(() => {
    let cancelled = false;
    const fetchPromise = axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        if (!cancelled) setPosts(res.data || []);
      })
      .catch((err) => {
        console.error("Fetch posts error:", err);
        if (!cancelled) setPosts([]);
      });

    const timerPromise = new Promise((resolve) => setTimeout(resolve, 5000));

    Promise.all([fetchPromise, timerPromise]).then(() => {
      if (!cancelled) setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, []);


  const pageCount = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));

  useEffect(() => {
    if (currentPage > pageCount - 1) {
      setCurrentPage(Math.max(0, pageCount - 1));
    }
    
  }, [pageCount]);

  // get posts for current page
  const currentPosts = posts.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE
  );

  
  function removePost(id) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  function goToPage(pageIndex) {
    if (pageIndex < 0) pageIndex = 0;
    if (pageIndex > pageCount - 1) pageIndex = pageCount - 1;
    setCurrentPage(pageIndex);
  }

  function nextPage() {
    goToPage(currentPage + 1);
  }
  function prevPage() {
    goToPage(currentPage - 1);
  }

  function toggleView() {
    setViewStyle((v) => (v === "card" ? "compact" : "card"));
  }

  const value = {
    posts,
    currentPosts,
    currentPage,
    pageCount,
    goToPage,
    nextPage,
    prevPage,
    removePost,
    viewStyle,
    toggleView,
    loading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
