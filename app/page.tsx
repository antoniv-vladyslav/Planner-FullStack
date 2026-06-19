import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations("home");
  const tAuth = await getTranslations("auth");

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 3,
        }}
      >
        <Box>
          <Typography variant="h3" sx={{ fontWeight: 700 }}>
            {t("title")}
          </Typography>
          <Typography sx={{ color: "text.secondary", mt: 1 }}>
            {t("subtitle")}
          </Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button href="/login" variant="contained" size="large">
            {tAuth("signIn")}
          </Button>
          <Button href="/register" variant="outlined" size="large">
            {tAuth("signUp")}
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}
