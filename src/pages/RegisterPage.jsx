import { useState } from "react";
import { Link, useNavigate } from "react-router";
import "../cssPages/cssRegister.css"
import { MyAppNav } from "../navPage/MyAppNav";


export default function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    try {
      e.preventDefault();
      const resp = await fetch("https://ai-server-phi.vercel.app/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await resp.json()
      if (!resp.ok) {
        setError(data.message)
        return
      }
      navigate("/login")
    } catch (err) {
      console.log(err)
    }
  }


  return (
    <div className="register">

      <MyAppNav />

      <div className="text">
        <h2>Join Us!</h2>
        <p>Create your account and start using AI Assistant today</p>
      </div>

      <div className="form">
        <h1>Register</h1>
        <p>Fill in the information below</p>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <form onSubmit={handleRegister}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <br />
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
          <button type="submit">Register</button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <p>Already have an account?<Link to="/login"> Login here</Link></p>
      </div>
    </div>
  )
}