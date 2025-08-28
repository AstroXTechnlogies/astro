import React, { useState } from "react";
import { Avatar, Box, Grid, IconButton, Stack, Typography } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import GlassCard from "../subComponents/GlassCard";
import NeonMist from "../subComponents/NeonMist";

import avatarSrc1 from "../../../assets/imgs/avatarSrc1.jpg";
import avatarSrc2 from "../../../assets/imgs/avatarSrc2.jpg";
import avatarSrc3 from "../../../assets/imgs/avatarSrc3.jpg";
import MotionTranslateUp from "../subComponents/motionComponents/MotionTranslateUp";
import GridMotionViewParent from "../subComponents/motionComponents/GridMotionViewParent";
import { translateVariant } from "../../utils/motionVariants";

const testimonials = [
  {
    name: "CEO of GidiSteel",
    avatar: avatarSrc2,
    text: `AstroXtechnologies is definitely my recommendation if you're looking for a web app that converts.`,
  },
  {
    name: "Proprietress of POMS",
    avatar: avatarSrc3,
    text: `Their work transformed our online presence. What used to be just a website is now one of our biggest growth engine.`,
  },
  {
    name: "CEO of Jayex",
    avatar: avatarSrc1,
    text: `I was a bit skeptical about creating a website, but I'm glad I did, it has increased my visibility & credibility, I 100% reccomend them.`,
  },
  // Add more testimonials as needed
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  const handlePrev = () =>
    setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const handleNext = () =>
    setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <>
      <Box
        id="testimonials"
        sx={{
          width: "100%",
          mt: "-100px",
          pt: "100px",
          position: "relative",
        }}
      >
        <NeonMist />
        <Grid
          container
          spacing={5}
          justifyContent={"center"}
          sx={{ position: "relative", zIndex: 1, px: 3, pt: 10 }}
        >
          <GridMotionViewParent spacing={1}>
            <MotionTranslateUp size={12}>
              <Typography variant="h3">Testimonials</Typography>
            </MotionTranslateUp>
            <MotionTranslateUp size={12}>
              <Typography variant="h2">
                Trusted by Innovators, Creators, and Brands.
              </Typography>
            </MotionTranslateUp>
            <MotionTranslateUp sx={{ pt: 2 }}>
              <Typography variant="body2" color="textDisabled">
                Trusted by teams, founders, and creators worldwide — our work
                delivers results that people remember and talk about.
              </Typography>
            </MotionTranslateUp>
          </GridMotionViewParent>

          <Grid
            container
            direction="column"
            spacing={4}
            size={9}
            sx={{ maxWidth: 320 }}
          >
            <Grid item>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <IconButton onClick={handlePrev}>
                  <ArrowBackIosNewIcon />
                </IconButton>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 50, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -50, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    whileHover={{
                      scale: 1.03,
                      boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
                    }}
                    style={{
                      background: "rgba(255,255,255,0.8)",
                      borderRadius: 16,
                      padding: 24,
                      minWidth: 280,
                      maxWidth: 340,
                      textAlign: "center",
                    }}
                  >
                    <Avatar
                      src={testimonials[index].avatar}
                      sx={{ width: 56, height: 56, mb: 2 }}
                    />
                    <Typography variant="h6">{testimonials[index].name}</Typography>
                    <Typography variant="body1">
                      {testimonials[index].text}
                    </Typography>
                  </motion.div>
                </AnimatePresence>
                <IconButton onClick={handleNext}>
                  <ArrowForwardIosIcon />
                </IconButton>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default Testimonials;

const TestimonialCard = ({ avatarSrc, testimonial, role }) => (
  <GridMotionViewParent>
    <MotionTranslateUp>
      <GlassCard>
        <Stack spacing={2} alignItems={"center"}>
          <Box sx={{ pr: 1 }}>
            <Avatar alt={role} src={avatarSrc} />
          </Box>
          <Grid container flexGrow={1} direction={"column"}>
            <Grid>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {testimonial}
              </Typography>
            </Grid>
          </Grid>
        </Stack>
        <Grid container justifyContent={"flex-end"} sx={{ pt: 1 }}>
          <Typography
            variant="caption"
            color="textSecondary"
            sx={{ fontStyle: "italic" }}
          >
            ~ {role}
          </Typography>
        </Grid>
      </GlassCard>
    </MotionTranslateUp>
  </GridMotionViewParent>
);
