import { useAuth } from "../context/UseAuthContext";
import NavbarAdmin from "./NavbarAdmin";
import NavbarUser from "./NavbarUser";
import { Link } from "react-router-dom";
import { IoPersonAdd, IoLogIn } from "react-icons/io5";
import ToolTip from "@mui/material/Tooltip";

export default function Navbar() {
  const { isAuthenticated, isAdmin } = useAuth();
  if (isAuthenticated && isAdmin) {
    return <NavbarAdmin />;
  } else if (isAuthenticated) {
    return <NavbarUser />;
  }
  return (
    <nav className="bg-zinc-700 my-3 flex justify-between py-5 px-10 rounded-lg items-center">
      <Link to="/">
        <h1 className="text-2xl font-bold">Productos</h1>
      </Link>
      <ul className="flex gap-2">
        <li>
          <ToolTip title="Iniciar sesion">
            <Link
              to="/login"
              className="bg-zinc-500 hover:bg-zinc-600 px-4 py-1 rounded-sm flex items-center gap-x-1"
            >
              <IoLogIn size={30} />
            </Link>
          </ToolTip>
        </li>
        <li>
          <ToolTip title="Registrarse">
            <Link
              to="/register"
              className="bg-zinc-500 hover:bg-zinc-600 px-4 py-1 rounded-sm flex items-center gap-x-1"
            >
              <IoPersonAdd size={30} />
            </Link>
          </ToolTip>
        </li>
      </ul>
    </nav>
  );
}
