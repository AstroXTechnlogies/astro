import React, { useEffect, useRef, useState } from "react";
import { Box, Button, Grid, Link, Typography } from "@mui/material";
import { motion } from "motion/react";
import { heroVariant } from "../../utils/motionVariants";
import QuoteForm from "../subComponents/QuoteForm";

const btnVariant = {
  visible: {
    transition: {
      staggerChildren: 0.4,
    },
  },
};

const HeroBody = () => {
  const [pageLoaded, setPageLoaded] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      setPageLoaded(true);
    }, 200);
  }, [rootRef]);
  return (
    <>
      <Grid
        ref={rootRef}
        alignItems={"center"}
        justifyContent={"flex-start"}
        container
        sx={{ flexGrow: 1, position: "relative", zIndex: 10 }}
      >
        <Grid sx={{ pt: 2, px: 3, maxWidth: 600, mt: "-20vh" }}>
          <AnimatedHeader pageLoaded={pageLoaded}>
            <motion.h1
              initial={{ y: -30 }}
              animate={{ y: [ -30, 30, -30 ] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              style={{ marginBottom: 40, fontSize: "2.5rem", fontWeight: 700 }}
            >
              Transforming Ideas into Cutting Edge Solutions
            </motion.h1>
            <Typography
              component={motion.p}
              variants={heroVariant}
              variant="body"
            >
              You have a project? We'll build it. <br /> At Astroxtechnologies,
              we harness the power of technology to create innovative solutions
              that drive success.
            </Typography>
            <Grid
              container
              component={motion.div}
              size={12}
              spacing={3}
              variants={btnVariant}
              sx={{ pt: 5 }}
            >
              <Link
                component={motion.a}
                variants={heroVariant}
                href="#offer-card"
              >
                <Button
                  variant="custom"
                  sx={{
                    color: "#fff",
                    bgcolor: "primary.main",
                    transition: "box-shadow 0.3s, background 0.3s",
                    boxShadow: 2,
                    "&:hover": {
                      bgcolor: "#1976d2", // blue shade
                      boxShadow: "0 0 16px 2px #1976d2",
                    },
                  }}
                >
                  Get A Free Website
                </Button>
              </Link>
              <GetQuoteButton />
            </Grid>
          </AnimatedHeader>
        </Grid>
      </Grid>
    </>
  );
};

export default HeroBody;

const AnimatedHeader = ({ children, pageLoaded, ...props }) => {
  return (
    <Box
      component={motion.div}
      initial="hidden"
      animate={pageLoaded ? "visible" : ""}
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.8,
          },
        },
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

const GetQuoteButton = () => {
  const [openQuoteForm, setOpenQuoteForm] = useState(false);

  const handleOpenQuote = () => {
    setOpenQuoteForm(true);
  };
  return (
    <>
      <Box component={motion.div} variants={heroVariant}>
        <Button
          variant="text"
          onClick={handleOpenQuote}
          sx={{
            color: "primary.main",
            transition: "box-shadow 0.3s, background 0.3s",
            "&:hover": {
              bgcolor: "#e3f2fd", // light blue background
              boxShadow: "0 0 12px 1px #1976d2",
              color: "#1976d2",
            },
          }}
        >
          Get a Quote
        </Button>
      </Box>
      <QuoteForm open={openQuoteForm} setOpen={setOpenQuoteForm} />
    </>
  );
};

// const GetQuoteButton = () => {
//   const [open, setOpen] = useState(false);

//   const handleTooltipClose = () => {
//     setOpen(false);
//   };

//   const handleTooltipOpen = () => {
//     setOpen(true);
//   };
//   return (
//     <ClickAwayListener onClickAway={handleTooltipClose}>
//       <Box component={motion.div} variants={heroVariant}>
//         <Tooltip
//           onClose={handleTooltipClose}
//           open={open}
//           disableFocusListener
//           disableHoverListener
//           title="Coming Soon! 🙂"
//           placement="top"
//           arrow
//           slotProps={{
//             popper: {
//               disablePortal: true,
//             },
//           }}
//         >
//           <Button variant="text" onClick={handleTooltipOpen}>
//             Get a Quote
//           </Button>
//         </Tooltip>
//       </Box>
//     </ClickAwayListener>
//   );
// };
