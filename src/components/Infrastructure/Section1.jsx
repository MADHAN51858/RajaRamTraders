

import React from 'react';
import { Box, Container, Typography } from '@mui/material';

// Import background image
import heroBackgroundImage from "../../assets/Infra.webp";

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
        backgroundImage: `url(${heroBackgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        overflow: "hidden",

        // overlay with ::before
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)", // Light black overlay
          zIndex: 1,
        },
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 2, // stays above overlay
          height: '100%',
          display: 'flex',
          left: { xs: 0, md: -110 },
          flexDirection: 'column',
          justifyContent: 'center'
        }}
      >
        {/* Main Hero Text */}
        <Box sx={{ maxWidth: 600 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 'bold',
              mb: 2,
              color: '#fff',
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              lineHeight: 1.2,
              textAlign: 'left'
            }}
          >
            Infrastructure
          </Typography>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 'bold',
              mb: 4,
              color: '#fff',
              fontSize: { xs: '1.5rem', md: '1.5rem' },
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

export default HeroSection;
