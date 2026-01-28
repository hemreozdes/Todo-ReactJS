import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import checked from '../images/checked.png';
import Box from '@mui/material/Box';

export default function Navbar() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar variant="dense">
            <img style={{ width: "30px", height:"30px" }} src={checked}/>
          <Typography sx={{ ml:"15px" }} variant="h6" color="inherit" component="div">
            My Todo
          </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
