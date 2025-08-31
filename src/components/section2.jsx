import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";

// You'll need to import your background image
import heroBackgroundImage from "../assets/sec2.webp";
import { Link } from "react-router-dom";

const HeroSection2 = () => {
  return (
    <Box
      sx={{
        width: "99vw",
        py: 8,
        position: "relative",
        minHeight: 400,
        display: "flex",
        alignItems: "center",
        backgroundImage: `url(${heroBackgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(0,0,0,0.5)",
        }}
      />
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {/* Main Hero Text - Left Aligned */}
        <Box sx={{ maxWidth: 600 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: "bold",
              mb: 4,
              color: "#fff", // Green color matching the design
              fontSize: { xs: "2.5rem", md: "3.5rem" },
              lineHeight: 1.2,
              textAlign: "left",
            }}
          >
            No hidden
            <br />
            charges. Know
            <br />
            before you order
          </Typography>
          <Link to="/contactUs">
            <Button
              variant="contained"
              size="large"
              sx={{
                backgroundColor: "oklch(62.7% 0.194 149.214)",
                "&:hover": {
                  backgroundColor: "oklch(62.7% 0.194 149.214 / 0.85)", // slightly dim on hover
                },
              }}
            >
              Get In Touch
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection2;
