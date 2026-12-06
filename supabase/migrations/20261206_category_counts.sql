-- 后台分类列表改为读取站点计数视图，避免嵌套返回全部站点。
-- 先在 Supabase SQL Editor 执行本迁移，再部署对应应用代码。

create or replace view public.ds_categorys_with_counts
with (security_invoker = true)
as
select
  c.id,
  c.name,
  c.sort,
  c.created_at,
  c.updated_at,
  count(w.id)::integer as website_count
from public.ds_categorys c
left join public.ds_websites w on w.category_id = c.id
group by c.id;

grant select on public.ds_categorys_with_counts
  to anon, authenticated, service_role;
