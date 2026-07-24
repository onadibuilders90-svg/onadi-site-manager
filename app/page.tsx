import Image from "next/image";

export default function Home() {
  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#ffffff",
        color: "#222",
      }}
    >
      {/* NAVBAR */}
      <header
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          background: "#082359",
          padding: "18px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 1000,
          boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
        }}
      >
        <div>
          <h2
            style={{
              color: "#FFD700",
              margin: 0,
              fontSize: "30px",
            }}
          >
            ONADI
          </h2>

          <p
            style={{
              color: "#fff",
              margin: 0,
              fontSize: "12px",
              letterSpacing: "2px",
            }}
          >
            HOME DEVELOPERS
          </p>
        </div>

        <nav
          style={{
            display: "flex",
            gap: "25px",
            alignItems: "center",
          }}
        >
          <a href="#home" style={{ color: "#fff", textDecoration: "none" }}>
            Home
          </a>

          <a href="#about" style={{ color: "#fff", textDecoration: "none" }}>
            About
          </a>

          <a href="#services" style={{ color: "#fff", textDecoration: "none" }}>
            Services
          </a>

          <a href="#projects" style={{ color: "#fff", textDecoration: "none" }}>
            Projects
          </a>

          <a href="#contact" style={{ color: "#fff", textDecoration: "none" }}>
            Contact
          </a>

          <a
            href="https://wa.me/94740474955"
            style={{
              background: "#FFD700",
              color: "#082359",
              padding: "12px 24px",
              borderRadius: "30px",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Get Free Quote
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        style={{
          height: "100vh",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "#fff",
          padding: "20px",
        }}
      >
        <div
          style={{
            background: "rgba(0,0,0,0.6)",
            padding: "50px",
            borderRadius: "20px",
            maxWidth: "800px",
          }}
        >
          <h1
            style={{
              fontSize: "60px",
              marginBottom: "20px",
            }}
          >
            Building Your Dream Home
          </h1>

          <p
            style={{
              fontSize: "22px",
              lineHeight: 1.8,
            }}
          >
            Premium House Construction, 3D Designs,
            Renovations and Engineering Solutions in Sri Lanka.
          </p>

          <br />

          <a
            href="https://wa.me/94740474955"
            style={{
              background: "#FFD700",
              color: "#082359",
              padding: "16px 35px",
              borderRadius: "35px",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            Contact Us Today
          </a>
        </div>
      </section>
      {/* ABOUT SECTION */}
      <section
        id="about"
        style={{
          padding: "100px 20px",
          background: "#f5f7fa",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            color: "#082359",
            marginBottom: "20px",
          }}
        >
          About ONADI Home Developers
        </h2>

        <p
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            fontSize: "20px",
            lineHeight: "1.8",
            color: "#555",
          }}
        >
          ONADI Home Developers is a trusted construction company in Sri Lanka,
          specializing in complete house construction, shuttering, slab works,
          steel fixing, renovations, architectural planning and engineering
          solutions. Our experienced team is committed to delivering high-quality
          workmanship, durable structures and customer satisfaction.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            flexWrap: "wrap",
            marginTop: "60px",
          }}
        >
          <div
            style={{
              width: "280px",
              background: "#fff",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ color: "#082359" }}>10+</h3>
            <p>Years of Experience</p>
          </div>

          <div
            style={{
              width: "280px",
              background: "#fff",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ color: "#082359" }}>100+</h3>
            <p>Completed Projects</p>
          </div>

          <div
            style={{
              width: "280px",
              background: "#fff",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ color: "#082359" }}>100%</h3>
            <p>Customer Satisfaction</p>
          </div>
        </div>
      </section>
      {/* SERVICES SECTION */}
      <section
        id="services"
        style={{
          padding: "100px 20px",
          background: "#ffffff",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            color: "#082359",
            marginBottom: "20px",
          }}
        >
          Our Services
        </h2>

        <p
          style={{
            color: "#666",
            fontSize: "18px",
            marginBottom: "50px",
          }}
        >
          We provide complete construction solutions from foundation to finish.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "25px",
          }}
        >
          {[
            "🏠 Complete House Construction",
            "🏗️ Shuttering Works",
            "🧱 Slab Construction",
            "🔩 Steel Fixing",
            "📐 2D & 3D House Designs",
            "🏡 Home Renovations",
          ].map((service) => (
            <div
              key={service}
              style={{
                width: "300px",
                background: "#f5f7fa",
                padding: "30px",
                borderRadius: "15px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              }}
            >
              <h3
                style={{
                  color: "#082359",
                  fontSize: "22px",
                }}
              >
                {service}
              </h3>
            </div>
          ))}
        </div>
      </section>
      {/* SERVICES SECTION */}
      <section
        id="services"
        style={{
          padding: "100px 20px",
          background: "#ffffff",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            color: "#082359",
            marginBottom: "20px",
          }}
        >
          Our Services
        </h2>

        <p
          style={{
            color: "#666",
            fontSize: "18px",
            marginBottom: "50px",
          }}
        >
          We provide complete construction solutions from foundation to finish.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "25px",
          }}
        >
          {[
            "🏠 Complete House Construction",
            "🏗️ Shuttering Works",
            "🧱 Slab Construction",
            "🔩 Steel Fixing",
            "📐 2D & 3D House Designs",
            "🏡 Home Renovations",
          ].map((service) => (
            <div
              key={service}
              style={{
                width: "300px",
                background: "#f5f7fa",
                padding: "30px",
                borderRadius: "15px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              }}
            >
              <h3
                style={{
                  color: "#082359",
                  fontSize: "22px",
                }}
              >
                {service}
              </h3>
            </div>
          ))}
        </div>
      </section>
      {/* CONTACT SECTION */}
      <section
        id="contact"
        style={{
          padding: "100px 20px",
          background: "#082359",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            marginBottom: "20px",
          }}
        >
          Contact Us
        </h2>

        <p style={{ fontSize: "20px", marginBottom: "15px" }}>
          📞 +9474 047 4955
        </p>

        <p style={{ fontSize: "20px", marginBottom: "30px" }}>
          📍 Sri Lanka
        </p>

        <a
          href="https://wa.me/94740474955"
          style={{
            background: "#FFD700",
            color: "#082359",
            padding: "15px 35px",
            borderRadius: "30px",
            textDecoration: "none",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          WhatsApp Now
        </a>
      </section>
      </main>
  );
}