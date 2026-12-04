
import { useState } from "react";
import {
  Search,
  Users,
  GraduationCap,
  Building2,
  Landmark,
  Eye,
  X,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";

const initialUsers = [
  {
    id: 1,
    name: "Ana Oliveira",
    email: "ana.oliveira@ufpe.br",
    institution: "Universidade Federal de Pernambuco",
    type: "Pesquisador",
    status: "Ativo",
    joined: "10/08/2026",
  },
  {
    id: 2,
    name: "Carlos Santos",
    email: "carlos.santos@recife.pe.gov.br",
    institution: "Prefeitura do Recife",
    type: "Governo",
    status: "Ativo",
    joined: "15/08/2026",
  },
  {
    id: 3,
    name: "Mariana Lima",
    email: "mariana.lima@cesar.school",
    institution: "CESAR School",
    type: "Pesquisador",
    status: "Ativo",
    joined: "20/08/2026",
  },
  {
    id: 4,
    name: "Pedro Almeida",
    email: "pedro.almeida@empresa.com",
    institution: "Empresa de Tecnologia Recife",
    type: "Empresa",
    status: "Ativo",
    joined: "02/09/2026",
  },
  {
    id: 5,
    name: "Juliana Costa",
    email: "juliana.costa@ufpe.br",
    institution: "Universidade Federal de Pernambuco",
    type: "Pesquisador",
    status: "Pendente",
    joined: "05/09/2026",
  },
  {
    id: 6,
    name: "Roberto Ferreira",
    email: "roberto.ferreira@recife.pe.gov.br",
    institution: "Prefeitura do Recife",
    type: "Governo",
    status: "Ativo",
    joined: "12/09/2026",
  },
];

export default function UsersPage() {
  const [users] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("Todos");
  const [selectedUser, setSelectedUser] = useState(null);

  const researchers = users.filter(
    (user) => user.type === "Pesquisador"
  ).length;

  const companies = users.filter(
    (user) => user.type === "Empresa"
  ).length;

  const government = users.filter(
    (user) => user.type === "Governo"
  ).length;

  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      user.name.toLowerCase().includes(searchText) ||
      user.email.toLowerCase().includes(searchText) ||
      user.institution.toLowerCase().includes(searchText);

    const matchesType =
      typeFilter === "Todos" || user.type === typeFilter;

    return matchesSearch && matchesType;
  });

  function getTypeClass(type) {
    if (type === "Pesquisador") return "user-type researcher";
    if (type === "Empresa") return "user-type company";
    return "user-type government";
  }

  function getInitials(name) {
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  }

  return (
    <div className="users-page">
      <div className="page-heading">
        <div>
          <span className="page-eyebrow">GESTÃO DA PLATAFORMA</span>
          <h1>Usuários</h1>
          <p>
            Consulte os participantes e as instituições conectadas ao Hub Recife.
          </p>
        </div>
      </div>

      <div className="users-stats">
        <div className="user-stat-card">
          <div className="user-stat-icon purple">
            <Users size={21} />
          </div>
          <span>Total de usuários</span>
          <strong>{users.length}</strong>
          <small>Participantes cadastrados</small>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon teal">
            <GraduationCap size={21} />
          </div>
          <span>Pesquisadores</span>
          <strong>{researchers}</strong>
          <small>Comunidade acadêmica</small>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon orange">
            <Building2 size={21} />
          </div>
          <span>Empresas</span>
          <strong>{companies}</strong>
          <small>Setor empresarial</small>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon green">
            <Landmark size={21} />
          </div>
          <span>Governo</span>
          <strong>{government}</strong>
          <small>Representantes públicos</small>
        </div>
      </div>

      <div className="users-toolbar">
        <div className="users-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Buscar por nome, e-mail ou instituição..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
        >
          <option value="Todos">Todos os perfis</option>
          <option value="Pesquisador">Pesquisadores</option>
          <option value="Empresa">Empresas</option>
          <option value="Governo">Governo</option>
        </select>
      </div>

      <div className="users-table-container">
        <div className="users-table-heading">
          <div>
            <h2>Participantes cadastrados</h2>
            <p>{filteredUsers.length} usuário(s) encontrado(s)</p>
          </div>
        </div>

        <div className="users-table-scroll">
          <table className="users-table">
            <thead>
              <tr>
                <th>Usuário</th>
                <th>Instituição</th>
                <th>Perfil</th>
                <th>Situação</th>
                <th>Cadastro</th>
                <th>Ação</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-table-person">
                      <div className="user-table-avatar">
                        {getInitials(user.name)}
                      </div>
                      <div>
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>{user.institution}</td>

                  <td>
                    <span className={getTypeClass(user.type)}>
                      {user.type}
                    </span>
                  </td>

                  <td>
                    <span
                      className={
                        user.status === "Ativo"
                          ? "user-status active"
                          : "user-status pending"
                      }
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>{user.joined}</td>

                  <td>
                    <button
                      className="user-view-button"
                      onClick={() => setSelectedUser(user)}
                      title="Visualizar usuário"
                    >
                      <Eye size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="users-empty">
                      Nenhum usuário encontrado.
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedUser && (
        <div
          className="user-modal-overlay"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="user-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="user-modal-header">
              <div>
                <span className="page-eyebrow">PERFIL DO PARTICIPANTE</span>
                <h2>Detalhes do usuário</h2>
              </div>

              <button onClick={() => setSelectedUser(null)}>
                <X size={21} />
              </button>
            </div>

            <div className="user-modal-profile">
              <div className="user-modal-avatar">
                {getInitials(selectedUser.name)}
              </div>
              <h3>{selectedUser.name}</h3>
              <span className={getTypeClass(selectedUser.type)}>
                {selectedUser.type}
              </span>
            </div>

            <div className="user-modal-details">
              <div>
                <Mail size={18} />
                <span>
                  <small>E-mail</small>
                  <strong>{selectedUser.email}</strong>
                </span>
              </div>

              <div>
                <Building2 size={18} />
                <span>
                  <small>Instituição</small>
                  <strong>{selectedUser.institution}</strong>
                </span>
              </div>

              <div>
                <ShieldCheck size={18} />
                <span>
                  <small>Situação da conta</small>
                  <strong>{selectedUser.status}</strong>
                </span>
              </div>

              <div>
                <UserRound size={18} />
                <span>
                  <small>Data de cadastro</small>
                  <strong>{selectedUser.joined}</strong>
                </span>
              </div>
            </div>

            <button
              className="user-modal-close"
              onClick={() => setSelectedUser(null)}
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
