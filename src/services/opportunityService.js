
import { supabase } from "../lib/supabaseClient";

// Buscar oportunidades e seus relacionamentos
export async function getOpportunities() {
  const { data, error } = await supabase
    .from("opportunities")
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

// Buscar instituições
export async function getInstitutions() {
  const { data, error } = await supabase
    .from("institutions")
    .select("id, name")
    .order("name");

  if (error) throw error;

  return data;
}

// Buscar territórios
export async function getTerritories() {
  const { data, error } = await supabase
    .from("territories")
    .select("id, name")
    .order("name");

  if (error) throw error;

  return data;
}

// Cadastrar oportunidade
export async function createOpportunity(opportunity) {
  const { data, error } = await supabase
    .from("opportunities")
    .insert([opportunity])
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Atualizar oportunidade
export async function updateOpportunity(id, updates) {
  const { data, error } = await supabase
    .from("opportunities")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Excluir oportunidade
export async function deleteOpportunity(id) {
  const { error } = await supabase
    .from("opportunities")
    .delete()
    .eq("id", id);

  if (error) throw error;

  return true;
}
