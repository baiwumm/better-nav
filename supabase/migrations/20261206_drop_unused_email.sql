-- email 列无写入路径且恒为空，删除以减少表结构与授权面。
-- 执行前确认没有外部报表或集成依赖该列。

alter table public.ds_categorys drop column if exists email;
alter table public.ds_websites drop column if exists email;
