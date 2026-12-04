import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { Mail, Lock, ArrowRight } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signIn({ email, password });
      navigate("/");
    } catch (err) {
      setError(err.message || "Não foi possível entrar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.container}>
      <section style={styles.card}>
        <h1 style={styles.logo}>Hub Recife</h1>
        <p style={styles.subtitle}>
          Conectando conhecimento e inovação para transformar Recife.
        </p>

        <h2>Bem-vindo de volta!</h2>
        <p style={styles.description}>
          Entre na sua conta para continuar.
        </p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>E-mail</label>
          <div style={styles.inputContainer}>
            <Mail size={18} />
            <input
              style={styles.input}
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <label style={styles.label}>Senha</label>
          <div style={styles.inputContainer}>
            <Lock size={18} />
            <input
              style={styles.input}
              type="password"
              placeholder="Sua senha"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button style={styles.button} disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
            <ArrowRight size={18} />
          </button>
        </form>
        <p style={{ textAlign: "center", marginTop: "22px", color: "#64748B" }}>
  Ainda não possui uma conta?{" "}
  <Link
    to="/cadastro"
    style={{ color: "#E56B51", fontWeight: "600", textDecoration: "none" }}
  >
    Cadastre-se
  </Link>
</p>
      </section>
    </main>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#F3F6FA",
    padding: "24px",
  },
  card: {
    background: "#FFFFFF",
    width: "100%",
    maxWidth: "430px",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.07)",
  },
  logo: {
    color: "#142B4A",
    fontSize: "28px",
    marginBottom: "8px",
  },
  subtitle: {
    color: "#64748B",
    fontSize: "14px",
    marginBottom: "35px",
  },
  description: {
    color: "#64748B",
    marginBottom: "25px",
  },
  label: {
    display: "block",
    fontWeight: "600",
    marginBottom: "8px",
    marginTop: "18px",
    color: "#26364A",
  },
  inputContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "1px solid #D8E0EA",
    borderRadius: "8px",
    padding: "0 12px",
  },
  input: {
    width: "100%",
    padding: "13px 0",
    border: "none",
    outline: "none",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    marginTop: "25px",
    padding: "14px",
    background: "#142B4A",
    color: "#FFFFFF",
    border: "none",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
    fontWeight: "600",
  },
  error: {
    color: "#DC2626",
    fontSize: "13px",
    marginTop: "12px",
  },
};
