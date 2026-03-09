import { useNavigate } from "react-router-dom";
export default function Home() {

    const navigate = useNavigate();
    return (
      <div>
        <nav>
          <button onClick={() => navigate("/about")}>About</button>
          <button onClick={() => navigate("/contact")}>Contact</button>
        </nav>
        <h1>Home Page</h1>
        <p>Welcome to the home page of our application.</p>
      </div>
    );
}