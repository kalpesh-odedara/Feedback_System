import Navbar from "./Navbar";
const Layout = ({ children }) => {
    return (<div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="bg-primary text-primary-foreground/70 text-center py-6 text-sm">
        <p>© 2026 FacultyPulse — Empowering Academic Excellence Through Feedback</p>
      </footer>
    </div>);
};
export default Layout;
