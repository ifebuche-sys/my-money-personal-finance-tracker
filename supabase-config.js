
const SUPABASE_URL = "https://oaeehsnoknrrsepawzvd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_QdjmdCwvIKIzHNcPe_6g0A_pFOezl01";
window.myMoneySupabase = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
