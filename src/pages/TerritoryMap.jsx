
import { useState } from "react";
import {
  MapPin,
  Search,
  Mountain,
  Droplets,
  Car,
  Building2,
  AlertTriangle,
  X,
  ArrowUpRight,
} from "lucide-react";

const territories = [
  {
    id: 1,
    name: "Centro",
    description: "Região central do Recife, com desafios relacionados à mobilidade e infraestrutura urbana.",
    challenges: 12,
    projects: 5,
    opportunities: 4,
    risk: "Moderado",
    color: "#E9A44D",
    icon: Car,
  },
  {
    id: 2,
    name: "Zona Norte",
    description: "Região com demandas de infraestrutura, drenagem e prevenção de riscos em encostas.",
    challenges: 18,
    projects: 7,
    opportunities: 6,
    risk: "Alto",
    color: "#D96C62",
    icon: Mountain,
  },
  {
    id: 3,
    name: "Zona Sul",
    description: "Região com oportunidades relacionadas ao meio ambiente, saneamento e mobilidade.",
    challenges: 9,
    projects: 4,
    opportunities: 3,
    risk: "Moderado",
    color: "#278F83",
    icon: Droplets,
  },
  {
    id: 4,
    name: "Zona Oeste",
    description: "Região com demandas de infraestrutura, mobilidade e desenvolvimento territorial.",
    challenges: 14,
    projects: 6,
    opportunities: 5,
    risk: "Alto",
    color: "#D96C62",
    icon: Building2,
  },
];

