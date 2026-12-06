-- 修复删除 email 列后仍引用 NEW.email 的生产 INSERT 触发器。
-- 仅移除 email 赋值，保留 user_id 与时间戳兜底行为。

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
