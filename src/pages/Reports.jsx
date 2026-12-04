
import {
  BarChart3,
  TrendingUp,
  BookOpen,
  Lightbulb,
  Handshake,
  Rocket,
  Building2,
  ArrowUpRight,
  Users,
} from "lucide-react";

const researchAreas = [
  { name: "Meio ambiente", value: 35, color: "#16A085" },
  { name: "Tecnologia", value: 28, color: "#5267D9" },
  { name: "Saúde pública", value: 22, color: "#E58B4A" },
  { name: "Mobilidade", value: 15, color: "#9B6BCB" },
];

const projectStatuses = [
  { name: "Planejamento", value: 4, color: "#E5A344" },
  { name: "Em andamento", value: 8, color: "#5267D9" },
  { name: "Concluído", value: 6, color: "#16A085" },
];

const monthlyData = [
  { month: "Jul", value: 35 },
  { month: "Ago", value: 48 },
  { month: "Set", value: 42 },
  { month: "Out", value: 65 },
  { month: "Nov", value: 72 },
  { month: "Dez", value: 85 },
];

export default function Reports() {
  const totalProjects = projectStatuses.reduce(
    (total, item) => total + item.value,
    0
  );

  return (
    <div className="reports-page">
      <div className="page-heading">
        <div>
          <span className="page-eyebrow">ANÁLISE E DESEMPENHO</span>
          <h1>Relatórios</h1>
          <p>
            Acompanhe os indicadores e resultados das iniciativas do Hub Recife.
          </p>
        </div>

        <span className="report-demo-label">
          <BarChart3 size={15} />
          Dados demonstrativos
        </span>
      </div>

      <div className="reports-stats">
        <div className="report-stat-card">
          <div className="report-stat-icon purple">
            <BookOpen size={21} />
          </div>
          <span>Pesquisas cadastradas</span>
          <strong>128</strong>
          <small><TrendingUp size={14} /> Indicador demonstrativo</small>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon orange">
            <Lightbulb size={21} />
          </div>
          <span>Oportunidades</span>
          <strong>24</strong>
          <small>Oportunidades disponíveis</small>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon teal">
            <Handshake size={21} />
          </div>
          <span>Conexões realizadas</span>
          <strong>36</strong>
          <small>Conexões entre participantes</small>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon green">
            <Rocket size={21} />
          </div>
          <span>Projetos em andamento</span>
          <strong>8</strong>
          <small>Iniciativas em execução</small>
        </div>
      </div>

      <div className="reports-grid">
        <section className="report-panel">
          <div className="report-panel-heading">
            <div>
              <h2>Pesquisas por área</h2>
              <p>Distribuição das pesquisas cadastradas</p>
            </div>
            <BookOpen size={20} />
          </div>

          <div className="research-chart">
            {researchAreas.map((area) => (
              <div className="research-chart-row" key={area.name}>
                <div className="research-chart-label">
                  <span>{area.name}</span>
                  <strong>{area.value}%</strong>
                </div>
                <div className="research-chart-track">
                  <div
                    className="research-chart-fill"
                    style={{
                      width: `${area.value}%`,
                      backgroundColor: area.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="report-panel">
          <div className="report-panel-heading">
            <div>
              <h2>Projetos por situação</h2>
              <p>Distribuição dos projetos-piloto</p>
            </div>
            <Rocket size={20} />
          </div>

          <div className="project-chart">
            <div className="project-chart-total">
              <strong>{totalProjects}</strong>
              <span>Projetos</span>
            </div>

            <div className="project-chart-legend">
              {projectStatuses.map((item) => (
                <div className="project-legend-item" key={item.name}>
                  <span
                    className="project-legend-dot"
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="project-chart-bar">
            {projectStatuses.map((item) => (
              <div
                key={item.name}
                title={`${item.name}: ${item.value}`}
                style={{
                  width: `${(item.value / totalProjects) * 100}%`,
                  backgroundColor: item.color,
                }}
              />
            ))}
          </div>
        </section>

        <section className="report-panel report-monthly-panel">
          <div className="report-panel-heading">
            <div>
              <h2>Atividade mensal</h2>
              <p>Índice ilustrativo de atividades no Hub Recife</p>
            </div>
            <TrendingUp size={20} />
          </div>

          <div className="monthly-chart">
            {monthlyData.map((item) => (
              <div className="monthly-chart-column" key={item.month}>
                <strong>{item.value}</strong>
                <div className="monthly-chart-track">
                  <div
                    className="monthly-chart-fill"
                    style={{ height: `${item.value}%` }}
                  />
                </div>
                <span>{item.month}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="report-panel institution-panel">
          <div className="report-panel-heading">
            <div>
              <h2>Participação institucional</h2>
              <p>Indicadores ilustrativos de participação</p>
            </div>
            <Building2 size={20} />
          </div>

          <div className="institution-report-item">
            <div className="institution-report-icon">
              <Building2 size={19} />
            </div>
            <div>
              <strong>Instituições cadastradas</strong>
              <span>Universidades, empresas e governo</span>
            </div>
            <b>42</b>
          </div>

          <div className="institution-report-item">
            <div className="institution-report-icon">
              <Users size={19} />
            </div>
            <div>
              <strong>Participantes</strong>
              <span>Usuários vinculados à plataforma</span>
            </div>
            <b>86</b>
          </div>

          <div className="institution-report-item">
            <div className="institution-report-icon">
              <Handshake size={19} />
            </div>
            <div>
              <strong>Parcerias estabelecidas</strong>
              <span>Conexões entre instituições</span>
            </div>
            <b>18</b>
          </div>
        </section>
      </div>

      <div className="reports-footer">
        <ArrowUpRight size={16} />
        Os números apresentados são exemplos para demonstração da interface.
        Eles ainda não representam dados reais do banco de dados.
      </div>
    </div>
  );
}
