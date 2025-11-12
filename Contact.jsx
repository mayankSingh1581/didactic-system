import React from "react";

function Contact() {
  return (
    <section id="contact" style={{ padding: "40px" }}>
      <h2>Contact Us</h2>
      <form style={{ display: "flex", flexDirection: "column", maxWidth: "420px", gap: "10px" }}>
        <input type="text" placeholder="Your Name" required style={{ padding: "10px", fontSize: "0.95rem", borderRadius: "6px", border: "1px solid #ccc" }} />
        <input type="email" placeholder="Your Email" required style={{ padding: "10px", fontSize: "0.95rem", borderRadius: "6px", border: "1px solid #ccc" }} />
        <textarea placeholder="Your Message" rows="5" required style={{ padding: "10px", fontSize: "0.95rem", borderRadius: "6px", border: "1px solid #ccc" }}></textarea>
        <button type="submit" style={{ alignSelf: "flex-start", padding: "10px 16px", fontSize: "0.95rem" }}>Send</button>
      </form>
    </section>
  );
}

export default Contact;
