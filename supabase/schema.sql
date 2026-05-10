-- ============================================================
-- ATLAS APP — Schema completo para Supabase
-- ============================================================

-- Extensiones
create extension if not exists "uuid-ossp";
create extension if not exists "pg_trgm"; -- búsqueda fuzzy

-- ============================================================
-- EMPRESAS
-- ============================================================
create table empresas (
  id            uuid primary key default uuid_generate_v4(),
  nombre        text not null,
  nif           text,
  email         text not null,
  telefono      text,
  logo          text,
  direccion     jsonb default '{}',
  configuracion jsonb default '{
    "iva_defecto": 21,
    "moneda": "EUR",
    "serie_presupuesto": "P",
    "serie_factura": "F",
    "dias_validez_presupuesto": 30,
    "dias_vencimiento_factura": 30
  }',
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

-- ============================================================
-- USUARIOS
-- ============================================================
create table usuarios (
  id          uuid primary key references auth.users(id) on delete cascade,
  empresa_id  uuid references empresas(id) on delete cascade,
  nombre      text not null,
  email       text not null unique,
  avatar      text,
  rol         text not null default 'empleado' check (rol in ('admin', 'empleado')),
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- ============================================================
-- CLIENTES
-- ============================================================
create table clientes (
  id                uuid primary key default uuid_generate_v4(),
  empresa_id        uuid not null references empresas(id) on delete cascade,
  tipo              text not null default 'particular' check (tipo in ('particular', 'empresa', 'autonomo')),
  nombre            text not null,
  apellidos         text,
  razon_social      text,
  nif               text,
  email             text,
  telefono          text,
  whatsapp          text,
  direccion_fiscal  jsonb default '{}',
  direccion_obra    jsonb default '{}',
  notas             text,
  etiquetas         text[] default '{}',
  deleted_at        timestamptz,
  created_at        timestamptz default now(),
  updated_at        timestamptz default now()
);

create index idx_clientes_empresa_id on clientes(empresa_id);
create index idx_clientes_nombre on clientes using gin(nombre gin_trgm_ops);
create index idx_clientes_email on clientes(email);

-- ============================================================
-- CATÁLOGO
-- ============================================================
create table catalogo_items (
  id          uuid primary key default uuid_generate_v4(),
  empresa_id  uuid not null references empresas(id) on delete cascade,
  categoria   text not null default 'general',
  codigo      text,
  nombre      text not null,
  descripcion text,
  unidad      text not null default 'ud',
  precio_base numeric(10,2) not null default 0,
  iva         numeric(5,2) not null default 21,
  activo      boolean not null default true,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

create index idx_catalogo_empresa_id on catalogo_items(empresa_id);
create index idx_catalogo_nombre on catalogo_items using gin(nombre gin_trgm_ops);

-- ============================================================
-- PRESUPUESTOS
-- ============================================================
create table presupuestos (
  id                uuid primary key default uuid_generate_v4(),
  empresa_id        uuid not null references empresas(id) on delete cascade,
  cliente_id        uuid not null references clientes(id),
  creado_por_id     uuid references usuarios(id),
  numero            text not null,
  titulo            text not null,
  estado            text not null default 'borrador'
                    check (estado in ('borrador','enviado','visto','aceptado','rechazado','expirado','convertido')),
  fecha_emision     date not null default current_date,
  fecha_validez     date not null,
  fecha_aceptacion  date,
  fecha_rechazo     date,
  tipo_instalacion  text check (tipo_instalacion in ('nueva','reforma','mantenimiento','reparacion')),
  descripcion_obra  text,
  direccion_obra    jsonb default '{}',
  lineas            jsonb not null default '[]',
  subtotal          numeric(10,2) not null default 0,
  descuento_total   numeric(10,2) not null default 0,
  base_imponible    numeric(10,2) not null default 0,
  iva_total         numeric(10,2) not null default 0,
  total             numeric(10,2) not null default 0,
  condiciones       text,
  notas             text,
  notas_cliente     text,
  token_publico     text unique default encode(gen_random_bytes(16), 'hex'),
  visto_en          timestamptz,
  deleted_at        timestamptz,
  created_at        timestamptz default now(),
  updated_at        timestamptz default now(),
  unique(empresa_id, numero)
);

create index idx_presupuestos_empresa_id on presupuestos(empresa_id);
create index idx_presupuestos_cliente_id on presupuestos(cliente_id);
create index idx_presupuestos_estado on presupuestos(estado);
create index idx_presupuestos_fecha on presupuestos(fecha_emision desc);

-- ============================================================
-- FACTURAS
-- ============================================================
create table facturas (
  id                  uuid primary key default uuid_generate_v4(),
  empresa_id          uuid not null references empresas(id) on delete cascade,
  cliente_id          uuid not null references clientes(id),
  creado_por_id       uuid references usuarios(id),
  presupuesto_id      uuid references presupuestos(id),
  numero              text not null,
  serie               text not null default 'F',
  estado              text not null default 'pendiente'
                      check (estado in ('pendiente','parcialmente_pagada','pagada','vencida','anulada')),
  fecha_emision       date not null default current_date,
  fecha_vencimiento   date not null,
  datos_cliente       jsonb not null default '{}',
  datos_empresa       jsonb not null default '{}',
  lineas              jsonb not null default '[]',
  subtotal            numeric(10,2) not null default 0,
  descuento_total     numeric(10,2) not null default 0,
  base_imponible      numeric(10,2) not null default 0,
  iva_total           numeric(10,2) not null default 0,
  total               numeric(10,2) not null default 0,
  total_pagado        numeric(10,2) not null default 0,
  total_pendiente     numeric(10,2) not null default 0,
  notas               text,
  pdf                 text,
  token_publico       text unique default encode(gen_random_bytes(16), 'hex'),
  deleted_at          timestamptz,
  created_at          timestamptz default now(),
  updated_at          timestamptz default now(),
  unique(empresa_id, numero)
);

create index idx_facturas_empresa_id on facturas(empresa_id);
create index idx_facturas_cliente_id on facturas(cliente_id);
create index idx_facturas_estado on facturas(estado);
create index idx_facturas_fecha on facturas(fecha_emision desc);

-- ============================================================
-- PAGOS
-- ============================================================
create table pagos (
  id          uuid primary key default uuid_generate_v4(),
  factura_id  uuid not null references facturas(id) on delete cascade,
  fecha       date not null default current_date,
  importe     numeric(10,2) not null,
  metodo      text not null check (metodo in ('transferencia','efectivo','tarjeta','cheque','bizum','domiciliacion')),
  referencia  text,
  notas       text,
  created_at  timestamptz default now()
);

create index idx_pagos_factura_id on pagos(factura_id);

-- ============================================================
-- PROYECTOS
-- ============================================================
create table proyectos (
  id                  uuid primary key default uuid_generate_v4(),
  empresa_id          uuid not null references empresas(id) on delete cascade,
  cliente_id          uuid not null references clientes(id),
  nombre              text not null,
  descripcion         text,
  estado              text not null default 'pendiente'
                      check (estado in ('pendiente','planificacion','excavacion','instalacion','acabado','entregado','cancelado')),
  prioridad           int not null default 1 check (prioridad between 1 and 5),
  tipo                text not null default 'piscina_nueva',
  modelo              text,
  dimensiones         jsonb default '{}',
  fecha_inicio        date,
  fecha_fin_prevista  date,
  fecha_fin_real      date,
  equipo_asignado     uuid[] default '{}',
  notas               text,
  deleted_at          timestamptz,
  created_at          timestamptz default now(),
  updated_at          timestamptz default now()
);

create index idx_proyectos_empresa_id on proyectos(empresa_id);
create index idx_proyectos_cliente_id on proyectos(cliente_id);
create index idx_proyectos_estado on proyectos(estado);

-- ============================================================
-- ARCHIVOS
-- ============================================================
create table archivos (
  id          uuid primary key default uuid_generate_v4(),
  empresa_id  uuid not null references empresas(id) on delete cascade,
  proyecto_id uuid references proyectos(id) on delete cascade,
  nombre      text not null,
  url         text not null,
  tipo        text not null default 'documento' check (tipo in ('foto','documento','plano','contrato','otro')),
  tamano      bigint,
  created_at  timestamptz default now()
);

-- ============================================================
-- TRIGGERS: updated_at automático
-- ============================================================
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger empresas_updated_at before update on empresas for each row execute function set_updated_at();
create trigger usuarios_updated_at before update on usuarios for each row execute function set_updated_at();
create trigger clientes_updated_at before update on clientes for each row execute function set_updated_at();
create trigger presupuestos_updated_at before update on presupuestos for each row execute function set_updated_at();
create trigger facturas_updated_at before update on facturas for each row execute function set_updated_at();
create trigger proyectos_updated_at before update on proyectos for each row execute function set_updated_at();

-- ============================================================
-- TRIGGER: actualizar total_pagado y estado en factura al pagar
-- ============================================================
create or replace function actualizar_factura_pagos()
returns trigger language plpgsql as $$
declare
  v_total         numeric;
  v_total_pagado  numeric;
  v_nuevo_estado  text;
begin
  select total into v_total from facturas where id = coalesce(new.factura_id, old.factura_id);
  select coalesce(sum(importe), 0) into v_total_pagado from pagos where factura_id = coalesce(new.factura_id, old.factura_id);

  if v_total_pagado >= v_total then
    v_nuevo_estado := 'pagada';
  elsif v_total_pagado > 0 then
    v_nuevo_estado := 'parcialmente_pagada';
  else
    v_nuevo_estado := 'pendiente';
  end if;

  update facturas set
    total_pagado = v_total_pagado,
    total_pendiente = greatest(v_total - v_total_pagado, 0),
    estado = v_nuevo_estado
  where id = coalesce(new.factura_id, old.factura_id);

  return coalesce(new, old);
end;
$$;

create trigger pagos_actualizar_factura
  after insert or update or delete on pagos
  for each row execute function actualizar_factura_pagos();

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================
alter table empresas enable row level security;
alter table usuarios enable row level security;
alter table clientes enable row level security;
alter table catalogo_items enable row level security;
alter table presupuestos enable row level security;
alter table facturas enable row level security;
alter table pagos enable row level security;
alter table proyectos enable row level security;
alter table archivos enable row level security;

-- Helper function: obtener empresa_id del usuario autenticado
create or replace function get_empresa_id()
returns uuid language sql stable as $$
  select empresa_id from usuarios where id = auth.uid()
$$;

-- POLÍTICAS: usuarios solo ven datos de su empresa

-- Empresas
create policy "empresa_select" on empresas for select using (id = get_empresa_id());
create policy "empresa_update" on empresas for update using (id = get_empresa_id());

-- Usuarios
create policy "usuarios_select" on usuarios for select using (empresa_id = get_empresa_id());
create policy "usuarios_insert" on usuarios for insert with check (empresa_id = get_empresa_id());
create policy "usuarios_update" on usuarios for update using (empresa_id = get_empresa_id());

-- Clientes
create policy "clientes_all" on clientes using (empresa_id = get_empresa_id()) with check (empresa_id = get_empresa_id());

-- Catálogo
create policy "catalogo_all" on catalogo_items using (empresa_id = get_empresa_id()) with check (empresa_id = get_empresa_id());

-- Presupuestos
create policy "presupuestos_all" on presupuestos using (empresa_id = get_empresa_id()) with check (empresa_id = get_empresa_id());
-- Token público (sin auth) — para que el cliente vea su presupuesto
create policy "presupuestos_public_token" on presupuestos for select using (token_publico is not null);

-- Facturas
create policy "facturas_all" on facturas using (empresa_id = get_empresa_id()) with check (empresa_id = get_empresa_id());
create policy "facturas_public_token" on facturas for select using (token_publico is not null);

-- Pagos
create policy "pagos_select" on pagos for select using (
  factura_id in (select id from facturas where empresa_id = get_empresa_id())
);
create policy "pagos_insert" on pagos for insert with check (
  factura_id in (select id from facturas where empresa_id = get_empresa_id())
);
create policy "pagos_delete" on pagos for delete using (
  factura_id in (select id from facturas where empresa_id = get_empresa_id())
);

-- Proyectos
create policy "proyectos_all" on proyectos using (empresa_id = get_empresa_id()) with check (empresa_id = get_empresa_id());

-- Archivos
create policy "archivos_all" on archivos using (empresa_id = get_empresa_id()) with check (empresa_id = get_empresa_id());

-- ============================================================
-- FUNCIÓN: crear empresa + usuario en el registro
-- ============================================================
create or replace function handle_new_user()
returns trigger language plpgsql security definer as $$
declare
  v_empresa_id uuid;
begin
  -- Crear empresa
  insert into empresas (nombre, email)
  values (
    coalesce(new.raw_user_meta_data->>'empresa_nombre', split_part(new.email, '@', 1)),
    new.email
  )
  returning id into v_empresa_id;

  -- Crear usuario vinculado
  insert into usuarios (id, empresa_id, nombre, email, rol)
  values (
    new.id,
    v_empresa_id,
    coalesce(new.raw_user_meta_data->>'nombre', split_part(new.email, '@', 1)),
    new.email,
    'admin'
  );

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
