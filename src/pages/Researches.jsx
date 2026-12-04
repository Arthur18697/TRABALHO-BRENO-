
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  BookOpen,
  FlaskConical,
  Building2,
  Clock3,
  X,
  Eye,
  Trash2,
} from "lucide-react";
import {
  getResearches,
  getInstitutions,
  createResearch,
  deleteResearch,
} from "../services/researchService";

import { useAuth } from "../contexts/AuthContext";

const colors = {
  navy: "#142B4A",
  coral: "#E77968",
  teal: "#278F83",
  background: "#F5F7FA",
  text: "#26364A",
  muted: "#788698",
  border: "#E7EBF0",
};

const statusLabels = {
  draft: "Rascunho",
  published: "Publicada",
  archived: "Arquivada",
};

const statusColors = {
  draft: { background: "#FFF2E5", color: "#B87932" },
  published: { background: "#E5F4EF", color: "#27836D" },
  archived: { background: "#F0F0F0", color: "#687386" },
};

const emptyForm = {
  title: "",
  institution_id: "",
  area: "Meio ambiente",
  description: "",
};

export default function Researches() {
  const { user, profile } = useAuth();

  const [researches, setResearches] = useState([]);
  const [institutions, setInstitutions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  const [search, setSearch] = useState("");
  const [areaFilter, setAreaFilter] = useState("Todas");
  const [statusFilter, setStatusFilter] = useState("Todos");

  const [showModal, setShowModal] = useState(false);
  const [selectedResearch, setSelectedResearch] = useState(null);

  const [form, setForm] = useState(emptyForm);

  // Carregar pesquisas e instituições do Supabase
  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const [researchData, institutionData] = await Promise.all([
        getResearches(),
        getInstitutions(),
      ]);

      const formattedResearches = researchData.map((research) => ({
        ...research,
        researcher:
          research.author_id === user?.id
            ? profile?.full_name || "Você"
            : "Pesquisador",
        institution: research.institutions?.name || "Não informada",
        institutionName: research.institutions?.name || "Não informada",
        description: research.abstract,
        statusLabel: statusLabels[research.status] || research.status,
      }));

      setResearches(formattedResearches);
      setInstitutions(institutionData);
    } catch (err) {
      console.error("Erro ao carregar pesquisas:", err);
      setError(
        err.message ||
          "Não foi possível carregar as pesquisas. Tente novamente."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user?.id, profile?.full_name]);

  // Atualizar instituição padrão quando abrir o formulário
  function openCreateModal() {
    setForm({
      ...emptyForm,
      institution_id: profile?.institution_id || "",
    });
    setFormError("");
    setShowModal(true);
  }

  // Filtrar pesquisas
  const filteredResearches = useMemo(() => {
    return researches.filter((research) => {
      const term = search.toLowerCase();

      const matchesSearch =
        research.title?.toLowerCase().includes(term) ||
        research.institution?.toLowerCase().includes(term) ||
        research.researcher?.toLowerCase().includes(term) ||
        research.area?.toLowerCase().includes(term);

      const matchesArea =
        areaFilter === "Todas" || research.area === areaFilter;

      const matchesStatus =
        statusFilter === "Todos" || research.status === statusFilter;

      return matchesSearch && matchesArea && matchesStatus;
    });
  }, [researches, search, areaFilter, statusFilter]);

  // Cadastrar pesquisa no Supabase
  async function handleSubmit(event) {
    event.preventDefault();

    if (!user) {
      setFormError("Você precisa estar autenticado para cadastrar uma pesquisa.");
      return;
    }

    try {
      setSaving(true);
      setFormError("");

      await createResearch({
        author_id: user.id,
        title: form.title.trim(),
        abstract: form.description.trim(),
        area: form.area,
        institution_id: form.institution_id || null,
        keywords: [],
        status: "draft",
      });

      setForm(emptyForm);
      setShowModal(false);

      await loadData();
    } catch (err) {
      console.error("Erro ao cadastrar pesquisa:", err);
      setFormError(
        err.message || "Não foi possível cadastrar a pesquisa."
      );
    } finally {
      setSaving(false);
    }
  }
    // Excluir pesquisa cadastrada pelo usuário
  async function handleDelete(research) {
    if (research.author_id !== user?.id) {
      alert("Você só pode excluir pesquisas cadastradas por você.");
      return;
    }

    const confirmed = window.confirm(
      `Tem certeza que deseja excluir a pesquisa "${research.title}"?`
    );

    if (!confirmed) return;

    try {
      await deleteResearch(research.id);

      alert("Pesquisa excluída com sucesso!");

      await loadData();
    } catch (err) {
      console.error("Erro ao excluir pesquisa:", err);
      alert(err.message || "Não foi possível excluir a pesquisa.");
    }
  }


  const cardStyle = {
    background: "#FFFFFF",
    border: `1px solid ${colors.border}`,
    borderRadius: "12px",
    padding: "20px",
  };

  const inputStyle = {
    width: "100%",
    padding: "11px 13px",
    border: `1px solid ${colors.border}`,
    borderRadius: "8px",
    outline: "none",
    color: colors.text,
    background: "#FFFFFF",
    fontSize: "14px",
    boxSizing: "border-box",
  };

  const institutionCount = new Set(
    researches
      .filter((research) => research.institution_id)
      .map((research) => research.institution_id)
  ).size;

  return (
    <div style={{ background: colors.background, minHeight: "100vh" }}>
      <header
        style={{
          background: "#FFFFFF",
          padding: "25px 32px",
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div>
            <h1 style={{ color: colors.navy, fontSize: "25px", margin: 0 }}>
              Pesquisas
            </h1>
            <p style={{ color: colors.muted, margin: "7px 0 0" }}>
              Explore e gerencie o conhecimento científico conectado ao Recife.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            style={{
              background: colors.coral,
              color: "#FFFFFF",
              border: "none",
              borderRadius: "8px",
              padding: "12px 17px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            <Plus size={18} />
            Cadastrar pesquisa
          </button>
        </div>
      </header>

      <main style={{ padding: "28px 32px" }}>
        {error && (
          <div
            style={{
              background: "#FDECEC",
              color: "#A33A3A",
              padding: "14px",
              borderRadius: "8px",
              marginBottom: "20px",
            }}
          >
            {error}
            <button
              onClick={loadData}
              style={{
                marginLeft: "12px",
                border: "none",
                background: "transparent",
                color: "#A33A3A",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Tentar novamente
            </button>
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "18px",
            marginBottom: "25px",
          }}
        >
          {[
            {
              label: "Pesquisas cadastradas",
              value: researches.length,
              icon: BookOpen,
              color: "#426A9B",
              bg: "#EAF0FA",
            },
            {
              label: "Instituições envolvidas",
              value: institutionCount,
              icon: Building2,
              color: colors.teal,
              bg: "#E5F4F0",
            },
            {
              label: "Em desenvolvimento",
              value: researches.filter(
                (research) => research.status === "draft"
              ).length,
              icon: Clock3,
              color: "#B87932",
              bg: "#FFF2E5",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} style={cardStyle}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ color: colors.muted, fontSize: "13px" }}>
                    {item.label}
                  </span>
                  <div
                    style={{
                      background: item.bg,
                      color: item.color,
                      padding: "10px",
                      borderRadius: "9px",
                    }}
                  >
                    <Icon size={20} />
                  </div>
                </div>

                <strong
                  style={{
                    display: "block",
                    fontSize: "29px",
                    color: colors.navy,
                    marginTop: "12px",
                  }}
                >
                  {loading ? "..." : item.value}
                </strong>
              </div>
            );
          })}
        </div>

        <section style={cardStyle}>
          <div style={{ marginBottom: "22px" }}>
            <h2 style={{ color: colors.navy, fontSize: "18px", margin: 0 }}>
              Catálogo de pesquisas
            </h2>
            <p
              style={{
                color: colors.muted,
                fontSize: "13px",
                margin: "6px 0 0",
              }}
            >
              Consulte as pesquisas e encontre conhecimentos que podem gerar soluções.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr",
              gap: "12px",
              marginBottom: "22px",
            }}
          >
            <div style={{ position: "relative" }}>
              <Search
                size={18}
                color={colors.muted}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "12px",
                }}
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar pesquisa, pesquisador ou instituição..."
                style={{ ...inputStyle, paddingLeft: "39px" }}
              />
            </div>

            <select
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              style={inputStyle}
            >
              <option value="Todas">Todas as áreas</option>
              <option value="Meio ambiente">Meio ambiente</option>
              <option value="Saúde pública">Saúde pública</option>
              <option value="Mobilidade">Mobilidade</option>
              <option value="Tecnologia">Tecnologia</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={inputStyle}
            >
              <option value="Todos">Todos os status</option>
              <option value="draft">Rascunho</option>
              <option value="published">Publicada</option>
              <option value="archived">Arquivada</option>
            </select>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
                minWidth: "750px",
              }}
            >
              <thead>
                <tr style={{ background: "#F8F9FB" }}>
                  {[
                    "Pesquisa",
                    "Pesquisador",
                    "Instituição",
                    "Área",
                    "Status",
                    "",
                  ].map((heading) => (
                    <th
                      key={heading}
                      style={{
                        padding: "13px 12px",
                        color: colors.muted,
                        fontSize: "11px",
                        textTransform: "uppercase",
                        borderBottom: `1px solid ${colors.border}`,
                      }}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {!loading &&
                  filteredResearches.map((research) => (
                    <tr key={research.id}>
                      <td
                        style={{
                          padding: "17px 12px",
                          borderBottom: `1px solid ${colors.border}`,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "11px",
                          }}
                        >
                          <div
                            style={{
                              background: "#EAF0FA",
                              color: "#426A9B",
                              padding: "9px",
                              borderRadius: "8px",
                            }}
                          >
                            <FlaskConical size={19} />
                          </div>
                          <strong
                            style={{ color: colors.navy, fontSize: "13px" }}
                          >
                            {research.title}
                          </strong>
                        </div>
                      </td>

                      <td
                        style={{
                          padding: "17px 12px",
                          color: colors.text,
                          fontSize: "13px",
                          borderBottom: `1px solid ${colors.border}`,
                        }}
                      >
                        {research.researcher}
                      </td>

                      <td
                        style={{
                          padding: "17px 12px",
                          color: colors.text,
                          fontSize: "13px",
                          borderBottom: `1px solid ${colors.border}`,
                        }}
                      >
                        {research.institution}
                      </td>

                      <td
                        style={{
                          padding: "17px 12px",
                          color: colors.text,
                          fontSize: "13px",
                          borderBottom: `1px solid ${colors.border}`,
                        }}
                      >
                        {research.area}
                      </td>

                      <td
                        style={{
                          padding: "17px 12px",
                          borderBottom: `1px solid ${colors.border}`,
                        }}
                      >
                        <span
                          style={{
                            ...statusColors[research.status],
                            padding: "6px 10px",
                            borderRadius: "20px",
                            fontSize: "11px",
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {research.statusLabel}
                        </span>
                      </td>

                      <td
                        style={{
                          padding: "17px 12px",
                          borderBottom: `1px solid ${colors.border}`,
                        }}
                      >
                        <button
                          title="Ver detalhes"
                          onClick={() => setSelectedResearch(research)}
                          style={{
                            border: "none",
                            background: "#F0F3F7",
                            color: colors.navy,
                            padding: "8px",
                            borderRadius: "7px",
                            cursor: "pointer",
                          }}
                        >
                          <Eye size={17} />
                        </button>
                        {research.author_id === user?.id && (
  <button
    title="Excluir pesquisa"
    onClick={() => handleDelete(research)}
    style={{
      border: "none",
      background: "#FDECEC",
      color: "#C0392B",
      padding: "8px",
      borderRadius: "7px",
      cursor: "pointer",
      marginLeft: "6px",
    }}
  >
    <Trash2 size={17} />
  </button>
)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>

            {loading && (
              <p
                style={{
                  textAlign: "center",
                  color: colors.muted,
                  padding: "30px",
                }}
              >
                Carregando pesquisas...
              </p>
            )}

            {!loading && filteredResearches.length === 0 && (
              <p
                style={{
                  textAlign: "center",
                  color: colors.muted,
                  padding: "30px",
                }}
              >
                Nenhuma pesquisa encontrada com esses filtros.
              </p>
            )}
          </div>

          <p
            style={{
              color: colors.muted,
              fontSize: "12px",
              marginTop: "18px",
            }}
          >
            Exibindo {filteredResearches.length} de {researches.length} pesquisas.
          </p>
        </section>
      </main>

      {(showModal || selectedResearch) && (
        <div
          onClick={() => {
            setShowModal(false);
            setSelectedResearch(null);
            setFormError("");
          }}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 30, 50, 0.55)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#FFFFFF",
              width: "100%",
              maxWidth: "560px",
              borderRadius: "14px",
              padding: "25px",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
              }}
            >
              <h2
                style={{ color: colors.navy, margin: 0, fontSize: "20px" }}
              >
                {selectedResearch
                  ? "Detalhes da pesquisa"
                  : "Cadastrar pesquisa"}
              </h2>

              <button
                onClick={() => {
                  setShowModal(false);
                  setSelectedResearch(null);
                  setFormError("");
                }}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                }}
              >
                <X size={21} />
              </button>
            </div>

            {selectedResearch ? (
              <div style={{ display: "grid", gap: "13px", color: colors.text }}>
                <div>
                  <small style={{ color: colors.muted }}>Título</small>
                  <p style={{ margin: "4px 0" }}>
                    <strong>{selectedResearch.title}</strong>
                  </p>
                </div>

                <div>
                  <small style={{ color: colors.muted }}>Pesquisador</small>
                  <p style={{ margin: "4px 0" }}>
                    {selectedResearch.researcher}
                  </p>
                </div>

                <div>
                  <small style={{ color: colors.muted }}>Instituição</small>
                  <p style={{ margin: "4px 0" }}>
                    {selectedResearch.institution}
                  </p>
                </div>

                <div>
                  <small style={{ color: colors.muted }}>Área</small>
                  <p style={{ margin: "4px 0" }}>
                    {selectedResearch.area}
                  </p>
                </div>

                <div>
                  <small style={{ color: colors.muted }}>Descrição</small>
                  <p style={{ margin: "4px 0" }}>
                    {selectedResearch.description}
                  </p>
                </div>

                <div>
                  <small style={{ color: colors.muted }}>Situação</small>
                  <p style={{ margin: "4px 0" }}>
                    {selectedResearch.statusLabel}
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "grid", gap: "14px" }}
              >
                <label style={{ color: colors.text, fontSize: "13px" }}>
                  Título da pesquisa *
                  <input
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    placeholder="Ex.: Tecnologia para mobilidade urbana"
                    style={{ ...inputStyle, marginTop: "6px" }}
                  />
                </label>

                <label style={{ color: colors.text, fontSize: "13px" }}>
                  Instituição
                  <select
                    value={form.institution_id}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        institution_id: e.target.value,
                      })
                    }
                    style={{ ...inputStyle, marginTop: "6px" }}
                  >
                    <option value="">Nenhuma instituição selecionada</option>
                    {institutions.map((institution) => (
                      <option key={institution.id} value={institution.id}>
                        {institution.name}
                      </option>
                    ))}
                  </select>
                </label>

                {institutions.length === 0 && (
                  <p style={{ color: colors.muted, fontSize: "12px", margin: 0 }}>
                    Nenhuma instituição encontrada. Você pode cadastrar a pesquisa
                    sem vincular uma instituição.
                  </p>
                )}

                <label style={{ color: colors.text, fontSize: "13px" }}>
                  Área do conhecimento *
                  <select
                    required
                    value={form.area}
                    onChange={(e) =>
                      setForm({ ...form, area: e.target.value })
                    }
                    style={{ ...inputStyle, marginTop: "6px" }}
                  >
                    <option>Meio ambiente</option>
                    <option>Saúde pública</option>
                    <option>Mobilidade</option>
                    <option>Tecnologia</option>
                  </select>
                </label>

                <label style={{ color: colors.text, fontSize: "13px" }}>
                  Descrição da pesquisa *
                  <textarea
                    required
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Descreva os objetivos e a aplicação da pesquisa..."
                    rows={4}
                    style={{
                      ...inputStyle,
                      marginTop: "6px",
                      resize: "vertical",
                    }}
                  />
                </label>

                {formError && (
                  <p
                    style={{
                      background: "#FDECEC",
                      color: "#A33A3A",
                      padding: "11px",
                      borderRadius: "7px",
                      fontSize: "13px",
                      margin: 0,
                    }}
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    background: colors.coral,
                    color: "#FFFFFF",
                    border: "none",
                    padding: "13px",
                    borderRadius: "8px",
                    fontWeight: 600,
                    cursor: saving ? "not-allowed" : "pointer",
                    opacity: saving ? 0.7 : 1,
                    marginTop: "5px",
                  }}
                >
                  {saving ? "Salvando..." : "Salvar pesquisa"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
