import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { Link, useNavigate } from "react-router";
import { IoBagAdd, IoBagOutline, IoBagSharp, IoChevronDownSharp, IoLogOut, IoLogOutOutline, IoPerson, IoReceiptOutline } from "react-icons/io5";
import CartLink from "./CartLink";
import { useAuth } from "../context/UseAuthContext";

const menuItemClass = "flex w-full items-center gap-2 rounded px-3 py-2 text-left data-focus:bg-zinc-600";

export default function NavbarAccount({ admin = false }) {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  const productsPath = admin ? "/products" : "/getallproducts";
  const BagIcon = admin ? IoBagSharp : IoBagOutline;
  const LogoutIcon = admin ? IoLogOut : IoLogOutOutline;

  return (
    <nav className="my-3 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-zinc-700 px-4 py-5 sm:px-10">
      <Link to={productsPath} className="text-xl font-bold">
        {admin ? "Panel Administrador" : "Productos"}
      </Link>
      <div className="flex items-center gap-4">
        <Menu>
          <MenuButton className="flex items-center gap-2 rounded px-2 py-1 hover:bg-zinc-600">
            Productos <IoChevronDownSharp />
          </MenuButton>
          <MenuItems anchor="bottom end" className="z-10 mt-2 min-w-36 rounded-md bg-zinc-700 p-1 text-white shadow-lg outline-none">
            <MenuItem>
              <Link to={productsPath} className={menuItemClass}><BagIcon /> Listar</Link>
            </MenuItem>
            {admin && (
              <MenuItem>
                <Link to="/add-product" className={menuItemClass}><IoBagAdd /> Agregar</Link>
              </MenuItem>
            )}
            <MenuItem>
              <Link to="/orders" className={menuItemClass}><IoReceiptOutline /> {admin ? "Pedidos" : "Mis pedidos"}</Link>
            </MenuItem>
            <MenuItem>
              <button type="button" className={menuItemClass} onClick={async () => {
                if (await logOut()) navigate("/", { replace: true });
              }}>
                <LogoutIcon /> Salir
              </button>
            </MenuItem>
          </MenuItems>
        </Menu>
        {!admin && <CartLink />}
        <span className="flex items-center gap-2"><IoPerson aria-hidden="true" /> {user?.username}</span>
      </div>
    </nav>
  );
}
