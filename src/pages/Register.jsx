
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { User, Mail, Lock, ArrowRight } from "lucide-react";

export default function Register() {
  const { signUp } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (password.length < 6) {
      setError("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não são iguais.");
      return;
    }

    setLoading(true);

    try {
      await signUp({ email, password, fullName });

      setSuccess(
        "Cadastro realizado! Verifique seu e-mail e confirme sua conta antes de entrar."
      );

      setFullName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.message || "Não foi possível realizar o cadastro.");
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

        <h2>Criar uma conta</h2>

        <p style={styles.description}>
          Cadastre-se para fazer parte da nossa plataforma.
        </p>

        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Nome completo</label>

          <div style={styles.inputContainer}>
            <User size={18} />
            <input
              style={styles.input}
              type="text"
              placeholder="Seu nome completo"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              required
            />
          </div>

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
              placeholder="Mínimo de 6 caracteres"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
            />
          </div>

          <label style={styles.label}>Confirmar senha</label>

          <div style={styles.inputContainer}>
            <Lock size={18} />
            <input
              style={styles.input}
              type="password"
              placeholder="Digite a senha novamente"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              required
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          {success && <p style={styles.success}>{success}</p>}

          <button style={styles.button} disabled={loading}>
            {loading ? "Cadastrando..." : "Criar conta"}
            <ArrowRight size={18} />
          </button>
        </form>

        <p style={styles.footer}>
          Já possui uma conta?{" "}
          <Link to="/login" style={styles.link}>
            Fazer login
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
    maxWidth: "450px",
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
    marginBottom: "30px",
  },
  description: {
    color: "#64748B",
    marginBottom: "20px",
  },
  label: {
    display: "block",
    fontWeight: "600",
    marginBottom: "8px",
    marginTop: "16px",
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
    marginTop: "24px",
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
  success: {
    color: "#0F766E",
    fontSize: "13px",
    marginTop: "12px",
    lineHeight: "1.5",
  },
  footer: {
    textAlign: "center",
    marginTop: "25px",
    color: "#64748B",
    fontSize: "14px",
  },
  link: {
    color: "#E56B51",
    fontWeight: "600",
    textDecoration: "none",
  },
};
