
import { supabase } from "../lib/supabaseClient";

// Buscar projetos e suas instituições e territórios
export async function getProjects() {
  const { data, error } = await supabase
    .from("projects")
    .select(`
      *,
      institutions (
        id,
        name
      ),
      territories (
        id,
        name
      )
    `)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

// Buscar instituições disponíveis
export async function getInstitutions() {
  const { data, error } = await supabase
    .from("institutions")
    .select("id, name")
    .order("name");

  if (error) throw error;

  return data;
}

// Buscar territórios disponíveis
export async function getTerritories() {
  const { data, error } = await supabase
    .from("territories")
    .select("id, name")
    .order("name");

  if (error) throw error;

  return data;
}

// Cadastrar projeto
export async function createProject(project) {
  const { data, error } = await supabase
    .from("projects")
    .insert([project])
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Atualizar projeto
export async function updateProject(id, updates) {
  const { data, error } = await supabase
    .from("projects")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Excluir projeto
export async function deleteProject(id) {
  const { error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id);

  if (error) throw error;

  return true;
}
