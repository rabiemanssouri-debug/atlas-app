-- Borrar todo limpio
drop table if exists archivos cascade;
drop table if exists pagos cascade;
drop table if exists proyectos cascade;
drop table if exists facturas cascade;
drop table if exists presupuestos cascade;
drop table if exists catalogo_items cascade;
drop table if exists clientes cascade;
drop table if exists usuarios cascade;
drop table if exists empresas cascade;

drop function if exists handle_new_user cascade;
drop function if exists actualizar_factura_pagos cascade;
drop function if exists set_updated_at cascade;
drop function if exists get_empresa_id cascade;
drop function if exists setup_new_user cascade;
