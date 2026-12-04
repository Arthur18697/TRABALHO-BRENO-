
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  Lightbulb,
  Building2,
  MapPin,
  CalendarDays,
  X,
  Eye,
} from "lucide-react";

import {
  getOpportunities,
  getInstitutions,
  getTerritories,
  createOpportunity,
} from "../services/opportunityService";

import { useAuth } from "../contexts/AuthContext";

const statusLabels = {
  open: "Aberta",
  in_progress: "Em andamento",
  closed: "Encerrada",
};

const statusColors = {
  open: {
    background: "#dcfce7",
    color: "#166534",
  },
  in_progress: {
    background: "#fef3c7",
    color: "#92400e",
  },
  closed: {
    background: "#fee2e2",
    color: "#991b1b",
  },
};

const inputStyle = {
  width: "100%",
  padding: "11px 12px",
  border: "1px solid #dbe2ea",
  borderRadius: "8px",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
  background: "#fff",
};

const labelStyle = {
  display: "block",
  fontSize: "13px",
  fontWeight: "600",
  color: "#334155",
  marginBottom: "7px",
};

function formatDate(date) {
  if (!date) return "Não definida";

  return new Date(`${date}T00:00:00`).toLocaleDateString("pt-BR");
}

export default function Opportunities() {
  const { user } = useAuth();

  const [opportunities, setOpportunities] = useState([]);
  const [institutions, setInstitutions] = useState([]);
  const [territories, setTerritories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  const [form, setForm] = useState({
    title: "",
    institution_id: "",
    category: "",
    territory_id: "",
    deadline: "",
    description: "",
  });

  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const [opportunitiesData, institutionsData, territoriesData] =
        await Promise.all([
          getOpportunities(),
          getInstitutions(),
          getTerritories(),
        ]);

      setOpportunities(opportunitiesData || []);
      setInstitutions(institutionsData || []);
      setTerritories(territoriesData || []);
    } catch (err) {
      console.error("Erro ao carregar oportunidades:", err);
      setError(err.message || "Não foi possível carregar as oportunidades.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user?.id) {
      loadData();
    }
  }, [user?.id]);

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      const institutionName = item.institutions?.name || "";
      const territoryName = item.territories?.name || "";

      const searchText = [
        item.title,
        item.description,
        item.challenge_type,
        institutionName,
        territoryName,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesStatus =
        filterStatus === "all" || item.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [opportunities, search, filterStatus]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!user?.id) {
      setError("Você precisa estar autenticado para cadastrar uma oportunidade.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const newOpportunity = {
        created_by: user.id,
        title: form.title.trim(),
        description: form.description.trim(),
        institution_id: form.institution_id || null,
        territory_id: form.territory_id || null,
        challenge_type: form.category,
        city: "Recife",
        status: "open",
        deadline: form.deadline || null,
      };

      await createOpportunity(newOpportunity);

      setForm({
        title: "",
        institution_id: "",
        category: "",
        territory_id: "",
        deadline: "",
        description: "",
      });

      setShowModal(false);

      await loadData();
    } catch (err) {
      console.error("Erro ao cadastrar oportunidade:", err);
      setError(err.message || "Não foi possível cadastrar a oportunidade.");
    } finally {
      setSaving(false);
    }
  }

  const cardStyle = {
    background: "#fff",
    border: "1px solid #e5eaf0",
    borderRadius: "12px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  };

  return (
    <div style={{ padding: "28px", color: "#172033" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          flexWrap: "wrap",
          marginBottom: "24px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "26px", fontWeight: "700", margin: 0 }}>
            Oportunidades
          </h1>
          <p style={{ color: "#64748b", marginTop: "7px", fontSize: "14px" }}>
            Desafios e demandas que precisam de soluções inovadoras.
          </p>
        </div>

        <button
          onClick={() => {
            setError("");
            setShowModal(true);
          }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#f26b5b",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "12px 17px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          <Plus size={18} />
          Nova oportunidade
        </button>
      </div>

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "22px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ position: "relative", flex: "1", minWidth: "220px" }}>
          <Search
            size={18}
            color="#94a3b8"
            style={{
              position: "absolute",
              left: "12px",
              top: "12px",
            }}
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar oportunidades..."
            style={{ ...inputStyle, paddingLeft: "40px" }}
          />
        </div>

        <select
          value={filterStatus}
          onChange={(event) => setFilterStatus(event.target.value)}
          style={{ ...inputStyle, width: "190px" }}
        >
          <option value="all">Todos os status</option>
          <option value="open">Aberta</option>
          <option value="in_progress">Em andamento</option>
          <option value="closed">Encerrada</option>
        </select>
      </div>

      {error && !showModal && (
        <div
          style={{
            background: "#fee2e2",
            color: "#991b1b",
            padding: "13px",
            borderRadius: "8px",
            marginBottom: "18px",
          }}
        >
          {error}
          <button
            onClick={loadData}
            style={{
              marginLeft: "12px",
              border: "none",
              background: "transparent",
              color: "#991b1b",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            Tentar novamente
          </button>
        </div>
      )}

      {loading ? (
        <p style={{ color: "#64748b" }}>Carregando oportunidades...</p>
      ) : filteredOpportunities.length === 0 ? (
        <div
          style={{
            background: "#fff",
            border: "1px solid #e5eaf0",
            borderRadius: "12px",
            padding: "45px 20px",
            textAlign: "center",
          }}
        >
          <Lightbulb size={36} color="#94a3b8" />
          <h3 style={{ marginBottom: "7px" }}>
            Nenhuma oportunidade encontrada
          </h3>
          <p style={{ color: "#64748b", fontSize: "14px" }}>
            Cadastre uma nova oportunidade ou altere os filtros da busca.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "18px",
          }}
        >
          {filteredOpportunities.map((item) => {
            const statusStyle = statusColors[item.status] || statusColors.open;

            return (
              <div key={item.id} style={cardStyle}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      background: statusStyle.background,
                      color: statusStyle.color,
                      borderRadius: "20px",
                      padding: "5px 10px",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    {statusLabels[item.status] || item.status}
                  </span>

                  <Lightbulb size={20} color="#f26b5b" />
                </div>

                <h3
                  style={{
                    fontSize: "17px",
                    lineHeight: "1.4",
                    margin: 0,
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#64748b",
                    fontSize: "13px",
                    lineHeight: "1.5",
                    margin: 0,
                    minHeight: "58px",
                  }}
                >
                  {item.description}
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#64748b",
                    fontSize: "13px",
                  }}
                >
                  <Building2 size={16} />
                  {item.institutions?.name || "Instituição não informada"}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#64748b",
                    fontSize: "13px",
                  }}
                >
                  <MapPin size={16} />
                  {item.territories?.name || item.city || "Recife"}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "#64748b",
                    fontSize: "13px",
                  }}
                >
                  <CalendarDays size={16} />
                  Prazo: {formatDate(item.deadline)}
                </div>

                <div
                  style={{
                    borderTop: "1px solid #e5eaf0",
                    paddingTop: "12px",
                  }}
                >
                  <button
                    onClick={() => setSelectedOpportunity(item)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "7px",
                      border: "none",
                      background: "transparent",
                      color: "#0f766e",
                      fontWeight: "600",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    <Eye size={17} />
                    Ver detalhes
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "14px",
              width: "100%",
              maxWidth: "560px",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: "25px",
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
              <h2 style={{ margin: 0, fontSize: "21px" }}>
                Nova oportunidade
              </h2>

              <button
                onClick={() => setShowModal(false)}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                }}
              >
                <X size={22} />
              </button>
            </div>

            {error && (
              <div
                style={{
                  background: "#fee2e2",
                  color: "#991b1b",
                  padding: "12px",
                  borderRadius: "8px",
                  marginBottom: "16px",
                  fontSize: "13px",
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: "15px" }}>
                <label style={labelStyle}>Título *</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Ex.: Monitoramento de áreas de risco"
                  style={inputStyle}
                  required
                />
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={labelStyle}>Instituição responsável</label>
                <select
                  name="institution_id"
                  value={form.institution_id}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  <option value="">Selecione uma instituição (opcional)</option>
                  {institutions.map((institution) => (
                    <option key={institution.id} value={institution.id}>
                      {institution.name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={labelStyle}>Categoria do desafio *</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  style={inputStyle}
                  required
                >
                  <option value="">Selecione uma categoria</option>
                  <option value="Meio ambiente">Meio ambiente</option>
                  <option value="Mobilidade">Mobilidade</option>
                  <option value="Saúde pública">Saúde pública</option>
                  <option value="Tecnologia">Tecnologia</option>
                  <option value="Educação">Educação</option>
                  <option value="Segurança">Segurança</option>
                  <option value="Infraestrutura">Infraestrutura</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={labelStyle}>Território</label>
                <select
                  name="territory_id"
                  value={form.territory_id}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  <option value="">Selecione um território (opcional)</option>
                  {territories.map((territory) => (
                    <option key={territory.id} value={territory.id}>
                      {territory.name}
                    </option>
                  ))}
                </select>
                {territories.length === 0 && (
                  <p style={{ color: "#64748b", fontSize: "12px" }}>
                    Ainda não existem territórios cadastrados.
                  </p>
                )}
              </div>

              <div style={{ marginBottom: "15px" }}>
                <label style={labelStyle}>Prazo para solução</label>
                <input
                  type="date"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Descrição do desafio *</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Descreva o problema que precisa de uma solução..."
                  rows={4}
                  style={{
                    ...inputStyle,
                    resize: "vertical",
                    fontFamily: "inherit",
                  }}
                  required
                />
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    padding: "11px 17px",
                    border: "1px solid #dbe2ea",
                    background: "#fff",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    padding: "11px 17px",
                    border: "none",
                    background: saving ? "#94a3b8" : "#f26b5b",
                    color: "#fff",
                    borderRadius: "8px",
                    fontWeight: "600",
                    cursor: saving ? "not-allowed" : "pointer",
                  }}
                >
                  {saving ? "Salvando..." : "Cadastrar oportunidade"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedOpportunity && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "14px",
              width: "100%",
              maxWidth: "520px",
              padding: "25px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              <h2 style={{ margin: 0, fontSize: "20px" }}>
                Detalhes da oportunidade
              </h2>

              <button
                onClick={() => setSelectedOpportunity(null)}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                }}
              >
                <X size={22} />
              </button>
            </div>

            <h3 style={{ fontSize: "18px" }}>
              {selectedOpportunity.title}
            </h3>

            <p style={{ color: "#64748b", lineHeight: "1.6" }}>
              {selectedOpportunity.description}
            </p>

            <p>
              <strong>Categoria:</strong>{" "}
              {selectedOpportunity.challenge_type}
            </p>

            <p>
              <strong>Instituição:</strong>{" "}
              {selectedOpportunity.institutions?.name || "Não informada"}
            </p>

            <p>
              <strong>Território:</strong>{" "}
              {selectedOpportunity.territories?.name || "Não informado"}
            </p>

            <p>
              <strong>Prazo:</strong>{" "}
              {formatDate(selectedOpportunity.deadline)}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {statusLabels[selectedOpportunity.status] ||
                selectedOpportunity.status}
            </p>

            <button
              onClick={() => setSelectedOpportunity(null)}
              style={{
                marginTop: "12px",
                padding: "11px 18px",
                border: "none",
                background: "#0f766e",
                color: "#fff",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
