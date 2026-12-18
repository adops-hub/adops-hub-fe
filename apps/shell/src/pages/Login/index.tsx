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
import AccessTimeOutlined from "@mui/icons-material/AccessTimeOutlined";
import GppMaybeOutlined from "@mui/icons-material/GppMaybeOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Link as RouterLink, Navigate, useSearchParams } from "react-router";
import { problemOf, statusOf, useAuthStore } from "@adops/shared";
import AuthLayout from "../../components/AuthLayout";
import { loginSchema, type LoginForm } from "./schema";

/** Só aceita caminhos internos, para não virar redirecionamento aberto. */
const safeRedirect = (value: string | null) =>
  value &&
  value.startsWith("/") &&
  !value.startsWith("//") &&
  !value.startsWith("/login")
    ? value
    : "/dashboard";

function errorMessage(error: unknown) {
  const status = statusOf(error);
  if (status === 401) return "E-mail ou senha incorretos.";
  if (status === 400) {
    return (
      problemOf(error)?.errors?.[0]?.message ?? "Verifique os dados informados."
    );
  }
  return "Não foi possível entrar agora. Tente novamente.";
}

export default function LoginPage() {
  const [params] = useSearchParams();
  const voltar = safeRedirect(params.get("voltar"));
  const status = useAuthStore((s) => s.status);
  const endedReason = useAuthStore((s) => s.endedReason);
  const login = useAuthStore((s) => s.login);

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setError: setFieldError,
    formState: { isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  if (status === "authenticated") return <Navigate to={voltar} replace />;

  const onSubmit = handleSubmit(async ({ email, password }) => {
    setError(null);
    try {
      await login(email.trim(), password); // ao autenticar, o <Navigate> acima redireciona
    } catch (err) {
      // 400 do backend traz erros por campo; o resto vira alerta geral.
      const fields = statusOf(err) === 400 ? problemOf(err)?.errors : undefined;
      const mapped = (fields ?? []).filter(
        (f): f is typeof f & { field: keyof LoginForm } =>
          f.field in loginSchema.shape,
      );
      if (mapped.length) {
        mapped.forEach((f) => setFieldError(f.field, { message: f.message }));
      } else {
        setError(errorMessage(err));
      }
    }
  });

  return (
    <AuthLayout>
        <Box component="form" noValidate onSubmit={onSubmit}>
          <Typography variant="h3" component="h1" gutterBottom>
            Entrar
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Use o e-mail da sua agência.
          </Typography>

          <Stack spacing={2.5}>
            {endedReason === "expired" && !error && (
              <Alert
                severity="warning"
                icon={<AccessTimeOutlined fontSize="small" />}
              >
                Sua sessão expirou. Entre novamente.
              </Alert>
            )}
            {endedReason === "security" && !error && (
              <Alert
                severity="error"
                icon={<GppMaybeOutlined fontSize="small" />}
              >
                Sua sessão foi encerrada por segurança. Entre novamente.
              </Alert>
            )}
            {error && (
              <Alert severity="error" role="alert">
                {error}
              </Alert>
            )}

            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  label="E-mail"
                  type="email"
                  autoComplete="username"
                  autoFocus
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
                  autoComplete="current-password"
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                  disabled={isSubmitting}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            edge="end"
                            aria-label={
                              showPassword ? "Ocultar senha" : "Mostrar senha"
                            }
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

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <CircularProgress size={16} color="inherit" sx={{ mr: 1 }} />{" "}
                  Entrando…
                </>
              ) : (
                "Entrar"
              )}
            </Button>
          </Stack>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mt: 3 }}
          >
            Depois de entrar, você volta para a página em que estava.
          </Typography>
          <Typography variant="body2" sx={{ mt: 3 }}>
            Ainda não tem conta?{" "}
            <Link component={RouterLink} to="/cadastro">
              Criar conta da agência
            </Link>
          </Typography>
        </Box>
    </AuthLayout>
  );
}
