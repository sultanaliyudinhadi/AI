import { NavLink } from "react-router";
import "../cssPages/ccsMyHome.css"

export function MyNavHome() {
  return (
  <div className="MyAppHome">
    <nav>
      <NavLink
        to="/register"
        style={({ isActive }) => ({
          color: isActive ? "red" : "black",
        })}
      >
        REGISTER/
      </NavLink>

      <NavLink
        to="/login"
        style={({ isActive }) => ({
          color: isActive ? "red" : "black",
        })}
      >
        LOGIN/
      </NavLink>
    </nav>
  </div>
  )
}