-- 允许不同分类使用同名网站，同一分类内仍保持唯一。
-- 旧约束是全球唯一，因此现有数据不会产生跨分类重名冲突。

alter table public.ds_websites
  drop constraint if exists ds_websites_name_key;

alter table public.ds_websites
  add constraint ds_websites_name_category_id_key
  unique (name, category_id);
