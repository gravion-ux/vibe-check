create table notes (id bigint primary key, user_id uuid, body text);
create table profiles (id uuid primary key, name text);
alter table profiles enable row level security;
