import { SupabaseService } from './SupabaseService.js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../config/supabase.js';

export function createDataService() {
    return new SupabaseService(SUPABASE_URL, SUPABASE_ANON_KEY);
}