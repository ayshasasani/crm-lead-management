import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/dashboard">Overview</NavLink>
      <NavLink to="/leads">Leads</NavLink>
    </aside>
  );
}

export default Sidebar;
