import { Outlet, Navigate } from "react-router";

export default function AuthGuard() {
  const token = localStorage.getItem("access_token")
  if(!token) return <Navigate to={"/login"}/>
  return (
    <div>
      <Outlet />
    </div>
  );
}
