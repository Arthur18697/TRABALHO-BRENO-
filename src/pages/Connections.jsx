
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Handshake,
  Building2,
  UserRound,
  Clock3,
  CheckCircle2,
  XCircle,
  X,
  Send,
} from "lucide-react";

const initialConnections = [
  {
    id: 1,
    name: "Universidade Federal de Pernambuco",
    contact: "Ana Oliveira",
    type: "Universidade",
    area: "Meio ambiente",
    status: "Pendente",
    description: "Interesse em colaborar com pesquisas de monitoramento ambiental.",
  },
  {
    id: 2,
    name: "Prefeitura do Recife",
    contact: "Carlos Santos",
    type: "Governo",
    area: "Gestão urbana",
    status: "Aceita",
    description: "Parceria para desenvolvimento de soluções para desafios urbanos.",
  },
  {
    id: 3,
    name: "CESAR School",
    contact: "Mariana Lima",
    type: "Instituição de pesquisa",
    area: "Tecnologia",
    status: "Pendente",
    description: "Cooperação para desenvolvimento de projetos tecnológicos.",
  },
  {
    id: 4,
    name: "Empresa de Tecnologia Recife",
    contact: "Pedro Almeida",
    type: "Empresa",
    area: "Inovação",
    status: "Recusada",
    description: "Proposta de colaboração em soluções digitais.",
  },
];

const navy = "#142B4A";
const coral = "#E77968";
const teal = "#278F83";
const muted = "#788698";
const border = "#E7EBF0";

const statusColors = {
  Pendente: { background: "#FFF2E5", color: "#B87932" },
  Aceita: { background: "#E5F4EF", color: "#27836D" },
  Recusada: { background: "#FCEBE8", color: "#C45D52" },
};

