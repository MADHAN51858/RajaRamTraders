
import React from 'react';
import { Box, Container, Grid, Typography, Card, CardContent } from '@mui/material';
import {
  CheckCircleOutline,
  History,
  Settings,
  Public,
  GppGood,
  LocalShipping,
  Translate
} from '@mui/icons-material';

import whyChooseUsImage from '../assets/whyChooseUsImage.webp';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <CheckCircleOutline sx={{ fontSize: 40, color: 'oklch(62.7% 0.194 149.214)' }} />,
      title: 'Top Export Quality',
      description: 'Only premium, tested products leave our facility'
    },
    {
      icon: <History sx={{ fontSize: 40, color: 'oklch(62.7% 0.194 149.214)' }} />,
      title: 'Years of Experience',
      description: 'Led by a team seasoned in international trade.'
    },
    {
      icon: <Settings sx={{ fontSize: 40, color: 'oklch(62.7% 0.194 149.214)' }} />,
      title: 'Customized Export Solutions',
      description: 'Labeling, packaging, documentation.'
    },
    {
      icon: <Public sx={{ fontSize: 40, color: 'oklch(62.7% 0.194 149.214)' }} />,
      title: 'Trusted Globally By Clients',
      description: 'Valued by clients across 5 continents'
    },
    {
      icon: <GppGood sx={{ fontSize: 40, color: 'oklch(62.7% 0.194 149.214)' }} />,
      title: 'Certified Ethical Sourcing',
      description: 'From verified Indian farmers.'
    },
    {
      icon: <LocalShipping sx={{ fontSize: 40, color: 'oklch(62.7% 0.194 149.214)' }} />,
      title: 'Consistent Supply Chain',
      description: 'On-time delivery.'
    }
  ];

  return (
    <Box sx={{ py: 8, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Typography 
          variant="h3" 
          component="h2" 
          align="center" 
          gutterBottom 
          sx={{ 
            fontWeight: 'bold',
            mb: 2
          }}
        >
           Why <span style={{ color: "oklch(62.7% 0.194 149.214)" }}>Choose Us ?</span>
        </Typography>
        
        <Typography 
          variant="h6" 
          component="p" 
          align="center" 
          sx={{ 
            color: 'text.secondary',
            maxWidth: 700,
            mx: 'auto',
            mb: 6
          }}
        >
          Choose us for premium quality, ethical sourcing, and reliable, on-time delivery, 
          ensuring global standards and consistent excellence.
        </Typography>

        <Grid container spacing={4} alignItems="flex-start" flexWrap={{ xs: 'wrap', md: 'nowrap' }}>
          {/* Image Section - Left Side */}
          <Grid item xs={12} md={12}>
            <Box
              component="img"
              src={whyChooseUsImage}
              alt="Why Choose Us"
              sx={{
                maxWidth: '500px', 
                height: 'auto',
                borderRadius: 2,
                boxShadow: 3,
                maxHeight: 500,
                objectFit: 'cover',
                 "&:hover": {
                            cursor: "pointer",
                            transform: "translateY(-6px)",
                            transition: "all 0.3s ease",
                        },
            }}
            />
          </Grid>
          
          {/* Features Section - Right Side */}
          <Grid item xs={12} md={7} sx={{ml: 40}}>
            <Grid container spacing={3}>
              {features.map((feature, index) => (
                  <Grid item xs={12} sm={6} key={index} sx={{ display: 'flex'}}>
                  <Card 
                    sx={{ 
                        display: 'flex',
                        flexDirection: 'column',
                        textAlign: 'left',
                        p: 2,
                        border: 'none',
                        maxWidth: '320px',
                        justifyContent: 'flex-end',
                        mr: 0, 
                      boxShadow: 'none',
                      flexGrow: 1,
                      '&:hover': {
                        bgcolor: 'action.hover',
                        borderRadius: 2
                      }
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Box sx={{ mr: 2, mt: 0.5 }}>
                        {feature.icon}
                      </Box>
                      <Box>
                        <Typography 
                          variant="h6" 
                          component="h3" 
                          sx={{ 
                            fontWeight: 'bold',
                            mb: 1
                          }}
                        >
                          {feature.title}
                        </Typography>
                        <Typography 
                          variant="body1" 
                          color="text.secondary"
                           sx={{ 
                            fontWeight: '500',}}
                        >
                          {feature.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default WhyChooseUs;



