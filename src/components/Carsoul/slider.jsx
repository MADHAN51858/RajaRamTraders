import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Box, Typography, Button, Container } from "@mui/material";
import "../../index.css"; // create a css file for swiper overrides

const items = [
  {
    name: "Delivering New Purest Coconuts",
    image:
      "https://brightlineexports.com/wp-content/uploads/2025/05/Firefly-20250502182825.jpg",
  },
  {
    name: "Fresh Taste With Indian Touch",
    image:
      "https://brightlineexports.com/wp-content/uploads/2025/05/market-display-different-spices-grains-1.jpg",
  },
  {
    name: "Goodness from Indian Soil",
    image:
      "https://brightlineexports.com/wp-content/uploads/2025/05/Firefly-20250502184548.jpg",
  },
];

export default function HeroSlider() {
  return (
    <Swiper
      modules={[EffectFade, Autoplay, Navigation, Pagination]}
      effect="fade"
      autoplay={{ delay: 3000 }}
      navigation
      pagination={{ clickable: true }}
      loop
      style={{ height: "90vh", width: "80vw" }}
    >
      {items.map((item, i) => (
        <SwiperSlide key={i}>
          <Box
            sx={{
              height: "80vh",
              position: "relative",
              borderRadius: 10,
              backgroundImage: `url(${item.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              display: "flex",
              alignItems: "center",
              my: 2,
              color: "white",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                borderRadius: 10,
                bgcolor: "rgba(0,0,0,0.5)",
              }}
            />
            <Container sx={{ position: "relative", zIndex: 1 }}>
              <Box sx={{ maxWidth: { xs: "100%", md: "50%" } }}>
                <Typography variant="h2" fontWeight="bold" gutterBottom>
                  {item.name}
                </Typography>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: "oklch(62.7% 0.194 149.214)",
                    color: "#fff",
                    "&:hover": {
                      backgroundColor: "oklch(57% 0.194 149.214)", // slightly darker on hover
                    },
                  }}
                >
                  Get Started
                </Button>
              </Box>
            </Container>
          </Box>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
