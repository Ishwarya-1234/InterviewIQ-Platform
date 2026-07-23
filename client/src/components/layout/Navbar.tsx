import { Link } from "react-router-dom";
import Button from "../ui/Button";

function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-5 border-b border-slate-800">
      <h1 className="text-2xl font-bold text-indigo-400">InterviewIQ</h1>

      <div className="flex gap-6">
        <Link to="/login">
          <Button>Login</Button>
        </Link>

        <Link to="/register">
          <Button>Sign Up</Button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
