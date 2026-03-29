//material ui
import MainContent from './Componnents/mainContent'
import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import './App.css'

function App() {

  return (
<div style={{display:"flex",justifyContent:"center"}}>
  <React.Fragment>
      <CssBaseline />
      <Container maxWidth="xl">
        <MainContent />
      </Container>
    </React.Fragment>

    </div>
  )
}

export default App