export default function Connections() {
  const [connections, setConnections] = useState(initialConnections);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todas");
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);

  const [form, setForm] = useState({
    name: "",
    contact: "",
    type: "Universidade",
    area: "",
    description: "",
  });

  const inputStyle = {
    width: "100%",
    padding: "11px 13px",
    border: `1px solid ${border}`,
    borderRadius: "8px",
    boxSizing: "border-box",
    color: navy,
    fontSize: "14px",
    background: "#FFFFFF",
  };

  const filtered = useMemo(() => {
    return connections.filter((item) => {
      const term = search.toLowerCase();

      return (
        (item.name.toLowerCase().includes(term) ||
          item.contact.toLowerCase().includes(term) ||
          item.area.toLowerCase().includes(term)) &&
        (filter === "Todas" || item.status === filter)
      );
    });
  }, [connections, search, filter]);

  function handleSubmit(event) {
    event.preventDefault();

    const newConnection = {
      id: Date.now(),
      ...form,
      status: "Pendente",
    };

    setConnections((current) => [newConnection, ...current]);

    setForm({
      name: "",
      contact: "",
      type: "Universidade",
      area: "",
      description: "",
    });

    setShowModal(false);
  }

  function updateStatus(id, status) {
    setConnections((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );

    setSelected(null);
  }

  function closeModal() {
    setShowModal(false);
    setSelected(null);
  }

  const stats = [
    {
      label: "Total de conexões",
      value: connections.length,
      icon: Handshake,
      color: "#426A9B",
      bg: "#EAF0FA",
    },
    {
      label: "Pendentes",
      value: connections.filter((c) => c.status === "Pendente").length,
      icon: Clock3,
      color: "#B87932",
      bg: "#FFF2E5",
    },
    {
      label: "Parcerias aceitas",
      value: connections.filter((c) => c.status === "Aceita").length,
      icon: CheckCircle2,
      color: teal,
      bg: "#E5F4EF",
    },
  ];

  return (
    <div style={{ background: "#F5F7FA", minHeight: "100vh" }}>
      <header style={{ background: "#FFFFFF", padding: "25px 32px", borderBottom: `1px solid ${border}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
          <div>
            <h1 style={{ color: navy, fontSize: "25px", margin: 0 }}>Conexões</h1>
            <p style={{ color: muted, margin: "7px 0 0" }}>
              Gerencie parcerias entre pesquisadores, instituições e organizações.
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            style={{
              background: coral,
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
            <Plus size={18} /> Nova conexão
          </button>
        </div>
      </header>

      <main style={{ padding: "28px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px", marginBottom: "25px" }}>
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} style={{ background: "#FFFFFF", border: `1px solid ${border}`, borderRadius: "12px", padding: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: muted, fontSize: "13px" }}>{item.label}</span>
                  <div style={{ background: item.bg, color: item.color, padding: "10px", borderRadius: "9px" }}>
                    <Icon size={20} />
                  </div>
                </div>
                <strong style={{ display: "block", fontSize: "29px", color: navy, marginTop: "12px" }}>
                  {item.value}
                </strong>
              </div>
            );
          })}
        </div>

        <section style={{ background: "#FFFFFF", border: `1px solid ${border}`, borderRadius: "12px", padding: "22px" }}>
          <h2 style={{ color: navy, fontSize: "18px", margin: "0 0 6px" }}>Rede de conexões</h2>
          <p style={{ color: muted, fontSize: "13px", margin: "0 0 22px" }}>
            Acompanhe solicitações e parcerias da plataforma.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "12px", marginBottom: "22px" }}>
            <div style={{ position: "relative" }}>
              <Search size={18} color={muted} style={{ position: "absolute", left: "12px", top: "12px" }} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar instituição, contato ou área..."
                style={{ ...inputStyle, paddingLeft: "39px" }}
              />
            </div>

            <select value={filter} onChange={(e) => setFilter(e.target.value)} style={inputStyle}>
              <option value="Todas">Todos os status</option>
              <option>Pendente</option>
              <option>Aceita</option>
              <option>Recusada</option>
            </select>
          </div>

          <div style={{ display: "grid", gap: "13px" }}>
            {filtered.map((item) => (
              <article
                key={item.id}
                style={{
                  border: `1px solid ${border}`,
                  borderRadius: "11px",
                  padding: "18px",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <div style={{ background: "#EAF0FA", color: "#426A9B", padding: "13px", borderRadius: "10px" }}>
                  <Building2 size={23} />
                </div>

                <div style={{ flex: 1 }}>
                  <strong style={{ color: navy, fontSize: "14px" }}>{item.name}</strong>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "13px", marginTop: "7px" }}>
                    <span style={{ color: muted, fontSize: "12px" }}>
                      <UserRound size={13} style={{ verticalAlign: "middle" }} /> {item.contact}
                    </span>
                    <span style={{ color: muted, fontSize: "12px" }}>{item.type}</span>
                    <span style={{ color: muted, fontSize: "12px" }}>{item.area}</span>
                  </div>
                </div>

                <span style={{
                  ...statusColors[item.status],
                  padding: "6px 10px",
                  borderRadius: "20px",
                  fontSize: "11px",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}>
                  {item.status}
                </span>

                <button
                  onClick={() => setSelected(item)}
                  style={{
                    border: "1px solid #DCE3EB",
                    background: "#FFFFFF",
                    color: navy,
                    borderRadius: "7px",
                    padding: "9px 12px",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontWeight: 600,
                  }}
                >
                  Detalhes
                </button>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p style={{ color: muted, textAlign: "center", padding: "30px" }}>
              Nenhuma conexão encontrada.
            </p>
          )}

          <p style={{ color: muted, fontSize: "12px", marginTop: "20px" }}>
            Exibindo {filtered.length} de {connections.length} conexões.
          </p>
        </section>
      </main>

      {(showModal || selected) && (
        <div
          onClick={closeModal}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15,30,50,0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#FFFFFF",
              width: "100%",
              maxWidth: "550px",
              borderRadius: "14px",
              padding: "25px",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ color: navy, margin: 0, fontSize: "20px" }}>
                {selected ? "Detalhes da conexão" : "Nova conexão"}
              </h2>

              <button onClick={closeModal} style={{ border: "none", background: "transparent", cursor: "pointer" }}>
                <X size={21} />
              </button>
            </div>

            {selected ? (
              <div style={{ display: "grid", gap: "13px", color: navy }}>
                <div><small style={{ color: muted }}>Instituição</small><p>{selected.name}</p></div>
                <div><small style={{ color: muted }}>Contato</small><p>{selected.contact}</p></div>
                <div><small style={{ color: muted }}>Tipo</small><p>{selected.type}</p></div>
                <div><small style={{ color: muted }}>Área de interesse</small><p>{selected.area}</p></div>
                <div><small style={{ color: muted }}>Descrição</small><p>{selected.description}</p></div>
                <div><small style={{ color: muted }}>Situação</small><p>{selected.status}</p></div>

                {selected.status === "Pendente" && (
                  <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                    <button
                      onClick={() => updateStatus(selected.id, "Aceita")}
                      style={{ flex: 1, background: teal, color: "#FFFFFF", border: "none", padding: "12px", borderRadius: "8px", cursor: "pointer", fontWeight: 600 }}
                    >
                      <CheckCircle2 size={16} style={{ verticalAlign: "middle" }} /> Aceitar
                    </button>

                    <button
                      onClick={() => updateStatus(selected.id, "Recusada")}
                      style={{ flex: 1, background: "#FCEBE8", color: "#C45D52", border: "none", padding: "12px", borderRadius: "8px", cursor: "pointer", fontWeight: 600 }}
                    >
                      <XCircle size={16} style={{ verticalAlign: "middle" }} /> Recusar
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "grid", gap: "14px" }}>
                <label style={{ color: navy, fontSize: "13px" }}>
                  Nome da instituição *
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nome da organização" style={{ ...inputStyle, marginTop: "6px" }} />
                </label>

                <label style={{ color: navy, fontSize: "13px" }}>
                  Pessoa de contato *
                  <input required value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder="Nome do responsável" style={{ ...inputStyle, marginTop: "6px" }} />
                </label>

                <label style={{ color: navy, fontSize: "13px" }}>
                  Tipo de instituição
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} style={{ ...inputStyle, marginTop: "6px" }}>
                    <option>Universidade</option>
                    <option>Empresa</option>
                    <option>Governo</option>
                    <option>Instituição de pesquisa</option>
                  </select>
                </label>

                <label style={{ color: navy, fontSize: "13px" }}>
                  Área de interesse *
                  <input required value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} placeholder="Ex.: Tecnologia, saúde, mobilidade" style={{ ...inputStyle, marginTop: "6px" }} />
                </label>

                <label style={{ color: navy, fontSize: "13px" }}>
                  Descrição da parceria
                  <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Descreva o objetivo da conexão..." style={{ ...inputStyle, marginTop: "6px", resize: "vertical" }} />
                </label>

                <button type="submit" style={{ background: coral, color: "#FFFFFF", border: "none", padding: "13px", borderRadius: "8px", fontWeight: 600, cursor: "pointer" }}>
                  <Send size={16} style={{ verticalAlign: "middle" }} /> Enviar solicitação
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
