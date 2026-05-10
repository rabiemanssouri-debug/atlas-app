CREATE OR REPLACE FUNCTION setup_new_user(p_user_id uuid, p_email text, empresa_nombre text, usuario_nombre text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_empresa_id uuid;
BEGIN
  IF EXISTS (SELECT 1 FROM usuarios WHERE id = p_user_id) THEN
    RETURN;
  END IF;
  INSERT INTO empresas (nombre, email) VALUES (empresa_nombre, p_email)
  RETURNING id INTO new_empresa_id;
  INSERT INTO usuarios (id, empresa_id, nombre, email, rol)
  VALUES (p_user_id, new_empresa_id, usuario_nombre, p_email, 'admin');
END;
$$;
