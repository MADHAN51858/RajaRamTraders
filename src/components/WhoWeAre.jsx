// import { Box, Grid, Typography, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";
// import aboutImg1 from '../assets/aboutImg1.webp';

// const AboutSection = () => {
//   return (
//     <Box sx={{ py: 8, px: { xs: 2, md: 20 }, backgroundColor: "#fff" }}>
//       <Grid container  alignItems="center" flexWrap={"nowrap"}>
//         {/* Left Side Image */}
//         <Grid item xs={12} md={5}>
//           <Box
//             component="img"
//             src={aboutImg1} // replace with your image path
//             alt="About BrightLine"
//             sx={{
//               width: "90%",
//               borderRadius: "16px",
//               objectFit: "cover",
//               alignSelf: "center",
//             }}
//           />
//         </Grid>

//         {/* Right Side Content */}
//         <Grid item xs={12} md={7}>
//           <Typography
//             variant="h3"
//             sx={{
//               fontWeight: "bold",
//               mb: 4,
//               "& span": { color: "oklch(62.7% 0.194 149.214)" }, // your green
//             }}
//           >
//             Who <span>We Are?</span>
//           </Typography>

//           <Typography variant="body1" sx={{ mb: 2,fontSize: "1.1rem", color: "text.secondary" }}>
//             At Bright Line Exports, we specialize in delivering premium-quality Indian agricultural
//             products to clients worldwide. Our reputation is built on integrity, consistency, and
//             care for our clients, our products, and our sourcing communities.
//           </Typography>

//           <Typography variant="body1" sx={{ mb: 2,fontSize: "1.1rem", color: "text.secondary" }}>
//             With a highly experienced team and deep-rooted expertise in international trade, we
//             ensure that every product we export meets the highest quality, safety, and traceability
//             standards. Our supply chain is streamlined to provide efficient, reliable, and timely
//             delivery, regardless of scale or destination.
//           </Typography>

//           <Typography variant="body1"  sx={{ mb: 2,fontSize: "1.1rem", color: "text.secondary" }}>
//             We understand that global buyers need more than just products—they need a partner who
//             understands market expectations, compliance, and customer needs. That’s why Bright Line
//             Exports combines agricultural tradition with global business acumen, offering unmatched
//             value through:
//           </Typography>

//           {/* Bullet List */}
//           <List>
//             {[
//               "Client-first approach",
//               "Stringent product quality checks",
//               "Transparent and ethical sourcing",
//               "Customized export solutions",
//               "Years of combined industry experience",
//             ].map((point, idx) => (
//               <ListItem key={idx} sx={{ py: 0 }}>
//                 <ListItemIcon sx={{ minWidth: "32px" }}>
//                   <CheckCircleIcon sx={{ color: "oklch(62.7% 0.194 149.214)"}} />
//                 </ListItemIcon>
//                 <ListItemText primary={point} />
//               </ListItem>
//             ))}
//           </List>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// };

// export default AboutSection;



import { Box, Grid, Typography, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import aboutImg1 from '../assets/aboutImg1.webp';

const AboutSection = () => {
  return (
    <Box sx={{ py: 8, px: { xs: 2, md: 20 }, backgroundColor: "#fff" }}>
      <Grid container alignItems="center" flexWrap={"nowrap"}>
        
        {/* Left Side Image */}
        <Grid item xs={12} md={5}>
          <Box
            component="img"
            src={aboutImg1}
            alt="About BrightLine"
            sx={{
              width: "90%",
              borderRadius: "16px",
              objectFit: "cover",
              alignSelf: "center",
              transition: "transform 0.4s ease, box-shadow 0.4s ease, filter 0.4s ease",
              cursor: "pointer",
              "&:hover": {
                transform: "scale(1.02) translateY(-4px)", // zoom + lift
                boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                filter: "brightness(1.1)",
              },
            }}
          />
        </Grid>

        {/* Right Side Content */}
        <Grid item xs={12} md={7}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              mb: 4,
              "& span": { color: "oklch(62.7% 0.194 149.214)" },
            }}
          >
            Who <span>We Are?</span>
          </Typography>

          <Typography variant="body1" sx={{ mb: 2, fontSize: "1.1rem", color: "text.secondary" }}>
            At Bright Line Exports, we specialize in delivering premium-quality Indian agricultural
            products to clients worldwide. Our reputation is built on integrity, consistency, and
            care for our clients, our products, and our sourcing communities.
          </Typography>

          <Typography variant="body1" sx={{ mb: 2, fontSize: "1.1rem", color: "text.secondary" }}>
            With a highly experienced team and deep-rooted expertise in international trade, we
            ensure that every product we export meets the highest quality, safety, and traceability
            standards. Our supply chain is streamlined to provide efficient, reliable, and timely
            delivery, regardless of scale or destination.
          </Typography>

          <Typography variant="body1" sx={{ mb: 2, fontSize: "1.1rem", color: "text.secondary" }}>
            We understand that global buyers need more than just products—they need a partner who
            understands market expectations, compliance, and customer needs. That’s why Bright Line
            Exports combines agricultural tradition with global business acumen, offering unmatched
            value through:
          </Typography>

          {/* Bullet List */}
          <List>
            {[
              "Client-first approach",
              "Stringent product quality checks",
              "Transparent and ethical sourcing",
              "Customized export solutions",
              "Years of combined industry experience",
            ].map((point, idx) => (
              <ListItem key={idx} sx={{ py: 0 }}>
                <ListItemIcon sx={{ minWidth: "32px" }}>
                  <CheckCircleIcon sx={{ color: "oklch(62.7% 0.194 149.214)" }} />
                </ListItemIcon>
                <ListItemText primary={point} />
              </ListItem>
            ))}
          </List>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AboutSection;
