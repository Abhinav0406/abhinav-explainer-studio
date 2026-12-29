# Supabase Explained — College Assignment App

## Approved Tenglish voiceover

Supabase ante just database anukuntunnara? It's much more than that. Let's understand how its backend services actually work.

Oka college assignment submission application build chestunnam anukondi.

Students login avvali, assignments submit cheyyali, PDFs upload cheyyali. Ippudu Supabase indulo ela help chestundo chuddam.

First, student login avuthadu using college email.

Supabase Auth login ni verify chesi JWT token istundi. Ee token valla application ki e student request chestunnado telustundi.

Next, student assignment submit chesthe, assignment details PostgreSQL database lo save avuthayi.

Kaani students vere vallavi submissions chudakudadhu kada?

Daaniki Row Level Security use chestaru. Database level lone rules apply avuthayi, so each student vallaki permission unna submissions matrame access cheyagalru.

Assignment PDF upload cheyyalante, Supabase Storage use chestam.

PDF bucket lo store avuthundi, and storage policies evaru file access cheyalo decide chestayi.

Assignment submit ayyaka faculty ki email notification pampali anukondi.

Supabase Edge Function tho server-side TypeScript code run chesi, external email service API ni call cheyochu.

So, login ki Auth, assignment details ki PostgreSQL, PDF files ki Storage, custom backend logic ki Edge Functions.

Ivi anni oke platform lo integrate ayi untayi.

That's Supabase — much more than just a database!
