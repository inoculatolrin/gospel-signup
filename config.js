// 前台與後台共用設定。部署時由雨桐填入 Supabase 專案的 anon（publishable）key。
// anon key 本來就是公開的，可以放在網頁裡；service role key 絕對不能放這裡。
window.APP_CONFIG = {
  SUPABASE_URL: "https://ynqvbiosuaqeuerjbnrn.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlucXZiaW9zdWFxZXVlcmpibnJuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3NDAyMTgsImV4cCI6MjExMTMxNjIxOH0.ObbTJknAMlL4W7uPsKPR2D621OFT4aBokJJ367Bn1oc",
};
