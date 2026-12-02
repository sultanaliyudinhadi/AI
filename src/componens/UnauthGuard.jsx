import { Outlet, Navigate } from "react-router";

export default function UnauthGuard() {
  const token = localStorage.getItem("access_token")
  if (token) return <Navigate to={"/ai"}/>

  return (
    <div>
      <Outlet />
    </div>
  );
}
