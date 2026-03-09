import { useNavigate } from "react-router-dom";
export default function Contact() {
  const navigate = useNavigate();
  return (
    <div>
      <nav>
        <button onClick={() => navigate("/about")}>About</button>
        <button onClick={() => navigate("/")}>Home</button>
      </nav>
      <h1>Contact Page</h1>
      <p>This is the contact page of our application.</p>
    </div>
  );
}
