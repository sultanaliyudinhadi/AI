import { useState } from "react"
import { Link, useNavigate } from "react-router";
import "../cssPages/cssLogin.css"
import { MyAppNav } from "../navPage/MyAppNav";

export default function loginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [error, setError] = useState(null)

  const handleLogin = async (e) => {
    try {
      e.preventDefault()

      const resp = await fetch("https://ai-server-phi.vercel.app/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await resp.json()
      if (!resp.ok) {
        setError(data.message)
        return
      }

      localStorage.setItem("access_token", data.token);
      navigate("/ai")
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className="login">

      <MyAppNav />

      <div className="text">
        <h1>Welcome Back!</h1>
        <p>Login to continue using our AI assistant and explore more features</p>
      </div>

      <div className="login-form">
        <div className="textai">
          <span className="ai">✦ </span>
          <span>AI Assistant</span>
        </div>

        <h1>Login</h1>
        <p>Enter your account details</p>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <br />
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <br />

          <button type="submit">Login</button>

        </form>
        
        <div className="divider">
          <span>or</span>
        </div>

        <p>Don't have an account? <Link to="/register">Register here</Link> </p>
      </div>
    </div>
  )
}