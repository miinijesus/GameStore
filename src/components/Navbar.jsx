import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.log("Logout Error: ", error.message);
    }
  }
  return (
    <nav className="navbar">
      <h2 className="logo">Games Store</h2>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        {currentUser ? (
          <>
            <Link to={"/community"}>Community</Link>
            <Link to={"/forum"}>Forum</Link>
            <Link to={"/games"}>Games</Link>
            <Link to={"/contact"}>Contact</Link>
            <Link onClick={handleLogout} className="nav-logout-btn">Logout</Link>
          </>
        ) : (
          <>
            <li>
              <Link to="/games">Games</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>

            <li>
              <Link to="/login">Login</Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
export default Navbar;
