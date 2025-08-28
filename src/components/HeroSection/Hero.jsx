import React, { useRef } from "react";
import { Box, Grid, Typography, useColorScheme } from "@mui/material";
import NavBar from "./NavBar";
import HeroBody from "./HeroBody";
import GlassCard from "../subComponents/GlassCard";
import { motion } from "framer-motion";

import { AnimatePresence, transform, useInView } from "motion/react";
import PCMiniatureWebsite from "../Services/Solutions/PCMiniatureWebsite";

const Hero = () => {
  const { mode } = useColorScheme();

  return (
    <>
      <Grid
        id="home"
        container
        direction="column"
        sx={{
          width: "100%",
          maxWidth: "100vw",
          height: "100vh",
          position: "relative",
          [`${mode == "dark" ? "background" : "bgcolor"}`]: `${
            mode == "dark"
              ? `linear-gradient(
 to bottom,
 #0a0a0a 0%,
    #121212 50%,
    #1a1a1a 100%
)`
              : "background.paper"
          }`,
        }}
      >
        <NavBar />
        <HeroBody />

        {/* Display Card with an offset */}
      </Grid>

      <Grid
        container
        justifyContent={"center"}
        sx={{ mt: "-100px", zIndex: 1, position: "relative" }}
      >
        <Box
          sx={{
            width: "90%",
            minWidth: 360,
            maxWidth: 400,
          }}
        >
          <DataOverlayCard />
        </Box>
      </Grid>
    </>
  );
};

export default Hero;

const DataOverlayCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ scale: 1.05, boxShadow: "0 8px 32px rgba(0,0,0,0.18)" }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ width: "auto", position: "relative" }}
    >
      <GlassCard spacing={false} style={{ width: "100%", position: "relative" }}>
        <PCMiniatureWebsite style={{ transform: "scale(1)" }} />
      </GlassCard>
    </motion.div>
  );
};
