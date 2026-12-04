import SettingsPage from "./pages/Settings";

import UsersPage from "./pages/Users";
import Reports from "./pages/Reports";
import Projects from "./pages/Projects";
import Connections from "./pages/Connections";
import TerritoryMap from "./pages/TerritoryMap";
import Opportunities from "./pages/Opportunities";
import Researches from "./pages/Researches";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation,
} from "react-router-dom";

import { useAuth } from "./contexts/AuthContext";
import Register from "./pages/Register";
import Login from "./pages/Login";
import {
  LayoutDashboard,
  BookOpen,
  MapPin,
  Users,
  Handshake,
  Rocket,
  BarChart3,
  Settings,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  Building2,
  FlaskConical,
  Lightbulb,
  ChevronRight,
  Menu,
} from "lucide-react";
import "./App.css";

const menuItems = [
  { label: "Visão geral", path: "/", icon: LayoutDashboard },
  { label: "Pesquisas", path: "/pesquisas", icon: BookOpen },
  { label: "Oportunidades", path: "/oportunidades", icon: Lightbulb },
  { label: "Mapa territorial", path: "/mapa", icon: MapPin },
  { label: "Conexões", path: "/conexoes", icon: Handshake },
  { label: "Projetos-piloto", path: "/projetos", icon: Rocket },
  { label: "Relatórios", path: "/relatorios", icon: BarChart3 },
  { label: "Usuários", path: "/usuarios", icon: Users },
];

const researches = [
  {
    title: "Sensores para Qualidade da Água",
    institution: "UFPE",
    category: "Meio ambiente",
    status: "Protótipo",
    color: "blue",
  },
  {
    title: "Modelo Preditivo para Atenção Básica",
    institution: "UPE",
    category: "Saúde pública",
    status: "Validação",
    color: "orange",
  },
  {
    title: "Mobilidade Inclusiva Orientada por Dados",
    institution: "CESAR School",
    category: "Mobilidade",
    status: "MVP",
    color: "pink",
  },
];


function Sidebar() {
  const { user, profile, signOut } = useAuth();

  async function handleLogout() {
    try {
      await signOut();
    } catch (error) {
      console.error("Erro ao sair:", error);
    }
  }

  const fullName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email ||
    "Usuário";

  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">H</div>
        <div>
          <h2>Hub Recife</h2>
          <span>INOVAÇÃO E PESQUISA</span>
        </div>
      </div>

      <div className="menu-label">MENU PRINCIPAL</div>

      <nav className="navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help">
          <div className="help-icon">
            <Lightbulb size={20} />
          </div>
          <strong>Transforme ideias em impacto.</strong>
          <p>Conecte pesquisas a desafios reais da cidade.</p>
        </div>

        <NavLink to="/configuracoes" className="nav-item">
          <Settings size={19} />
          <span>Configurações</span>
        </NavLink>
      </div>

      <div className="user-profile">
        <div className="avatar">{initials}</div>

        <div className="user-info">
          <strong>{fullName}</strong>
          <span>{profile?.role || "Pesquisador"}</span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          title="Sair da conta"
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "inherit",
            padding: "8px",
          }}
        >
          <Menu size={19} />
        </button>
      </div>
    </aside>
  );
}

function Header({ title, subtitle }) {
  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Buscar no Hub Recife..." />
          <span>⌘ K</span>
        </div>

        <button className="icon-button" title="Notificações">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="header-avatar">AT</div>
      </div>
    </header>
  );
}

