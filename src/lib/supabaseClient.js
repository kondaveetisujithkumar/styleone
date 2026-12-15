
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

const isValidSupabaseUrl =
  typeof supabaseUrl === 'string' &&
  /^https?:\/\//i.test(supabaseUrl);

export const supabaseConfigError =
  !isValidSupabaseUrl
    ? 'Supabase URL is missing or invalid. Check VITE_SUPABASE_URL in the .env file.'
    : !supabaseKey
      ? 'Supabase publishable key is missing. Check VITE_SUPABASE_PUBLISHABLE_KEY in the .env file.'
      : '';

export const supabase = supabaseConfigError
  ? null
  : createClient(supabaseUrl, supabaseKey);
