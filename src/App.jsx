import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import AppHeader from './components/AppHeader';
import WelcomeDialog from './components/WelcomeDialog';

function App() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleOpenDialog = () => {
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };

  return (
    <div>
      <AppHeader />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Привет! Добро пожаловать в наше приложение.
        </Typography>
        <Button variant="contained" onClick={handleOpenDialog}>
          Открыть окно
        </Button>
      </Container>
      <WelcomeDialog open={isDialogOpen} onClose={handleCloseDialog} />
    </div>
  );
}

export default App;