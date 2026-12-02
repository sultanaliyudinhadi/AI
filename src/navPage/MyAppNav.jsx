import { NavLink } from "react-router";

export function MyAppNav() {
  return (
    <div className="myapp">
      <nav>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "red" : "black",
          })}
        >
          HOME
        </NavLink>
      </nav>
    </div>
  );
}
