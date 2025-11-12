import React from "react";

function Teachers() {
    const teacherList = [
        { name: "Mr. Sharma", subject: "Math Specialist", img: "/teacher1.jpg" },
        { name: "Ms. Gupta", subject: "Science Expert", img: "/teacher2.jpg" }
    ];

    return (
        <section id="teachers" style={{ padding: "32px 16px" }}>
            <h2 style={{ fontSize: "1.25rem", marginBottom: "16px" }}>Our Teachers</h2>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                {teacherList.map((teacher, index) => (
                    <div key={index} style={{ border: "1px solid #ddd", padding: "16px", width: "180px", textAlign: "center", background: "#fff", borderRadius: "8px" }}>
                        <img src={teacher.img} alt={teacher.name} style={{ width: "120px", height: "120px", objectFit: "cover", borderRadius: "50%" }} />
                        <h3 style={{ fontSize: "1rem", margin: "10px 0 6px" }}>{teacher.name}</h3>
                        <p style={{ margin: 0, fontSize: "0.9rem", color: "#555" }}>{teacher.subject}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Teachers;
