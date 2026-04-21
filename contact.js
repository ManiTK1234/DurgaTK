
            import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [number, setNumber] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    try {
      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, mail, number }),
      });

      if (response.ok) {
        alert("✅ Your message has been sent and saved in MongoDB!");
        setName("");
        setMail("");
        setNumber("");
      } else {
        alert("❌ Failed to send message");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("⚠️ Unable to connect to server. Make sure backend is running.");
    }
  };

  return (
    <div>
    <div className="contact" style={{ textAlign: "center", padding: "2rem" }}>
      <h1>‧₊˚☎︎彡Contact Us🤝🔗👤</h1>
      <p>Mail: CoffeeBean@gmail.com</p>
      <p>Instagram: @BeanBliss</p>
      <p>Timings: Monday to Friday, 11am to 6pm</p>
      <p>Address: Gulmohar Street, New Delhi</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            margin: "10px",
            textAlign: "center",
            borderRadius: "1rem",
          }}
        />
        <br />

        <input
          type="email"
          placeholder="Enter Mail"
          value={mail}
          onChange={(e) => setMail(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            margin: "10px",
            textAlign: "center",
            borderRadius: "1rem",
          }}
        />
        <br />

        <input
          type="text"
          placeholder="Enter Phone Number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            margin: "10px",
            textAlign: "center",
            borderRadius: "1rem",
          }}
        />
        <br />

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "pink",
            border: "none",
            borderRadius: "1rem",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form></div> 

      
      </div>
  );
}

export default Contact;

        
