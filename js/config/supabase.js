// Provides the shared database client


import { createClient } from
    "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Public (nyc-photo-map) supabase project credentials
const SUPABASE_URL = "https://ctkunhhlzywuqfplsrps.supabase.co";
const SUPABASE_KEY = "sb_publishable_Pdfaxb050JZKfIwfoM2GeA_zsWAeGp5";

// Create and export a reusable Supabase client
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);