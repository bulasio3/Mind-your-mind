# Mind Your Mind — Supabase setup

1. Create a Supabase project and copy its Project URL and publishable key.
2. In Vercel → Project → Settings → Environment Variables, add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY. Redeploy after saving. Never expose a service-role/secret key in Vite.
3. In Supabase SQL Editor, run the migrations in order: `202612110001_stories_admin.sql`, then `202612110002_site_settings.sql`.
4. The site settings table is the future source for editable public contact details, announcements, social links, support notices and homepage text. The admin settings screen will be added later; do not add these values directly to React source code.
5. In Supabase Authentication → Users, invite/create the administrator account. Disable public sign-ups.
6. Grant the admin role by running this SQL with the exact admin email:

    insert into public.user_roles(user_id,role)
    select id,'admin' from auth.users where email='YOUR-ADMIN-EMAIL'
    on conflict(user_id) do update set role=excluded.role;

The public /stories page shows only published stories. The /admin page requires Supabase sign-in and the admin role. Drafts are private. Only administrators can create, edit, publish, unpublish, delete or upload story images. Test draft visibility, publication, unpublishing and image uploads before launch. Confirm informed consent and review identifying details before any story is published.
