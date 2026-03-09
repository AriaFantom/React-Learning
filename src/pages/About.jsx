import { useNavigate } from "react-router-dom";
export default function About() {
  const navigate = useNavigate();
  return (
    <div>
      <nav>
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/contact")}>Contact</button>
      </nav>
      <h1>About Page</h1>
      <p>This is the about page of our application.</p>
    </div>
  );
}
