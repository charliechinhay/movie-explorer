import NavBar from "./NavBar.jsx";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <NavBar />
      <main className="page-main">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
