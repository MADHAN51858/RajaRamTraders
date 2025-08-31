// import React from "react";
// import { Box, Grid, Paper, Typography, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
// import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// const MissionVision = () => {
//   const listItemSx = {
//     minWidth: "32px", // overrides MUI default 56px
//     color: "oklch(62.7% 0.194 149.214)" // green check
//   };

//   return (
//     <Box sx={{ py: 8, px: { xs: 2, md: 8 }, backgroundColor: "white" }}>
//       {/* Title */}
//       <Box textAlign="center" mb={6}>
//         <Typography variant="h3" fontWeight="bold">
//           Our <span style={{ color: "oklch(62.7% 0.194 149.214)" }}>Mission</span> &{" "}
//           <span style={{ color: "oklch(62.7% 0.194 149.214)" }}>Vision</span>
//         </Typography>
//         <Box
//           sx={{
//             width: "80px",
//             height: "3px",
//             backgroundColor: "oklch(62.7% 0.194 149.214)",
//             mx: "auto",
//             mt: 1
//           }}
//         />
//       </Box>

//       {/* Mission and Vision cards */}
//       <Grid container spacing={4} justifyContent="center" alignItems="center" flexWrap={"nowrap"} px={6}>
//         {/* Mission */}
//         <Grid item xs={12} md={6}>
//           <Paper
//             elevation={0}
//             sx={{
//               p:6,
//               borderRadius: 3,
//               border: "1px solid #d4e5d4",
//               backgroundColor: "oklch(97% 0.02 149.214)"
//             }}
//           >
//             <Typography variant="h5" fontWeight="600" gutterBottom>
//               Our <span style={{ color: "oklch(62.7% 0.194 149.214)" }}>Mission</span>
//             </Typography>
//             <Typography variant="body1" paragraph>
//               Our mission is to be a trusted global supplier of Indian agricultural
//               products by maintaining uncompromising standards in quality, purity,
//               and ethical sourcing, while delivering a seamless and personalized
//               experience for every client.
//             </Typography>

//             <Typography variant="subtitle1" fontWeight="600" gutterBottom>
//               We are committed to:
//             </Typography>
//             <List>
//               {[
//                 "Delivering our authentic Indian products that retain their natural value through careful sourcing, hygienic processing, and certified handling.",
//                 "Empowering farmers and supporting sustainable agriculture by building long-term relationships with producers and investing in fair practices.",
//                 "Providing clients with tailored export solutions that ensure efficiency, consistency, and compliance with international standards."
//               ].map((text, index) => (
//                 <ListItem key={index} sx={{ alignItems: "flex-start" }}>
//                   <ListItemIcon sx={listItemSx}>
//                     <CheckCircleIcon />
//                   </ListItemIcon>
//                   <ListItemText primary={text} />
//                 </ListItem>
//               ))}
//             </List>
//           </Paper>
//         </Grid>

//         {/* Vision */}
//         <Grid item xs={12} md={6}>
//           <Paper
//             elevation={0}
//             sx={{
//               p: 6,
//               borderRadius: 3,
//               border: "1px solid #d4e5d4",
//               backgroundColor: "oklch(97% 0.02 149.214)"
//             }}
//           >
//             <Typography variant="h5" fontWeight="600" gutterBottom>
//               Our <span style={{ color: "oklch(62.7% 0.194 149.214)" }}>Vision</span>
//             </Typography>
//             <Typography variant="body1" paragraph>
//               Our vision is to be a globally recognized export partner, celebrated for
//               integrity, reliability, and superior product quality — setting new
//               benchmarks in the international trade of Indian agricultural goods through
//               consistent excellence, and customer-centric practices.
//             </Typography>

//             <Typography variant="subtitle1" fontWeight="600" gutterBottom>
//               We are committed to:
//             </Typography>
//             <List>
//               {[
//                 "Committed to building long-term, reliable relationships with international clients and distributors through trust, transparency, quality service, and consistent product excellence.",
//                 "Enhancing the global reputation of Indian agricultural products through quality, integrity, innovation, and reliable export partnerships that build lasting international trust.",
//                 "Consistently investing in advanced technology, robust quality systems, and sustainable practices to ensure long-term growth and global competitiveness."
//               ].map((text, index) => (
//                 <ListItem key={index} sx={{ alignItems: "flex-start" }}>
//                   <ListItemIcon sx={listItemSx}>
//                     <CheckCircleIcon />
//                   </ListItemIcon>
//                   <ListItemText primary={text} />
//                 </ListItem>
//               ))}
//             </List>
//           </Paper>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// };

