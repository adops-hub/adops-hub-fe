import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, type Path } from "react-hook-form";
import { Link as RouterLink, Navigate } from "react-router";
import { api, problemOf, statusOf, useAuthStore } from "@adops/shared";
import AuthLayout from "../../components/AuthLayout";
import { registerSchema, type RegisterForm } from "./schema";

// Campo do backend (AgencyRegistrationRequest) -> campo do formulário.
const FIELD_MAP: Record<string, Path<RegisterForm>> = {
  "agency.name": "agencyName",
  "admin.name": "name",
  "admin.email": "email",
  "admin.password": "password",
};

export default function RegisterPage() {
  const status = useAuthStore((s) => s.status);
  const login = useAuthStore((s) => s.login);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setError: setFieldError,
    formState: { isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      agencyName: "",
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  if (status === "authenticated") return <Navigate to="/dashboard" replace />;

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    const email = values.email.trim().toLowerCase();
    try {
      await api.post("agencies", {
        json: {
          agency: { name: values.agencyName },
          admin: { name: values.name, email, password: values.password },
        },
      });
    } catch (err) {
      const code = statusOf(err);
      if (code === 409) {
        setFieldError("email", { message: "Este e-mail já está em uso." });
      } else if (code === 400) {
        const mapped = (problemOf(err)?.errors ?? []).flatMap((e) =>
          FIELD_MAP[e.field] ? [{ field: FIELD_MAP[e.field]!, message: e.message }] : [],
        );
        if (mapped.length) {
          mapped.forEach((m) => setFieldError(m.field, { message: m.message }));
        } else {
          setError("Verifique os dados informados.");
        }
      } else if (code === 401 || code === 403 || code === 404) {
        setError("O cadastro de novas agências não está disponível.");
      } else {
        setError("Não foi possível criar a conta agora. Tente novamente.");
      }
      return;
    }

    // Conta criada: entra direto (o <Navigate> acima leva ao dashboard).
    try {
      await login(email, values.password);
    } catch {
      setError("Conta criada, mas não foi possível entrar. Use a tela de login.");
    }
  });

  return (
    <AuthLayout>
      <Box component="form" noValidate onSubmit={onSubmit}>
        <Typography variant="h3" component="h1" gutterBottom>
          Criar conta
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Cadastre sua agência e o primeiro administrador.
        </Typography>

        <Stack spacing={2.5}>
          {error && (
            <Alert severity="error" role="alert">
              {error}
            </Alert>
          )}

          <Controller
            name="agencyName"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Nome da agência"
                autoComplete="organization"
                autoFocus
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                disabled={isSubmitting}
              />
            )}
          />
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Seu nome"
                autoComplete="name"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                disabled={isSubmitting}
              />
            )}
          />
          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="E-mail"
                type="email"
                autoComplete="username"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                disabled={isSubmitting}
              />
            )}
          />
          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Senha"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                error={!!fieldState.error}
                helperText={fieldState.error?.message ?? "Mínimo de 10 caracteres."}
                disabled={isSubmitting}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          edge="end"
                          aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                          onClick={() => setShowPassword((v) => !v)}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />
          <Controller
            name="confirmPassword"
            control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                label="Confirmar senha"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                disabled={isSubmitting}
              />
            )}
          />

          <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <CircularProgress size={16} color="inherit" sx={{ mr: 1 }} /> Criando…
              </>
            ) : (
              "Criar conta"
            )}
          </Button>
        </Stack>

        <Typography variant="body2" sx={{ mt: 3 }}>
          Já tem conta?{" "}
          <Link component={RouterLink} to="/login">
            Entrar
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}
