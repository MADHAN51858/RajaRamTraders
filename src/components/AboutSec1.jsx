import React from 'react';
import { Box, Container, Typography } from '@mui/material';

// You'll need to import your background image
import heroBackgroundImage from "../assets/aboutsec1.webp";

const HeroSection1 = () => {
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
          left: -110,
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
              mb  : 2,
              color: '#fff', // Green color matching the design
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              lineHeight: 1.2,
              textAlign: 'left'
            }}
          >
            About Us
          </Typography>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              mb: 4,
              color: '#fff', // Green color matching the design
              fontSize: { xs: '2.5rem', md: '1.5rem' },
              lineHeight: 1.2,
              textAlign: 'left'
            }}
          >
            Purity You Can Trust | Quality You Can Taste
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection1;