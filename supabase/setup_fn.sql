CREATE OR REPLACE FUNCTION setup_new_user(empresa_nombre text, usuario_nombre text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_empresa_id uuid;
BEGIN
  IF EXISTS (SELECT 1 FROM usuarios WHERE id = auth.uid()) THEN
    RETURN;
  END IF;
  INSERT INTO empresas (nombre, email) VALUES (empresa_nombre, auth.email())
  RETURNING id INTO new_empresa_id;
  INSERT INTO usuarios (id, empresa_id, nombre, email, rol)
  VALUES (auth.uid(), new_empresa_id, usuario_nombre, auth.email(), 'admin');
END;
$$;