export default function TerritoryMap() {
  const [selected, setSelected] = useState(territories[0]);
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("Todos");

  const filtered = territories.filter((territory) => {
    const matchesSearch = territory.name.toLowerCase().includes(search.toLowerCase());
    const matchesRisk = riskFilter === "Todos" || territory.risk === riskFilter;
    return matchesSearch && matchesRisk;
  });

  const navy = "#142B4A";
  const muted = "#788698";
  const border = "#E7EBF0";

  const cardStyle = {
    background: "#FFFFFF",
    border: `1px solid ${border}`,
    borderRadius: "12px",
    padding: "20px",
  };

  return (
    <div style={{ background: "#F5F7FA", minHeight: "100vh" }}>
      <header style={{ background: "#FFFFFF", padding: "25px 32px", borderBottom: `1px solid ${border}` }}>
        <h1 style={{ color: navy, fontSize: "25px", margin: 0 }}>Mapa territorial</h1>
        <p style={{ color: muted, margin: "7px 0 0" }}>
          Explore os territórios do Recife e identifique desafios e oportunidades.
        </p>
      </header>

      <main style={{ padding: "28px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px", marginBottom: "24px" }}>
          {[
            { label: "Territórios monitorados", value: 4, icon: MapPin, color: "#426A9B", bg: "#EAF0FA" },
            { label: "Desafios identificados", value: 53, icon: AlertTriangle, color: "#B87932", bg: "#FFF2E5" },
            { label: "Projetos territoriais", value: 22, icon: Building2, color: "#278F83", bg: "#E5F4EF" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} style={cardStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: muted, fontSize: "13px" }}>{item.label}</span>
                  <div style={{ background: item.bg, color: item.color, padding: "10px", borderRadius: "9px" }}>
                    <Icon size={20} />
                  </div>
                </div>
                <strong style={{ display: "block", fontSize: "29px", color: navy, marginTop: "12px" }}>{item.value}</strong>
              </div>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "20px", alignItems: "start" }}>
          <section style={cardStyle}>
            <h2 style={{ color: navy, fontSize: "18px", margin: "0 0 6px" }}>Territórios do Recife</h2>
            <p style={{ color: muted, fontSize: "13px", margin: "0 0 20px" }}>
              Selecione uma região para consultar seus indicadores.
            </p>

            <div style={{
              minHeight: "390px",
              borderRadius: "12px",
              background: "linear-gradient(145deg, #E9F0F4, #F3F6F8)",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "16px",
              position: "relative",
              overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: "15px", left: "15px", color: "#8193A4", fontSize: "11px", fontWeight: 600 }}>
                REPRESENTAÇÃO ILUSTRATIVA
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(120px, 170px))", gap: "12px", width: "100%", maxWidth: "370px" }}>
                {territories.map((territory) => {
                  const active = selected.id === territory.id;
                  const Icon = territory.icon;

                  return (
                    <button
                      key={territory.id}
                      onClick={() => setSelected(territory)}
                      style={{
                        minHeight: "125px",
                        border: active ? `3px solid ${navy}` : "2px solid #FFFFFF",
                        borderRadius: "12px",
                        background: territory.color,
                        color: "#FFFFFF",
                        cursor: "pointer",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        boxShadow: active ? "0 5px 15px rgba(20,43,74,0.2)" : "0 2px 8px rgba(20,43,74,0.08)",
                        transform: active ? "scale(1.03)" : "scale(1)",
                      }}
                    >
                      <Icon size={25} />
                      <strong>{territory.name}</strong>
                      <span style={{ fontSize: "11px", opacity: 0.9 }}>
                        {territory.challenges} desafios
                      </span>
                    </button>
                  );
                })}
              </div>

              <span style={{ color: muted, fontSize: "11px", textAlign: "center" }}>
                Os blocos representam regiões de forma ilustrativa, não são limites geográficos reais.
              </span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "18px" }}>
              {[
                ["#278F83", "Risco moderado"],
                ["#D96C62", "Risco alto"],
                ["#E9A44D", "Atenção"],
              ].map(([color, label]) => (
                <span key={label} style={{ display: "flex", alignItems: "center", gap: "7px", color: muted, fontSize: "12px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: color }} />
                  {label}
                </span>
              ))}
            </div>
          </section>

          <div style={{ display: "grid", gap: "18px" }}>
            <section style={cardStyle}>
              <h2 style={{ color: navy, fontSize: "17px", margin: "0 0 15px" }}>
                Região selecionada
              </h2>

              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                <div style={{ background: "#EAF0FA", color: "#426A9B", padding: "12px", borderRadius: "9px" }}>
                  <MapPin size={22} />
                </div>
                <div>
                  <strong style={{ color: navy, fontSize: "16px" }}>{selected.name}</strong>
                  <p style={{ color: muted, fontSize: "12px", margin: "4px 0 0" }}>Recife · Pernambuco</p>
                </div>
              </div>

              <p style={{ color: muted, fontSize: "13px", lineHeight: 1.6 }}>
                {selected.description}
              </p>

              <div style={{ background: "#F8F9FB", padding: "13px", borderRadius: "9px", marginTop: "15px" }}>
                <span style={{ color: muted, fontSize: "12px" }}>Nível de atenção</span>
                <strong style={{ display: "block", color: selected.color, marginTop: "5px" }}>{selected.risk}</strong>
              </div>
            </section>

            <section style={cardStyle}>
              <h2 style={{ color: navy, fontSize: "17px", margin: "0 0 16px" }}>
                Indicadores da região
              </h2>

              {[
                ["Desafios identificados", selected.challenges],
                ["Projetos relacionados", selected.projects],
                ["Oportunidades disponíveis", selected.opportunities],
              ].map(([label, value]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${border}` }}>
                  <span style={{ color: muted, fontSize: "13px" }}>{label}</span>
                  <strong style={{ color: navy }}>{value}</strong>
                </div>
              ))}
            </section>
          </div>
        </div>

        <section style={{ ...cardStyle, marginTop: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "15px", marginBottom: "18px" }}>
            <div>
              <h2 style={{ color: navy, fontSize: "18px", margin: 0 }}>Lista de territórios</h2>
              <p style={{ color: muted, fontSize: "13px", margin: "6px 0 0" }}>
                Consulte as informações de cada região.
              </p>
            </div>

            <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)} style={{ padding: "10px", border: `1px solid ${border}`, borderRadius: "8px", color: navy }}>
              <option value="Todos">Todos os níveis</option>
              <option>Alto</option>
              <option>Moderado</option>
            </select>
          </div>

          <div style={{ position: "relative", marginBottom: "16px" }}>
            <Search size={17} color={muted} style={{ position: "absolute", left: "12px", top: "12px" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar território..."
              style={{ width: "100%", padding: "11px 12px 11px 38px", border: `1px solid ${border}`, borderRadius: "8px", boxSizing: "border-box" }}
            />
          </div>

          {filtered.map((territory) => (
            <button
              key={territory.id}
              onClick={() => setSelected(territory)}
              style={{
                width: "100%",
                padding: "14px 10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: selected.id === territory.id ? "#F5F7FA" : "#FFFFFF",
                border: "none",
                borderBottom: `1px solid ${border}`,
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <MapPin size={19} color={territory.color} />
                <div>
                  <strong style={{ color: navy, fontSize: "13px" }}>{territory.name}</strong>
                  <p style={{ color: muted, fontSize: "11px", margin: "4px 0 0" }}>
                    {territory.challenges} desafios · {territory.projects} projetos
                  </p>
                </div>
              </div>
              <ArrowUpRight size={17} color={muted} />
            </button>
          ))}

          {filtered.length === 0 && (
            <p style={{ color: muted, textAlign: "center", padding: "20px" }}>
              Nenhum território encontrado.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
