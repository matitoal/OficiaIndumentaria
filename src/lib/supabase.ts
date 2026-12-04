import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

function createSafeClient(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey) return null;

  try {
    return createClient(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    // Una URL o clave mal cargada no debe romper la página: se usa el catálogo de respaldo.
    console.error('Supabase mal configurado, se usa el catálogo local.', error);
    return null;
  }
}

export const supabase = createSafeClient();
