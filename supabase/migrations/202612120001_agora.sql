-- Apply only to a dedicated Free project after review. Never run against production blindly.
begin;
create table public.agora_posts (
 id uuid primary key default gen_random_uuid(),
 author_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 display_name text not null check(char_length(trim(display_name)) between 1 and 40),
 category text not null check(category in ('question','observation','essay')),
 title text not null check(char_length(trim(title)) between 1 and 120),
 body text not null check(char_length(trim(body)) between 1 and 5000),
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 created_at timestamptz not null default now()
);
create table public.agora_comments (
 id uuid primary key default gen_random_uuid(),
 author_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 display_name text not null check(char_length(trim(display_name)) between 1 and 40),
 post_id uuid references public.agora_posts(id) on delete cascade,
 article_slug text check(article_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(article_slug)<=120),
 body text not null check(char_length(trim(body)) between 1 and 2000),
 status text not null default 'pending' check(status in ('pending','approved','rejected')),
 created_at timestamptz not null default now(),
 check(num_nonnulls(post_id,article_slug)=1)
);
create table public.agora_reports (
 id uuid primary key default gen_random_uuid(),
 reporter_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 post_id uuid references public.agora_posts(id) on delete cascade,
 comment_id uuid references public.agora_comments(id) on delete cascade,
 reason text not null check(char_length(trim(reason)) between 1 and 500),
 created_at timestamptz not null default now(),
 check(num_nonnulls(post_id,comment_id)=1)
);
create index agora_posts_public_idx on public.agora_posts(status,created_at desc);
create index agora_comments_post_idx on public.agora_comments(post_id,status,created_at);
create index agora_comments_article_idx on public.agora_comments(article_slug,status,created_at);
alter table public.agora_posts enable row level security;
alter table public.agora_comments enable row level security;
alter table public.agora_reports enable row level security;
revoke all on public.agora_posts,public.agora_comments,public.agora_reports from anon,authenticated;
-- Do not expose author UUID or email to public readers.
grant select(id,display_name,category,title,body,created_at) on public.agora_posts to anon,authenticated;
grant select(id,display_name,post_id,article_slug,body,created_at) on public.agora_comments to anon,authenticated;
grant insert(display_name,category,title,body) on public.agora_posts to authenticated;
grant insert(display_name,post_id,article_slug,body) on public.agora_comments to authenticated;
grant insert(post_id,comment_id,reason) on public.agora_reports to authenticated;
grant delete on public.agora_posts,public.agora_comments to authenticated;
create policy public_posts on public.agora_posts for select to anon,authenticated using(status='approved');
create policy public_comments on public.agora_comments for select to anon,authenticated using(status='approved' and (post_id is null or exists(select 1 from public.agora_posts p where p.id=post_id and p.status='approved')));
create policy verified_post on public.agora_posts for insert to authenticated with check(author_id=auth.uid() and status='pending' and coalesce((auth.jwt()->>'is_anonymous')::boolean,false)=false);
create policy verified_comment on public.agora_comments for insert to authenticated with check(author_id=auth.uid() and status='pending' and coalesce((auth.jwt()->>'is_anonymous')::boolean,false)=false and (post_id is null or exists(select 1 from public.agora_posts p where p.id=post_id and p.status='approved')));
create policy verified_report on public.agora_reports for insert to authenticated with check(reporter_id=auth.uid() and coalesce((auth.jwt()->>'is_anonymous')::boolean,false)=false);
create policy own_post_delete on public.agora_posts for delete to authenticated using(author_id=auth.uid());
create policy own_comment_delete on public.agora_comments for delete to authenticated using(author_id=auth.uid());
-- Moderation in private Supabase dashboard only; no public approval endpoint.
-- Serialize per-user submissions to prevent concurrent quota bypass.
create function public.agora_limit_writes() returns trigger language plpgsql security definer set search_path='' as $$
declare uid uuid; n bigint;
begin
 uid:=auth.uid(); if uid is null then raise exception 'Authentication required'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(uid::text,0));
 select (select count(*) from public.agora_posts where author_id=uid and created_at>now()-interval '1 hour')+
 (select count(*) from public.agora_comments where author_id=uid and created_at>now()-interval '1 hour')+
 (select count(*) from public.agora_reports where reporter_id=uid and created_at>now()-interval '1 hour') into n;
 if n>=10 then raise exception 'Hourly submission limit reached'; end if;
 return new;
end $$;
revoke all on function public.agora_limit_writes() from public,anon,authenticated;
create trigger limit_posts before insert on public.agora_posts for each row execute function public.agora_limit_writes();
create trigger limit_comments before insert on public.agora_comments for each row execute function public.agora_limit_writes();
create trigger limit_reports before insert on public.agora_reports for each row execute function public.agora_limit_writes();
commit;
