
import { useEffect, useState } from "react";
import { User, Building2, Lock, Info, Save } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabaseClient";

export default function Settings() {
  const { user, profile } = useAuth();

  const [fullName, setFullName] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordMessageType, setPasswordMessageType] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);

  useEffect(() => {
    setFullName(profile?.full_name || "");
  }, [profile]);

  // Atualizar nome do perfil
  async function handleSave() {
    if (!user?.id) {
      setMessage("Usuário não autenticado.");
      setMessageType("error");
      return;
    }

    if (!fullName.trim()) {
      setMessage("Informe seu nome completo.");
      setMessageType("error");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      const { error } = await supabase
        .from("profiles")
        .update({ full_name: fullName.trim() })
        .eq("id", user.id);

      if (error) throw error;

      setMessage("Nome atualizado com sucesso!");
      setMessageType("success");
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
      setMessage("Não foi possível atualizar o perfil: " + error.message);
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  }

  // Alterar senha
  async function handleChangePassword() {
    setPasswordMessage("");

    if (!newPassword || !confirmPassword) {
      setPasswordMessage("Preencha os dois campos de senha.");
      setPasswordMessageType("error");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordMessage("A senha deve ter pelo menos 6 caracteres.");
      setPasswordMessageType("error");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage("As senhas não são iguais.");
      setPasswordMessageType("error");
      return;
    }

    try {
      setChangingPassword(true);

      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      setPasswordMessage("Senha alterada com sucesso!");
      setPasswordMessageType("success");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Erro ao alterar senha:", error);
      setPasswordMessage(
        "Não foi possível alterar a senha: " + error.message
      );
      setPasswordMessageType("error");
    } finally {
      setChangingPassword(false);
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Configurações</h1>
          <p>Gerencie suas informações e preferências da plataforma.</p>
        </div>
      </div>

      <div className="settings-grid">

        {/* MEU PERFIL */}
        <section className="settings-card">
          <div className="settings-card-header">
            <User size={22} />
            <div>
              <h2>Meu perfil</h2>
              <p>Informações da sua conta.</p>
            </div>
          </div>

          <div className="settings-form">
            <label>Nome completo</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Seu nome"
            />

            <label>E-mail</label>
            <input
              type="email"
              value={user?.email || ""}
              disabled
            />

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
            >
              <Save size={16} />
              {saving ? "Salvando..." : "Salvar alterações"}
            </button>

            {message && (
              <small
                style={{
                  display: "block",
                  marginTop: "10px",
                  color: messageType === "success" ? "green" : "red",
                }}
              >
                {message}
              </small>
            )}
          </div>
        </section>

        {/* INSTITUIÇÃO */}
        <section className="settings-card">
          <div className="settings-card-header">
            <Building2 size={22} />
            <div>
              <h2>Instituição</h2>
              <p>Vínculo institucional da sua conta.</p>
            </div>
          </div>

          <p>
            {profile?.institution_id
              ? "Você possui uma instituição vinculada."
              : "Nenhuma instituição vinculada à sua conta."}
          </p>
        </section>

        {/* SEGURANÇA */}
        <section className="settings-card">
          <div className="settings-card-header">
            <Lock size={22} />
            <div>
              <h2>Segurança</h2>
              <p>Proteção e acesso à sua conta.</p>
            </div>
          </div>

          <div className="settings-form">
            <label>Nova senha</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Digite sua nova senha"
            />

            <label>Confirmar nova senha</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Digite novamente sua senha"
            />

            <button
              type="button"
              onClick={handleChangePassword}
              disabled={changingPassword}
            >
              <Lock size={16} />
              {changingPassword ? "Alterando..." : "Alterar senha"}
            </button>

            {passwordMessage && (
              <small
                style={{
                  display: "block",
                  marginTop: "10px",
                  color:
                    passwordMessageType === "success" ? "green" : "red",
                }}
              >
                {passwordMessage}
              </small>
            )}
          </div>
        </section>

        {/* SOBRE A PLATAFORMA */}
        <section className="settings-card">
          <div className="settings-card-header">
            <Info size={22} />
            <div>
              <h2>Sobre a plataforma</h2>
              <p>Hub Recife</p>
            </div>
          </div>

          <p>
            Plataforma de conexão entre universidades, pesquisadores,
            empresas e governo para transformar conhecimento em
            soluções para os desafios urbanos do Recife.
          </p>

          <p>Versão MVP 1.0</p>
        </section>

      </div>
    </div>
  );
}
