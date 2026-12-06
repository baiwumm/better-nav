-- email 列无写入路径且恒为空，删除以减少表结构与授权面。
-- 执行前确认没有外部报表或集成依赖该列。
-- 生产库的自定义 INSERT 触发器曾写入 email，删列前先移除对应赋值。

create or replace function public.handle_ds_categorys_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  new.user_id := auth.uid();
  new.created_at := now();
  new.updated_at := now();

  return new;
end;
$function$;

create or replace function public.handle_ds_websites_insert()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  new.user_id := auth.uid();
  new.created_at := now();
  new.updated_at := now();

  return new;
end;
$function$;

alter table public.ds_categorys drop column if exists email;
alter table public.ds_websites drop column if exists email;
