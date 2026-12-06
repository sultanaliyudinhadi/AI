import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router";

export default function AiPage() {
  const [input, setInput] = useState("")
  const [jawaban, setJawaban] = useState("");
  const navigate = useNavigate()


  const handleAi = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("access_token")
      const { data } = await axios({
        method: "POST",
        url: "https://ai-server-phi.vercel.app/ai",
        headers: {
          Authorization: token
        },
        data: {
          input
        }
      })
      console.log(data)
      setJawaban(data.hasil[0]);
    } catch (err) {
      console.log(err)
    }
  }
  const handleLogout = () => {
    localStorage.removeItem("access_token")
    navigate("/login")
  }
  return (
    <div>
      <h1>WOLCOME TO AI PAGE, YOU CAN ASK AYTHING</h1>
      <form onSubmit={handleAi}>
        <input
          type="text"
          name="input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button type="submit">KIRIM</button>
      </form>

      <p>{jawaban}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}