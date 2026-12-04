
import { supabase } from "../lib/supabaseClient";

// Buscar pesquisas e suas instituições
export async function getResearches() {
  const { data, error } = await supabase
    .from("researches")
    .select(`
      *,
      institutions (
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

// Cadastrar pesquisa
export async function createResearch(research) {
  const { data, error } = await supabase
    .from("researches")
    .insert([research])
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Atualizar pesquisa
export async function updateResearch(id, updates) {
  const { data, error } = await supabase
    .from("researches")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Excluir pesquisa
export async function deleteResearch(id) {
  const { error } = await supabase
    .from("researches")
    .delete()
    .eq("id", id);

  if (error) throw error;

  return true;
}
