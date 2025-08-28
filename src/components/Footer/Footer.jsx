import React, { useState } from "react";
import {
  Button,
  Divider,
  Grid,
  InputAdornment,
  Link,
  TextField,
  Typography,
  Box,
  Paper,
} from "@mui/material";

import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import YouTubeIcon from "@mui/icons-material/YouTube";
import SubmitResultSnackbar from "../subComponents/SubmitResultSnackBar";
import useFirestore from "../../hooks/useFirestore";

const socialLinks = [
  {
    icon: <FacebookIcon fontSize="large" />,
    url: "https://facebook.astroxtechnologies.com/",
    label: "Facebook",
  },
  {
    icon: <InstagramIcon fontSize="large" />,
    url: "https://instagram.astroxtechnologies.com",
    label: "Instagram",
  },
  {
    icon: <WhatsAppIcon fontSize="large" />,
    url: "https://whatsapp.astroxtechnologies.com",
    label: "WhatsApp",
  },
  {
    icon: <YouTubeIcon fontSize="large" />,
    url: "https://youtube.astroxtechnologies.com",
    label: "YouTube",
  },
];

const Footer = () => {
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [email, setEmail] = useState("");
  const { addEmail, isLoading } = useFirestore();

  const handleChange = (ev) => {
    setEmail(ev.target.value);
  };
  const handleSubmitEmail = () => {
    addEmail({ newsletterEmail: email }).then(() => setOpenSnackbar(true));
  };

  return (
    <Box
      sx={{
        width: "100%",
        bgcolor: "#800080",
        color: "white",
        pt: 4,
        pb: 1, 
        px: { xs: 2, md: 6 }, 
        boxShadow: 3,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
      }}
      component={Paper}
      elevation={6}
    >
      <Grid container spacing={2}> 
        {/* Sections & Info */}
        <Grid item xs={12} md={6}>
          <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600 }}>
            Sections
          </Typography>
          <Divider sx={{ mb: 1.5, bgcolor: "rgba(255,255,255,0.2)" }} />
          {[
            { label: "Home", href: "#home" },
            { label: "Testimonials", href: "#testimonials" },
            { label: "Services", href: "#services" },
            { label: "About Us", href: "#about-us" },
            { label: "Contact Us", href: "#contact-us" },
          ].map((item) => (
            <Link
              key={item.label}
              color="inherit"
              href={item.href}
              underline="hover"
              sx={{
                display: "block",
                mb: 0.5,
                "&:hover": { color: "#ffd700" },
              }}
            >
              <Typography variant="body2">{item.label}</Typography>
            </Link>
          ))}
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600 }}>
            Info
          </Typography>
          <Divider sx={{ mb: 1.5, bgcolor: "rgba(255,255,255,0.2)" }} />
          {[
            { label: "Web Development", href: "#web-dev" },
            { label: "Video Editing", href: "#video-edit" },
            { label: "Get A Free Website", href: "#offer-card" },
          ].map((item) => (
            <Link
              key={item.label}
              color="inherit"
              href={item.href}
              underline="hover"
              sx={{
                display: "block",
                mb: 0.5, 
                "&:hover": { color: "#ffd700" },
              }}
            >
              <Typography variant="body2">{item.label}</Typography>
            </Link>
          ))}
        </Grid>
      </Grid>

      {/* Newsletter Section */}
      <Box sx={{ mt: 3, mb: 2, textAlign: "center" }}> 
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          Subscribe to our Newsletter!
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 1.5, 
            flexWrap: "wrap",
          }}
        >
          <TextField
            id="email"
            variant="filled"
            placeholder="Enter your Email"
            sx={{
              bgcolor: "white",
              borderRadius: 2,
              maxWidth: 220, 
              input: { color: "#2c5364", fontSize: "0.95rem" },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MailOutlinedIcon color="primary" />
                </InputAdornment>
              ),
            }}
            value={email}
            onChange={handleChange}
          />
          <Button
            variant="contained"
            sx={{
              bgcolor: "#ffd700",
              color: "#2c5364",
              fontWeight: 600,
              px: 3, 
              py: 1,
              borderRadius: 2,
              boxShadow: 2,
              "&:hover": {
                bgcolor: "#fff176",
              },
            }}
            disabled={isLoading || !email}
            onClick={handleSubmitEmail}
          >
            {isLoading ? "Subscribing..." : "Subscribe"}
          </Button>
        </Box>
        <SubmitResultSnackbar
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          submitResult={{
            info: "Thanks for Subscribing to our Newsletter!",
            result: "success",
          }}
        />
      </Box>

      {/* Social Media links */}
      <Box sx={{ textAlign: "center", mb: 1 }}>
        <Typography variant="body2" sx={{ mb: 0.5 }}>
          Follow Us on:
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          {socialLinks.map((item) => (
            <Link
              key={item.label}
              href={item.url}
              target="_blank"
              color="inherit"
              underline="none"
              sx={{
                "&:hover": {
                  color: "#ffd700",
                },
              }}
              aria-label={item.label}
            >
              {item.icon}
            </Link>
          ))}
        </Box>
      </Box>

      {/* Copyright */}
      <Divider sx={{ mb: 1, bgcolor: "rgba(255,255,255,0.2)" }} />
      <Box sx={{ textAlign: "center" }}>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          © AstroX Technologies {new Date().getFullYear()}
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
