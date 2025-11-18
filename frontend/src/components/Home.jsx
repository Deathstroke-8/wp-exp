import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div
      style={{
        backgroundImage: "linear-gradient(#00d5ff,#0095ff,rgba(93,0,255,.555))",
      }}
      className="d-flex flex-column justify-content-center align-items-center text-center vh-100"
    >
      <h1>Login Success Page</h1>

      <Link to="/blogs" className="btn btn-light my-2">
        View Blogs
      </Link>
      <Link to="/create" className="btn btn-light my-2">
        Create Blog
      </Link>
      <Link to="/login" className="btn btn-danger my-2">
        Logout
      </Link>
    </div>
  );
};

export default Home;
