import lib from "./assets/lib.png";
import React, { useState } from "react";
import Books from "./Book";
import Suppliers from "./Supplier";
import Borrowers from "./Borrowers";
import Publishers from "./Publishers";
import "./App.css";


function App() {
  const [currentPage, setCurrentPage] = useState("Dashboard");

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>📚 Library Dashboard</h2>
        <ul>
          <li
            onClick={() => setCurrentPage("Dashboard")}
            className={currentPage === "Dashboard" ? "active" : ""}
          >
            🏠 Dashboard
          </li>
          <li
            onClick={() => setCurrentPage("Books")}
            className={currentPage === "Books" ? "active" : ""}
          >
            📖 Books
          </li>
          <li
            onClick={() => setCurrentPage("Suppliers")}
            className={currentPage === "Suppliers" ? "active" : ""}
          >
            🚚 Suppliers
          </li>
          <li
            onClick={() => setCurrentPage("Borrowers")}
            className={currentPage === "Borrowers" ? "active" : ""}
          >
            👤 Borrowers
          </li>
          <li
            onClick={() => setCurrentPage("Publishers")}
            className={currentPage === "Publishers" ? "active" : ""}
          >
            🏢 Publishers
          </li>
        </ul>
      </aside>
      

      {/* Main Content */}
      <main className="main-content">
        {currentPage === "Dashboard" && (
          <div>
            <h1>🏠 Dashboard Overview</h1>
            <div className="overview-cards">
            <div className="card-1">
  <div className="card-icon">📚</div>
  <div className="card-info">
    <h3>Total Books</h3>
    <p>120</p>
    </div>
</div>

            <div className="card-available">
  <div className="card-icon">✅</div>
  <div className="card-info">
    <h3>Available Books</h3>
    <p>80</p>
  </div>
</div>
<div className="card-borrowed">
  <div className="card-icon">❌</div>
  <div className="card-info">
    <h3>Borrowed Books</h3>
    <p>40</p>
  </div>
</div>

           <div className="card-borrowers">
  <div className="card-icon">👤</div>
  <div className="card-info">
    <h3>Total Borrowers</h3>
    <p>35</p>
  </div>
</div>
</div>
  <div className="library-image-container">
  <img src={lib} alt="African Librarian and Students in Library" />
            </div>
          </div>
        )}

        {currentPage === "Books" && (
          <div>
            <h1>📖 Books Management</h1>
            <Books />
          </div>
        )}

        {currentPage === "Suppliers" && (
          <div>
            <h1>🚚 Suppliers Management</h1>
            <Suppliers />
          </div>
        )}

        {currentPage === "Borrowers" && (
          <div>
            <h1>👤 Borrowers Management</h1>
            <Borrowers />
          </div>
        )}

        {currentPage === "Publishers" && (
          <div>
            <h1>🏢 Publishers Management</h1>
            <Publishers />
          </div>
        )}

        {/* Footer */}
         <footer className="footer-cart">
          
        &copy; {new Date().getFullYear()} TECH HEROES Library System | Designed by Jimmy & Chakilla
      </footer>
      </main>
    </div>
  );
}

export default App;
