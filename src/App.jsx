import { useState, useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import Navbar from "./components/Navbar";

function AppRoutes() {
  const { user } = useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedPostId, setSelectedPostId] = useState(null);

  const navigate = (page, postId = null) => {
    setCurrentPage(page);
    if (postId) setSelectedPostId(postId);
  };

  return (
    <div className="app">
      <Navbar navigate={navigate} currentPage={currentPage} />
      {currentPage === "home" && <HomePage navigate={navigate} />}
      {currentPage === "login" && <LoginPage navigate={navigate} />}
      {currentPage === "blog" && <BlogPage navigate={navigate} />}
      {currentPage === "post" && (
        <BlogPostPage postId={selectedPostId} navigate={navigate} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
