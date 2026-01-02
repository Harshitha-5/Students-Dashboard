import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Students from "./pages/Students";
import Enroll from "./pages/Enroll";

function App() {
  const [page, setPage] = useState<string>("dashboard");

  const renderPage = () => {
    switch (page) {
      case "dashboard":
        return <Dashboard />;
      case "courses":
        return <Courses />;
      case "students":
        return <Students />;
      case "enroll":
        return <Enroll />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      {/* Top Navbar */}
      <Navbar />

      {/* Main Layout */}
      <div className="app">
        {/* Left Sidebar */}
        <Sidebar setPage={setPage} />

        {/* Page Content */}
        <div className="content">
          {renderPage()}
        </div>
      </div>
    </>
  );
}

export default App;




