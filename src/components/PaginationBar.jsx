import React from "react";
import { useApp } from "../context/AppContext";

export default function PaginationBar() {
  const { pageCount, currentPage, goToPage, nextPage, prevPage } = useApp();

  const pages = Array.from({ length: pageCount }, (_, i) => i);

  return (
    <nav className="d-flex justify-content-center mt-4">
      <ul className="pagination">
        <li className={`page-item ${currentPage === 0 ? "disabled" : ""}`}>
          <button className="page-link" onClick={prevPage}>
            Prev
          </button>
        </li>

        {pages.map((p) => (
          <li key={p} className={`page-item ${p === currentPage ? "active" : ""}`}>
            <button className="page-link" onClick={() => goToPage(p)}>
              {p + 1}
            </button>
          </li>
        ))}

        <li className={`page-item ${currentPage === pageCount - 1 ? "disabled" : ""}`}>
          <button className="page-link" onClick={nextPage}>
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
}
