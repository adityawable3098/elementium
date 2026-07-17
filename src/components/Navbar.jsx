import "./Navbar.css";
import { Menu } from "lucide-react";
import { useState } from "react";
import Sidebar from "../components/Sidebar";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="container">
          <h2 className="logo">Elementium</h2>

          <nav className="nav-links">
            <a href="#">Home</a>
            <a href="#">Studio</a>
            <a href="#">Services</a>
            <a href="#">Contact</a>
            <a href="#">FAQs</a>
          </nav>

          <button
            className="menu-btn"
            onClick={() => setOpen(true)}
          >
            <Menu size={26} />
          </button>
        </div>
      </header>

      <Sidebar
        open={open}
        setOpen={setOpen}
      />
    </>
  );
}

export default Navbar;