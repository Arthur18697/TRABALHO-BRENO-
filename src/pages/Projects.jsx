
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Plus,
  Rocket,
  CheckCircle2,
  Clock,
  CalendarDays,
  MapPin,
  Building2,
  X,
  ArrowUpRight,
  Target,
} from "lucide-react";

import {
  getProjects,
  getInstitutions,
  getTerritories,
  createProject,
} from "../services/projectService";

import { useAuth } from "../contexts/AuthContext";

const emptyForm = {
  title: "",
  institution_id: "",
  territory_id: "",
  start_date: "",
  end_date: "",
  description: "",
};

const statusLabels = {
  draft: "Planejamento",
  proposed: "Proposto",
  approved: "Aprovado",
  in_progress: "Em andamento",
  completed: "Concluído",
  cancelled: "Cancelado",
};

const statusClass = (status) => {
  if (status === "completed") return "project-status completed";
  if (status === "in_progress" || status === "approved")
    return "project-status progress";
  return "project-status planning";
};

function formatDate(date) {
  if (!date) return "Não definida";

  return new Date(`${date}T00:00:00`).toLocaleDateString("pt-BR");
}

export default function Projects() {
  const { user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [institutions, setInstitutions] = useState([]);
  const [territories, setTerritories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  async function loadData() {
    try {
      setLoading(true);
      setError("");

      const [projectsData, institutionsData, territoriesData] =
        await Promise.all([
          getProjects(),
          getInstitutions(),
          getTerritories(),
        ]);

      setProjects(projectsData || []);
      setInstitutions(institutionsData || []);
      setTerritories(territoriesData || []);
    } catch (err) {
      console.error("Erro ao carregar projetos:", err);
      setError(err.message || "Não foi possível carregar os projetos.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user?.id) {
      loadData();
    }
  }, [user?.id]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const institutionName = project.institutions?.name || "";
      const territoryName = project.territories?.name || "";

      const searchText = [
        project.title,
        project.description,
        institutionName,
        territoryName,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "Todos" || project.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [projects, search, statusFilter]);

  const inProgress = projects.filter(
    (project) => project.status === "in_progress"
  ).length;

  const completed = projects.filter(
    (project) => project.status === "completed"
  ).length;

  async function handleCreateProject(event) {
    event.preventDefault();

    if (!user?.id) {
      setError("Você precisa estar autenticado para cadastrar um projeto.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const newProject = {
        created_by: user.id,
        title: form.title.trim(),
        description: form.description.trim(),
        institution_id: form.institution_id || null,
        territory_id: form.territory_id || null,
        start_date: form.start_date || null,
        end_date: form.end_date || null,
        status: "draft",
      };

      await createProject(newProject);

      setForm(emptyForm);
      setShowForm(false);

      await loadData();
    } catch (err) {
      console.error("Erro ao cadastrar projeto:", err);
      setError(err.message || "Não foi possível cadastrar o projeto.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="projects-page">
      <div className="page-heading">
        <div>
          <span className="page-eyebrow">
            INOVAÇÃO E DESENVOLVIMENTO
          </span>
          <h1>Projeto-piloto</h1>
          <p>
            Acompanhe iniciativas e soluções desenvolvidas para os desafios
            do Recife.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setError("");
            setShowForm(true);
          }}
        >
          <Plus size={18} />
          Novo projeto
        </button>
      </div>

      {error && !showForm && (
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

      <div className="project-stats">
        <div className="project-stat-card">
          <div className="project-stat-icon purple">
            <Rocket size={21} />
          </div>
          <span>Total de projetos</span>
          <strong>{projects.length}</strong>
          <small>Projetos cadastrados</small>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon orange">
            <Clock size={21} />
          </div>
          <span>Em andamento</span>
          <strong>{inProgress}</strong>
          <small>Projetos ativos</small>
        </div>

        <div className="project-stat-card">
          <div className="project-stat-icon green">
            <CheckCircle2 size={21} />
          </div>
          <span>Concluídos</span>
          <strong>{completed}</strong>
          <small>Projetos finalizados</small>
        </div>
      </div>

      <div className="projects-toolbar">
        <div className="projects-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Buscar projeto, instituição ou território..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="Todos">Todas as situações</option>
          <option value="draft">Planejamento</option>
          <option value="proposed">Proposto</option>
          <option value="approved">Aprovado</option>
          <option value="in_progress">Em andamento</option>
          <option value="completed">Concluído</option>
          <option value="cancelled">Cancelado</option>
        </select>
      </div>

      <div className="projects-section-heading">
        <div>
          <h2>Projetos cadastrados</h2>
          <p>
            {loading
              ? "Carregando projetos..."
              : `${filteredProjects.length} projeto(s) encontrado(s)`}
          </p>
        </div>
      </div>

      {loading ? (
        <p>Carregando projetos...</p>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-card-top">
                <span className={statusClass(project.status)}>
                  {statusLabels[project.status] || project.status}
                </span>

                <button
                  className="project-open-button"
                  onClick={() => setSelectedProject(project)}
                  title="Ver detalhes"
                >
                  <ArrowUpRight size={18} />
                </button>
              </div>

              <div className="project-card-icon">
                <Rocket size={22} />
              </div>

              <h3>{project.title}</h3>

              <p className="project-institution">
                <Building2 size={15} />
                {project.institutions?.name || "Instituição não informada"}
              </p>

              <div className="project-territory">
                <MapPin size={15} />
                {project.territories?.name || "Território não definido"}
              </div>

              <div className="project-progress-heading">
                <span>Situação atual</span>
                <strong>
                  {statusLabels[project.status] || project.status}
                </strong>
              </div>

              <div className="project-card-footer">
                <span>
                  <CalendarDays size={14} />
                  Início: {formatDate(project.start_date)}
                </span>

                <button onClick={() => setSelectedProject(project)}>
                  Detalhes
                </button>
              </div>
            </article>
          ))}

          {filteredProjects.length === 0 && (
            <div className="projects-empty">
              <Rocket size={32} />
              <strong>Nenhum projeto encontrado</strong>
              <span>
                Tente alterar sua pesquisa ou os filtros.
              </span>
            </div>
          )}
        </div>
      )}

      {selectedProject && (
        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-modal-header">
              <div>
                <span className="page-eyebrow">
                  DETALHES DO PROJETO
                </span>
                <h2>{selectedProject.title}</h2>
              </div>

              <button onClick={() => setSelectedProject(null)}>
                <X size={21} />
              </button>
            </div>

            <span className={statusClass(selectedProject.status)}>
              {statusLabels[selectedProject.status] ||
                selectedProject.status}
            </span>

            <p className="project-modal-description">
              {selectedProject.description}
            </p>

            <div className="project-detail-grid">
              <div>
                <Building2 size={17} />
                <span>Instituição</span>
                <strong>
                  {selectedProject.institutions?.name ||
                    "Não informada"}
                </strong>
              </div>

              <div>
                <MapPin size={17} />
                <span>Território</span>
                <strong>
                  {selectedProject.territories?.name ||
                    "Não informado"}
                </strong>
              </div>

              <div>
                <Target size={17} />
                <span>Situação</span>
                <strong>
                  {statusLabels[selectedProject.status] ||
                    selectedProject.status}
                </strong>
              </div>

              <div>
                <CalendarDays size={17} />
                <span>Período</span>
                <strong>
                  {formatDate(selectedProject.start_date)} até{" "}
                  {formatDate(selectedProject.end_date)}
                </strong>
              </div>
            </div>

            <button
              className="primary-button project-modal-close"
              onClick={() => setSelectedProject(null)}
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {showForm && (
        <div
          className="project-modal-overlay"
          onClick={() => !saving && setShowForm(false)}
        >
          <form
            className="project-modal project-form"
            onSubmit={handleCreateProject}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-modal-header">
              <div>
                <span className="page-eyebrow">CADASTRO</span>
                <h2>Novo projeto</h2>
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={() => setShowForm(false)}
              >
                <X size={21} />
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

            <label>
              Nome do projeto *
              <input
                required
                value={form.title}
                onChange={(event) =>
                  setForm({ ...form, title: event.target.value })
                }
                placeholder="Ex.: Monitoramento de Encostas"
              />
            </label>

            <label>
              Instituição responsável
              <select
                value={form.institution_id}
                onChange={(event) =>
                  setForm({
                    ...form,
                    institution_id: event.target.value,
                  })
                }
              >
                <option value="">Selecione uma instituição</option>

                {institutions.map((institution) => (
                  <option key={institution.id} value={institution.id}>
                    {institution.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Território
              <select
                value={form.territory_id}
                onChange={(event) =>
                  setForm({
                    ...form,
                    territory_id: event.target.value,
                  })
                }
              >
                <option value="">Selecione um território</option>

                {territories.map((territory) => (
                  <option key={territory.id} value={territory.id}>
                    {territory.name}
                  </option>
                ))}
              </select>
            </label>

            <div className="project-form-row">
              <label>
                Data de início
                <input
                  type="date"
                  value={form.start_date}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      start_date: event.target.value,
                    })
                  }
                />
              </label>

              <label>
                Data de conclusão
                <input
                  type="date"
                  value={form.end_date}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      end_date: event.target.value,
                    })
                  }
                />
              </label>
            </div>

            <label>
              Descrição *
              <textarea
                rows="3"
                required
                value={form.description}
                onChange={(event) =>
                  setForm({
                    ...form,
                    description: event.target.value,
                  })
                }
                placeholder="Descreva o objetivo do projeto..."
              />
            </label>

            <button
              className="primary-button"
              type="submit"
              disabled={saving}
            >
              <Plus size={17} />
              {saving ? "Salvando..." : "Cadastrar projeto"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
