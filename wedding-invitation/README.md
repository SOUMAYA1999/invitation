# Wedding invitation
1. `npm install`
2. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
3. Copy `.env.example` to `.env.local` and fill in the URL and anon (publishable) key.
4. `npm run dev`
5. Deploy: import the repository in Vercel and add the same two variables.

Content: `config/wedding.ts`. Photos: put WebP/JPG files in `public/`.
Guest list: Supabase dashboard, table `rsvps` (export as CSV).
The form is public, so anyone with the link can submit; add a captcha or guest codes if that matters.
