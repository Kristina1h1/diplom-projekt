import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ugcyvseslsuerdqzjtgc.supabase.co';
const supabaseKey = 'sb_publishable_BzqXaU2tPINzgps9QaB21w_gvsFU4Dt';

export const supabase = createClient(supabaseUrl, supabaseKey);