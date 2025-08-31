
import { Container, Box, Typography, useMediaQuery } from "@mui/material";
import { Link } from "react-router-dom";

import Spices from "../assets/spices.webp";
import Coconuts from "../assets/coconuts.webp";
import Powders from "../assets/powders.webp";
import Dried from "../assets/Dried.webp";

function OurProducts() {
  const isMobile = useMediaQuery("(max-width:768px)");

  const categories = [
    {
      img: Spices,
      title: "Spices",
      subtitle: "Fresh & Organic",
      tab: "Spices, Seeds & Roasted Spices",
    },
    {
      img: Coconuts,
      title: "Coconuts",
      subtitle: "Farm Fresh",
      tab: "Coconut Products",
    },
    {
      img: Powders,
      title: "Powders",
      subtitle: "Finely Ground",
      tab: "Powdered Spices and Grain",
    },
    {
      img: Dried,
      title: "Dried Fruits",
      subtitle: "Healthy Snacks",
      tab: "Dried Fruits and Others",
    },
  ];

  return (
    <div>
      <Container>
        <Typography
          variant="h2"
          sx={{
            display: { xs: "block", md: "block" },
            fontFamily: "Inter, sans-serif",
            fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
            fontWeight: 600,
            color: "#000",
            textAlign: "center",
            mb: { xs: 0, md: 1 },
            mt: { xs: 4, sm: 8, md: 8 },
          }}
        >
          Product{" "}
          <span style={{ color: "oklch(62.7% 0.194 149.214)" }}>Categories</span>
        </Typography>

        <Container
          maxWidth="lg"
          sx={{ pb: 0, maxWidth: "100%", px: { xs: 2, sm: 1, md: 0 } }}
        >
          <Typography
            variant="h2"
            sx={{
              display: { xs: "block", md: "none" },
              fontFamily: "Inter, sans-serif",
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
              fontWeight: 600,
              color: "#000",
              textAlign: "center",
              mb: { xs: 0, md: 1 },
              mt: { xs: 4, sm: 8, md: 8 },
            }}
          >
            Our <span style={{ color: "#0c9ffa" }}>Products</span>
          </Typography>

          <Typography
            variant="body2"
            sx={{
              position: "relative",
              fontSize: { xs: "12px", sm: "14px", md: "20px" },
              fontWeight: 500,
              textAlign: "center",
              width: { xs: "100%", sm: "80%", md: "65%" },
              margin: "0 auto",
              color: "#606060",
              fontFamily: "Inter, sans-serif",
              mt: 1.5,
              zIndex: 1,
            }}
          >
            Discover our diverse range of export-ready products—coconuts, spices,
            pulses, and powders—carefully curated to meet global quality standards
            and taste preferences.
          </Typography>

          <Container maxWidth="lg" sx={{ py: 4, maxWidth: "100%" }}>
            <Box
              sx={{
                display: "flex",
                flexWrap: { xs: "wrap", md: "nowrap" },
                alignItems: "center",
                justifyContent: "center",
                maxWidth: "100%",
                gap: { xs: 2, sm: 4, md: 2 },
              }}
            >
              {categories.map((item, index) => (
                <Link
                  key={index}
                  to="/products"
                  state={{ tab: item.tab }}
                  style={{ textDecoration: "none", width: "100%" }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      borderRadius: "12px",
                      overflow: "hidden",
                      width: "100%",
                      height: "240px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexDirection: "column",
                      mx: "auto",
                      backgroundImage: `url(${item.img})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      "&:before": {
                        content: '""',
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))",
                      },
                      "&:hover": {
                        cursor: "pointer",
                        transform: "scale(1.03)",
                        transition: "all 0.3s ease",
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        position: "relative",
                        color: "#fff",
                        fontSize: { xs: "16px", sm: "20px", md: "28px" },
                        fontWeight: 600,
                        fontFamily: "Inter, sans-serif",
                        textAlign: "center",
                        zIndex: 1,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        position: "relative",
                        color: "#f0f0f0",
                        fontSize: { xs: "12px", sm: "14px", md: "15px" },
                        fontWeight: 300,
                        textAlign: "center",
                        fontFamily: "Inter, sans-serif",
                        mt: 0.5,
                        zIndex: 1,
                      }}
                    >
                      {item.subtitle}
                    </Typography>
                  </Box>
                </Link>
              ))}
            </Box>
          </Container>
        </Container>
      </Container>
    </div>
  );
}

export default OurProducts;
