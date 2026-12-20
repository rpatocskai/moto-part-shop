import { Button, Container, Typography } from '@mui/material';

function App() {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Motoralkatrész Webshop
      </Typography>
      <Button variant="contained" color="primary">
        Alkatrészek böngészése
      </Button>
    </Container>
  );
}

export default App;
