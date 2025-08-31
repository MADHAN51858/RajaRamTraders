import { Box, Grid, Typography, Card, CardContent } from "@mui/material";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import GroupsIcon from "@mui/icons-material/Groups";
import EmojiNatureIcon from "@mui/icons-material/EmojiNature"; // leaf-like icon
import InventoryIcon from "@mui/icons-material/Inventory";

// Decorative leaf images
import leaf1 from "../../assets/leaf1.webp";
import leaf2 from "../../assets/leaf2.webp";
import leaf3 from "../../assets/leaf3.webp";

const WhyChoose = () => {
  const features = [
    {
      title: "Premium Product Quality",
      desc: "Every batch undergoes strict quality control to meet export-grade standards.",
      icon: <WorkspacePremiumIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Professional Team",
      desc: "A highly qualified team with deep industry knowledge and export experience.",
      icon: <GroupsIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Ethical Sourcing and Transparency",
      desc: "We work directly with certified farmers and cooperatives to ensure authenticity and traceability.",
      icon: <EmojiNatureIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Customized Export Services",
      desc: "From private labeling to packaging and documentation, we offer end-to-end solutions.",
      icon: <InventoryIcon sx={{ fontSize: 40 }} />,
    },
  ];

  return (
    <Box
      sx={{
        position: "relative",
        py: 10,
        px: { xs: 2, md: 8 },
        overflow: "hidden",
        background: "linear-gradient(135deg, #f6fff6, #ffffff)",
      }}
    >
      {/* Decorative leaf images */}
      <Box
        component="img"
        src={leaf1}
        alt="leaf1"
        sx={{
          position: "absolute",
          top: "5%",
          left: "2%",
          width: 80,
          opacity: 0.7,
          zIndex: 0,
        }}
      />
      <Box
        component="img"
        src={leaf2}
        alt="leaf2"
        sx={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: 100,
          opacity: 0.7,
          zIndex: 0,
        }}
      />
      <Box
        component="img"
        src={leaf3}
        alt="leaf3"
        sx={{
          position: "absolute",
          top: "10%",
          right: "15%",
          width: 70,
          opacity: 0.6,
          zIndex: 0,
        }}
      />

      {/* Main Grid */}
      <Grid
        container
        spacing={6}
        alignItems="stretch"
        sx={{
          position: "relative",
          zIndex: 1,
          flexDirection: { xs: "column", md: "row" },
          flexWrap: "nowrap", // ✅ side by side on desktop, stacked on mobile
        }}
      >
        {/* Left Text */}
        <Grid item xs={12} md={6}>
          <Box sx={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <Typography variant="h3" fontWeight="bold" gutterBottom>
              Why Choose{" "}
              <Box component="span" sx={{ color: "green" }}>
                Bright Line Exports?
              </Box>
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Bright Line Exports is not just a supplier — we are your strategic
              partner in sourcing high-quality Indian agricultural products.
              Here’s why international clients trust us:
            </Typography>
          </Box>
        </Grid>

        {/* Right Feature Boxes */}
        <Grid item xs={12} md={6}>
          <Grid container spacing={3} sx={{ height: "100%", flexWrap: "nowrap" }}>
            {features.map((feature, idx) => (
              <Grid item xs={12} sm={6} key={idx}>
                <Card
                  sx={{
                    height: "100%",
                    p: 2,
                    textAlign: "center",
                    border: "1px solid rgba(0,0,0,0.2)",
                    borderRadius: 3,
                    backgroundColor: "rgba(255,255,255,0.85)",
                    boxShadow: "none",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
                      backgroundColor: "white",
                    },
                  }}
                >
                  <CardContent>
                    <Box sx={{ color: "green", mb: 1 }}>{feature.icon}</Box>
                    <Typography variant="h6" fontWeight="bold"  gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default WhyChoose;
