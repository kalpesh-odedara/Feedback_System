import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { GraduationCap, Menu, X, LogOut, User } from "lucide-react";
const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Give Feedback", path: "/feedback" },
  { label: "Contact", path: "/contact" },
  { label: "Admin", path: "/admin" },
];
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName");

  const handleLogout = () => {
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };
  return (<nav className="sticky top-0 z-50 bg-primary shadow-lg">
    <div className="container mx-auto flex items-center justify-between px-4 py-3">
      <Link to="/" className="flex items-center gap-2 text-primary-foreground">
        <GraduationCap className="h-7 w-7 text-gold" />
        <span className="font-serif text-xl font-bold tracking-wide">FacultyPulse</span>
      </Link>

      {/* Desktop */}
      <ul className="hidden md:flex items-center gap-1">
        {navItems.map((item) => (<li key={item.path}>
          <Link to={item.path} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === item.path
            ? "bg-navy-light text-gold"
            : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-navy-light/50"}`}>
            {item.label}
          </Link>
        </li>))}
      </ul>

      {/* User Profile / Logout */}
      <div className="hidden md:flex items-center gap-4 ml-4">
        {userName && (
          <div className="flex items-center gap-2 text-gold">
            <User className="h-5 w-5" />
            <span className="font-medium">Hi, {userName}</span>
          </div>
        )}
        {userName && (
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground hover:bg-navy-light/50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        )}
      </div>

      {/* Mobile toggle */}
      <button className="md:hidden text-primary-foreground" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
        {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>
    </div>

    {/* Mobile menu */}
    {mobileOpen && (<div className="md:hidden bg-primary border-t border-navy-light">
      <ul className="flex flex-col px-4 py-2">
        {navItems.map((item) => (<li key={item.path}>
          <Link to={item.path} onClick={() => setMobileOpen(false)} className={`block px-4 py-3 rounded-md text-sm font-medium transition-colors ${location.pathname === item.path
            ? "bg-navy-light text-gold"
            : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-navy-light/50"}`}>
            {item.label}
          </Link>
        </li>))}
      </ul>
    </div>)}
  </nav>);
};
export default Navbar;
