import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          py: 4,
        }}
      >
        {children}
      </Box>
    </Container>
  );
}
