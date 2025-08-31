import { Box, Container, Typography, Grid } from "@mui/material";
import infra1 from "../../assets/infra1.webp";
import infra2 from "../../assets/infra2.webp";
import infra3 from "../../assets/infra3.webp";
import infra4 from "../../assets/infra4.webp";

const InfrastructurePage = () => {
  return (
    <Box sx={{ py: 8, backgroundColor: "#fff", }}>
      <Container maxWidth="lg"
      sx={{
          textAlign: "center",
        }}
        >
        {/* Title */}
        <Typography
          variant="h4"
          align="center"
          sx={{
            fontWeight: "bold",
            mb: 3,
            width: "50%",
            mx: "auto",
            fontSize: "3rem",
            color: "#2e2e2e",
          }}
        >
          How We Ensure{" "}
          <Box component="span" sx={{ color: "green" }}>
            Purity, Quality & Freshness
          </Box>
        </Typography>

        {/* First Paragraph */}
        <Typography
          variant="body1"
          align="center"
          sx={{ mb: 5, lineHeight: 1.8, color: "#444", fontSize: "1.3rem" }}
        >
          At Bright Line, our production process is designed with precision and
          quality at its core. It begins with direct farm sourcing, ensuring we
          work only with trusted agricultural partners. All raw materials undergo
          rigorous lab and compliance checks before entering the factory for
          processing. Inside our facility, products pass through automated
          machinery designed to eliminate dust and impurities, followed by double
          Sortex cleaning using advanced Bühler Sortex machines to achieve
          superior purity. Once cleaned, the products are hygienically packaged,
          then transferred to cold storage to maintain freshness and extend shelf
          life. We also conduct random quality audits to ensure every batch meets
          our high standards. Finally, our streamlined logistics system ensures
          safe, timely delivery across markets. Supporting this process are key
          technologies such as machine cleaning systems, Bühler double Sortex
          technology, and modern cold storage infrastructure—each playing a vital
          role in delivering consistent, export-quality products.
        </Typography>

        {/* First Image Grid */}
        <Grid container spacing={3} justifyContent="center" sx={{ mb: 6, flexWrap:"nowrap"   }}>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src={infra1}
              alt="Infrastructure 1"
              sx={{
                width: "100%",
                height: { xs: 200, sm: 300, md: 350 },
                objectFit: "cover",
                borderRadius: 2,
                boxShadow: 2,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src={infra2}
              alt="Infrastructure 2"
              sx={{
                width: "100%",
                height: { xs: 200, sm: 300, md: 350 },
                objectFit: "cover",
                borderRadius: 2,
                boxShadow: 2,
              }}
            />
          </Grid>
        </Grid>

        {/* Second Paragraph */}
        <Typography
          variant="body1"
          align="center"
          sx={{ mb: 5, lineHeight: 1.8, color: "#444", fontSize: "1.3rem" }}
        >
          Our commitment goes beyond just process efficiency—we focus on
          continuous innovation and customer-centric solutions. By aligning our
          production with regional requirements and evolving market trends, we
          ensure our offerings remain relevant and impactful. Every stage, from
          sourcing to delivery, is guided by stringent quality protocols and
          sustainable practices, reinforcing our reputation as a dependable
          partner in the global supply chain. With a blend of cutting-edge
          technology and human expertise, Bright Line stands for excellence,
          transparency, and trust in every product we deliver.
        </Typography>

        {/* Second Image Grid */}
        <Grid container spacing={3} justifyContent="center" sx={{ mb: 6, flexWrap:"nowrap"   }}>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src={infra3}
              alt="Infrastructure 3"
              sx={{
                width: "40vw",
                height: { xs: 200, sm: 300, md: 350 },
                objectFit: "cover",
                borderRadius: 2,
                boxShadow: 2,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src={infra4}
              alt="Infrastructure 4"
              sx={{
                width: "40vw",
                height: { xs: 200, sm: 300, md: 350 },
                objectFit: "cover",
                borderRadius: 2,
                boxShadow: 2,
              }}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default InfrastructurePage;
