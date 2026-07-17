import "./Sidebar.css";
import { X } from "lucide-react";

function Sidebar({ open, setOpen }) {
  return (
    <>
      <div
        className={`overlay ${open ? "show" : ""}`}
        onClick={() => setOpen(false)}
      />

      <aside className={`sidebar ${open ? "active" : ""}`}>
        <button
          className="close-btn"
          onClick={() => setOpen(false)}
        >
          <X size={28} />
        </button>

        <nav className="sidebar-links">
          <a href="#">Home</a>
          <a href="#">Studio</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>
          <a href="#">FAQs</a>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;