// export default MissionVision;









import React from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const MissionVision = () => {
  const listItemSx = {
    minWidth: "32px", // overrides MUI default 56px
    color: "oklch(62.7% 0.194 149.214)",
    transition: "all 0.3s ease",
    "&:hover": {
      color: "oklch(70% 0.25 149.214)", // slightly brighter green
      transform: "scale(1.1)",
    },
  };

  const cardSx = {
    p: 6,
    borderRadius: 3,
    border: "1px solid #d4e5d4",
    backgroundColor: "oklch(97% 0.02 149.214)",
    transition: "all 0.35s ease",
    "&:hover": {
      transform: "translateY(-6px) scale(1.02)",
      boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
      borderColor: "oklch(62.7% 0.194 149.214)",
    },
  };

  return (
    <Box sx={{ py: 8, px: { xs: 2, md: 8 }, backgroundColor: "white" }}>
      {/* Title */}
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" fontWeight="bold">
          Our <span style={{ color: "oklch(62.7% 0.194 149.214)" }}>Mission</span> &{" "}
          <span style={{ color: "oklch(62.7% 0.194 149.214)" }}>Vision</span>
        </Typography>
        <Box
          sx={{
            width: "80px",
            height: "3px",
            backgroundColor: "oklch(62.7% 0.194 149.214)",
            mx: "auto",
            mt: 1,
            borderRadius: 2,
          }}
        />
      </Box>

      {/* Mission and Vision cards */}
      <Grid
        container
        spacing={4}
        justifyContent="center"
        alignItems="stretch"
        flexWrap={"nowrap"}
        px={6}
      >
        {/* Mission */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={cardSx}>
            <Typography variant="h5" fontWeight="600" gutterBottom>
              Our <span style={{ color: "oklch(62.7% 0.194 149.214)" }}>Mission</span>
            </Typography>
            <Typography variant="body1" paragraph>
              Our mission is to be a trusted global supplier of Indian agricultural
              products by maintaining uncompromising standards in quality, purity,
              and ethical sourcing, while delivering a seamless and personalized
              experience for every client.
            </Typography>

            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
              We are committed to:
            </Typography>
            <List>
              {[
                "Delivering our authentic Indian products that retain their natural value through careful sourcing, hygienic processing, and certified handling.",
                "Empowering farmers and supporting sustainable agriculture by building long-term relationships with producers and investing in fair practices.",
                "Providing clients with tailored export solutions that ensure efficiency, consistency, and compliance with international standards.",
              ].map((text, index) => (
                <ListItem key={index} sx={{ alignItems: "flex-start" }}>
                  <ListItemIcon sx={listItemSx}>
                    <CheckCircleIcon />
                  </ListItemIcon>
                  <ListItemText primary={text} />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Vision */}
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={cardSx}>
            <Typography variant="h5" fontWeight="600" gutterBottom>
              Our <span style={{ color: "oklch(62.7% 0.194 149.214)" }}>Vision</span>
            </Typography>
            <Typography variant="body1" paragraph>
              Our vision is to be a globally recognized export partner, celebrated for
              integrity, reliability, and superior product quality — setting new
              benchmarks in the international trade of Indian agricultural goods through
              consistent excellence, and customer-centric practices.
            </Typography>

            <Typography variant="subtitle1" fontWeight="600" gutterBottom>
              We are committed to:
            </Typography>
            <List>
              {[
                "Committed to building long-term, reliable relationships with international clients and distributors through trust, transparency, quality service, and consistent product excellence.",
                "Enhancing the global reputation of Indian agricultural products through quality, integrity, innovation, and reliable export partnerships that build lasting international trust.",
                "Consistently investing in advanced technology, robust quality systems, and sustainable practices to ensure long-term growth and global competitiveness.",
              ].map((text, index) => (
                <ListItem key={index} sx={{ alignItems: "flex-start" }}>
                  <ListItemIcon sx={listItemSx}>
                    <CheckCircleIcon />
                  </ListItemIcon>
                  <ListItemText primary={text} />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default MissionVision;
