import React from 'react';
import { Box, Container, Typography } from '@mui/material';

// You'll need to import your background image
import heroBackgroundImage from "../assets/wallPaper3.jpeg";

const HeroSection = () => {
  return (
    <Box
      sx={{
        width: '99vw',
        py: 8,
        position: 'relative',
        minHeight: 400,
        display: 'flex',
        alignItems: 'center',
        backgroundImage: `url(${heroBackgroundImage})`, // Replace with your image path
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Container 
        maxWidth="lg" 
        sx={{ 
          position: 'relative', 
          zIndex: 2,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}
      >
        {/* Main Hero Text - Left Aligned */}
        <Box sx={{ maxWidth: 600 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 'bold',
              mb: 4,
              color: '#2e7d32', // Green color matching the design
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              lineHeight: 1.2,
              textAlign: 'left'
            }}
          >
            Exporting<br />
            Quality.<br />
            Building Trust
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;