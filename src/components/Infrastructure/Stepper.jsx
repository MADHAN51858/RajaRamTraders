// // src/components/Infrastructure/ProcessTimeline.jsx
// import React from "react";
// import {
//   Box,
//   Grid,
//   Typography,
//   Card,
//   CardContent,
//   useTheme,
// } from "@mui/material";
// import AgricultureIcon from "@mui/icons-material/Agriculture";
// import ScienceIcon from "@mui/icons-material/Science";
// import InventoryIcon from "@mui/icons-material/Inventory";
// import FactoryIcon from "@mui/icons-material/Factory";
// import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
// import LocalShippingIcon from "@mui/icons-material/LocalShipping";

// const steps = [
//   { title: "Direct Farm Sourcing", icon: <AgricultureIcon fontSize="large" /> },
//   { title: "Lab & Compliance", icon: <ScienceIcon fontSize="large" /> },
//   { title: "Factory Processing", icon: <FactoryIcon fontSize="large" /> },
//   { title: "Packaging", icon: <InventoryIcon fontSize="large" /> },
//   { title: "Random Quality check", icon: <CheckCircleOutlineIcon fontSize="large" /> },
//   { title: "Logistics Dispatch", icon: <LocalShippingIcon fontSize="large" /> },
// ];

// const ProcessTimeline = () => {
//   const theme = useTheme();

//   return (
//     <Box
//       sx={{
//         py: 10,
//         px: { xs: 2, md: 8 },
//         position: "relative",
//         backgroundColor: "#fdfdfd",
//       }}
//     >
//       {/* Title */}
//       <Typography
//         variant="h4"
//         align="center"
//         fontWeight={700}
//         sx={{ color: "#014421", mb: 6 }}
//       >
//         Infrastructure
//       </Typography>

//       {/* Timeline */}
//       <Grid container spacing={6} justifyContent="center" alignItems="center">
//         {steps.map((step, index) => (
//           <Grid
//             item
//             xs={12}
//             md={5}
//             key={index}
//             sx={{
//               display: "flex",
//               justifyContent: index % 2 === 0 ? "flex-start" : "flex-end",
//             }}
//           >
//             <Card
//               sx={{
//                 backgroundColor: "#014421",
//                 color: "#fff",
//                 borderRadius: 2,
//                 minWidth: "220px",
//                 maxWidth: "260px",
//                 textAlign: "center",
//                 boxShadow: "0px 6px 16px rgba(0,0,0,0.25)",
//               }}
//             >
//               <CardContent>
//                 <Box sx={{ fontSize: 50, mb: 1, color: "#b7ff00" }}>
//                   {step.icon}
//                 </Box>
//                 <Typography variant="h6" fontWeight={600}>
//                   {step.title}
//                 </Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>

//       {/* Vertical Line */}
//       <Box
//         sx={{
//           position: "absolute",
//           top: "20%",
//           left: "50%",
//           transform: "translateX(-50%)",
//           width: "4px",
//           height: "60%",
//           backgroundColor: "#014421",
//           zIndex: 0,
//         }}
//       />
//     </Box>
//   );
// };

// export default ProcessTimeline;




// src/components/Infrastructure/ProcessTimeline.jsx
import React from "react";
import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  useTheme,
} from "@mui/material";
import AgricultureIcon from "@mui/icons-material/Agriculture";
import ScienceIcon from "@mui/icons-material/Science";
import InventoryIcon from "@mui/icons-material/Inventory";
import FactoryIcon from "@mui/icons-material/Factory";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

const steps = [
  { title: "Direct Farm Sourcing", icon: <AgricultureIcon fontSize="large" /> },
  { title: "Lab & Compliance", icon: <ScienceIcon fontSize="large" /> },
  { title: "Factory Processing", icon: <FactoryIcon fontSize="large" /> },
  { title: "Packaging", icon: <InventoryIcon fontSize="large" /> },
  {
    title: "Random Quality Check",
    icon: <CheckCircleOutlineIcon fontSize="large" />,
  },
  { title: "Logistics Dispatch", icon: <LocalShippingIcon fontSize="large" /> },
];

const ProcessTimeline = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: 2,
        px: { xs: 2, md: 1 },
        position: "relative",
        backgroundColor: "#fdfdfd",
      }}
    >

      {/* Timeline */}
      <Grid container spacing={4} justifyContent="center" alignItems="center" flexDirection={"column"}>
        {steps.map((step, index) => (
          <Grid item xs={12} md={6} key={index} sx={{ position: "relative" }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                right: index % 2 === 0 ? "148px" : "-130px",
                justifyContent: index % 2 === 0 ? "flex-end" : "flex-start",
                position: "relative",
              }}
            >
              {/* Connector circle */}
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: index % 2 === 0 ? "100%" : "-15px",
                  transform: "translateY(-50%)",
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  backgroundColor: "#014421",
                  border: "4px solid #b7ff00",
                  zIndex: 2,
                }}
                />

              {/* Card */}
              <Card
                sx={{
                  backgroundColor: "#014421",
                  color: "#fff",
                  borderRadius: 2,
                  minWidth: "240px",
                  maxWidth: "280px",
                  textAlign: "center",
                  boxShadow: "0px 6px 16px rgba(0,0,0,0.25)",
                  p: 2,
                }}
              >
                <CardContent>
                  <Box sx={{ fontSize: 50, mb: 1, color: "#b7ff00" }}>
                    {step.icon}
                  </Box>
                  <Typography variant="h6" fontWeight={600}>
                    {step.title}
                  </Typography>
                </CardContent>
              </Card>
            </Box>
          </Grid>
        ))}
      </Grid>

      {/* Vertical Line */}
      <Box
        sx={{
          position: "absolute",
          top: "5%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "4px",
          height: "90%",
          backgroundColor: "#014421",
          zIndex: 1,
        }}
      />
    </Box>
  );
};

export default ProcessTimeline;