function Dashboard() {
  return (
    <>
      <Header
        title="Visão geral"
        subtitle="Acompanhe a inovação e a pesquisa conectadas ao Recife."
      />

      <main className="dashboard-content">
        <section className="welcome-banner">
          <div className="welcome-text">
            <span className="eyebrow">HUB DE INOVAÇÃO E PESQUISA</span>
            <h2>Conhecimento local.<br />Impacto real.</h2>
            <p>
              Descubra pesquisas, conecte talentos e transforme conhecimento
              em soluções para os desafios urbanos.
            </p>

            <NavLink to="/pesquisas" className="primary-button">
              Explorar pesquisas <ArrowUpRight size={17} />
            </NavLink>
          </div>

          <div className="welcome-art">
            <div className="art-circle circle-one"></div>
            <div className="art-circle circle-two"></div>
            <div className="art-content">
              <FlaskConical size={66} />
              <span>INOVAÇÃO</span>
              <strong>RECIFE</strong>
            </div>
          </div>
        </section>

        <section className="section-heading">
          <div>
            <h2>Indicadores da plataforma</h2>
            <p>Dados demonstrativos do protótipo acadêmico.</p>
          </div>
          <span className="period-label">VISÃO GERAL</span>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon blue-bg">
                <BookOpen size={21} />
              </div>
              <span className="stat-trend">DEMO</span>
            </div>
            <strong className="stat-number">128</strong>
            <span className="stat-description">Pesquisas catalogadas</span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon teal-bg">
                <Building2 size={21} />
              </div>
              <span className="stat-trend">DEMO</span>
            </div>
            <strong className="stat-number">42</strong>
            <span className="stat-description">Instituições parceiras</span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon orange-bg">
                <Handshake size={21} />
              </div>
              <span className="stat-trend">DEMO</span>
            </div>
            <strong className="stat-number">36</strong>
            <span className="stat-description">Conexões qualificadas</span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon purple-bg">
                <Rocket size={21} />
              </div>
              <span className="stat-trend">DEMO</span>
            </div>
            <strong className="stat-number">18</strong>
            <span className="stat-description">Projetos com potencial de piloto</span>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel research-panel">
            <div className="panel-header">
              <div>
                <h2>Pesquisas em destaque</h2>
                <p>Exemplos apresentados no pitch do Hub Recife.</p>
              </div>
              <NavLink to="/pesquisas" className="text-link">
                Ver todas <ChevronRight size={16} />
              </NavLink>
            </div>

            <div className="research-list">
              {researches.map((research) => (
                <div className="research-item" key={research.title}>
                  <div className={`research-icon ${research.color}`}>
                    <FlaskConical size={20} />
                  </div>

                  <div className="research-info">
                    <strong>{research.title}</strong>
                    <span>{research.institution} · {research.category}</span>
                  </div>

                  <span className={`status ${research.color}`}>
                    {research.status}
                  </span>

                  <ChevronRight size={17} className="item-arrow" />
                </div>
              ))}
            </div>
          </div>

          <div className="panel quick-panel">
            <div className="panel-header">
              <div>
                <h2>Acesso rápido</h2>
                <p>Comece uma nova atividade.</p>
              </div>
            </div>

            <NavLink to="/pesquisas" className="quick-action">
              <div className="quick-icon blue-bg">
                <Plus size={20} />
              </div>
              <div>
                <strong>Cadastrar pesquisa</strong>
                <span>Adicionar conhecimento científico</span>
              </div>
              <ChevronRight size={17} />
            </NavLink>

            <NavLink to="/oportunidades" className="quick-action">
              <div className="quick-icon teal-bg">
                <Lightbulb size={20} />
              </div>
              <div>
                <strong>Publicar desafio</strong>
                <span>Apresentar uma necessidade urbana</span>
              </div>
              <ChevronRight size={17} />
            </NavLink>

            <NavLink to="/conexoes" className="quick-action">
              <div className="quick-icon orange-bg">
                <Handshake size={20} />
              </div>
              <div>
                <strong>Buscar parcerias</strong>
                <span>Conectar instituições e pesquisadores</span>
              </div>
              <ChevronRight size={17} />
            </NavLink>
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>Hub Recife · Plataforma de Inovação e Pesquisa</span>
          <span>Conhecimento local. Impacto real.</span>
        </footer>
      </main>
    </>
  );
}

function PlaceholderPage({ title, subtitle }) {
  return (
    <>
      <Header title={title} subtitle={subtitle} />
      <main className="dashboard-content">
        <div className="panel placeholder-panel">
          <div className="placeholder-icon">
            <Rocket size={34} />
          </div>
          <h2>{title}</h2>
          <p>
            Este módulo faz parte do projeto Hub Recife e será desenvolvido
            nas próximas etapas.
          </p>
          <NavLink to="/" className="primary-button">
            Voltar à visão geral
          </NavLink>
        </div>
      </main>
    </>
  );
}

function AppLayout() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-area">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/pesquisas" element={<Researches />} />
          <Route path="/oportunidades" element={<Opportunities />} />
          <Route path="/mapa" element={<TerritoryMap />} />
          <Route path="/conexoes" element={<Connections />} />
          <Route path="/projetos" element={<Projects />} />
          <Route path="/relatorios" element={<Reports />} />
          <Route path="/usuarios" element={<UsersPage />} />
          <Route path="/configuracoes" element={<SettingsPage />} />
        </Routes>
      </div>
    </div>
  );
}



function AuthGate() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#142B4A",
        fontSize: "18px",
      }}>
        Carregando Hub Recife...
      </div>
    );
  }

  if (!user) {
    if (location.pathname === "/cadastro") {
      return <Register />;
    }

    return <Login />;
  }

  return <AppLayout />;
}


export default function App() {
  return (
    <BrowserRouter>
      <AuthGate />
    </BrowserRouter>
  );
}

