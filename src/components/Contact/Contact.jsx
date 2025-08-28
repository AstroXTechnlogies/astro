import React, { useState } from "react";
import {
  Button,
  Grid,
  IconButton,
  InputAdornment,
  Snackbar,
  TextField,
  Typography,
  Paper,
  CircularProgress,
  Fade,
  Zoom,
} from "@mui/material";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

import useFirestore from "../../hooks/useFirestore";
import SubmitResultSnackbar from "../subComponents/SubmitResultSnackBar";

const Contact = ({
  onSubmit = () => {},
  isLoading = false,
  metaData: { header, subHeader, cta, pathName } = {
    header: "",
    subHeader: "",
    cta: "",
    pathName: "contact-us",
  },
  standalone = true,
  children,
}) => {
  const [error, setError] = useState(false);
  const [formData, setFormData] = useState({
    fName: { data: "", error: false },
    lName: { data: "", error: false },
    phoneNo: { data: "", error: false },
    email: { data: "", error: false },
    message: { data: "", error: false },
  });
  const [submitResult, setSubmitResult] = useState({ info: "", result: "" });
  const [openAlert, setOpenAlert] = useState(false);
  const [openClipboard, setOpenClipboard] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const { isLoading: standaloneLoading, addContact } = useFirestore();

  const handleCloseClipboard = () => setOpenClipboard(false);

  const handleDataChange = (el, ev) => {
    setFormData((prev) => ({
      ...prev,
      [el]: { data: ev.target.value, error: false },
    }));
  };

  const handleOpenAlert = () => {
    setOpenAlert(true);
  };

  const handleUploadData = () => {
    const fName = formData.fName["data"];
    const lName = formData.lName["data"];
    const phoneNo = formData.phoneNo["data"];
    const email = formData.email["data"];
    const message = formData.message["data"];

    addContact({ fName, lName, phoneNo, email, message }).then((result) => {
      if (result == "success") {
        setSubmitResult({
          info: "Information Successfully uploaded!!",
          result,
        });
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2500);
        handleOpenAlert();
        return;
      }
      if (result == "error") {
        setSubmitResult({
          info: "Sorry something went wrong!",
          result,
        });
        handleOpenAlert();
        return;
      }
    });
  };

  const handleSubmitData = () => {
    setError(false);

    const dataKeys = Object.keys(formData);
    const dataObj = Object.values(formData);
    dataKeys.pop();
    dataObj.pop();

    let num = 0;
    let error = false;
    while (num < dataKeys.length) {
      if (dataObj[num].data.length < 1) {
        setFormData((prev) => ({
          ...prev,
          [dataKeys[num]]: { data: "", error: true },
        }));
        error = true;
        setError(true);
        if (standalone) {
          window.location.hash = `#${pathName}`;
          window.location.pathname = "/";
        }
        if (!standalone) {
          document.getElementById(pathName).scrollTo({
            top: 0,
            behavior: "smooth",
          });
        }
        return;
      }
      num++;
    }

    if (error) return;
    onSubmit(formData);
    if (!standalone) return;
    handleUploadData();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: standalone ? "40px 0" : "0",
        // background removed
        background: "none",
      }}
    >
      <Fade in timeout={700}>
        <Paper
          elevation={12}
          sx={{
            borderRadius: 6,
            padding: 6,
            maxWidth: 600,
            width: "100%",
            background: "rgba(255,255,255,0.98)",
            boxShadow: "0 12px 40px 0 rgba(123,47,242,0.18)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative gradient bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              height: "8px",
              width: "100%",
              background: "linear-gradient(90deg, #f357a8 0%, #7b2ff2 100%)",
              borderTopLeftRadius: "24px",
              borderTopRightRadius: "24px",
            }}
          />
          <Grid
            id="contact-us"
            container
            spacing={4}
            sx={{ width: "100%" }}
          >
            <Grid container spacing={1} xs={12}>
              <Grid item xs={12}>
                <Typography variant="h3" sx={{ fontWeight: 700, color: "#7b2ff2", letterSpacing: 1 }}>
                  {standalone ? "Contact Us" : header ? header : "Contact Us"}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="h5" sx={{ color: "#f357a8", mb: 2 }}>
                  {standalone
                    ? "Let's create something amazing together. Fill out the form and we'll get back to you soon!"
                    : subHeader
                    ? subHeader
                    : "Let's create something amazing together. Fill out the form and we'll get back to you soon!"}
                </Typography>
              </Grid>
            </Grid>
            <Grid label="parent-input-form" container spacing={3} xs={12}>
              <Grid container xs={12} spacing={2}>
                {error && (
                  <Grid item sx={{ width: "100%", maxWidth: 416 }}>
                    <Typography color="error" variant="body2">
                      Please fill out all fields before submitting.
                    </Typography>
                  </Grid>
                )}
                <Grid item flex={1} sx={{ maxWidth: 200 }}>
                  <TextField
                    name="first-name"
                    error={formData.fName.error}
                    value={formData.fName.data}
                    onChange={(ev) => handleDataChange("fName", ev)}
                    helperText={formData.fName.error ? "First name required" : "What's your first name?"}
                    variant="filled"
                    label="First Name"
                    sx={{
                      width: "100%",
                      background: "#f3eaff",
                      borderRadius: 2,
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonOutlinedIcon color="secondary" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item flex={1} sx={{ maxWidth: 200 }}>
                  <TextField
                    name="last-name"
                    error={formData.lName.error}
                    value={formData.lName.data}
                    onChange={(ev) => handleDataChange("lName", ev)}
                    helperText={formData.lName.error ? "Last name required" : "And your last name?"}
                    variant="filled"
                    label="Last Name"
                    sx={{
                      width: "100%",
                      background: "#f3eaff",
                      borderRadius: 2,
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonOutlinedIcon color="secondary" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              </Grid>
              <Grid container xs={12}>
                <TextField
                  name="phone-number"
                  error={formData.phoneNo.error}
                  value={formData.phoneNo.data}
                  onChange={(ev) => handleDataChange("phoneNo", ev)}
                  helperText={formData.phoneNo.error ? "Phone number required" : "Your phone number, please"}
                  variant="filled"
                  label="Phone No"
                  sx={{
                    width: "100%",
                    maxWidth: 416,
                    background: "#f3eaff",
                    borderRadius: 2,
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocalPhoneOutlinedIcon color="secondary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid container xs={12}>
                <TextField
                  name="email"
                  error={formData.email.error}
                  value={formData.email.data}
                  onChange={(ev) => handleDataChange("email", ev)}
                  helperText={formData.email.error ? "Email required" : "Where can we reach you?"}
                  variant="filled"
                  label="Email"
                  sx={{
                    width: "100%",
                    maxWidth: 416,
                    background: "#f3eaff",
                    borderRadius: 2,
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <MailOutlinedIcon color="secondary" />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Add Children To extend the Contact Form */}
              {children}
              <Grid container spacing={1} xs={12}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  Anything you want us to know?
                </Typography>
                <TextField
                  name="message"
                  error={formData.message.error}
                  value={formData.message.data}
                  onChange={(ev) => handleDataChange("message", ev)}
                  variant="filled"
                  label="Message"
                  helperText={formData.message.error ? "Message required" : "Share your ideas, questions or feedback!"}
                  sx={{
                    width: "100%",
                    maxWidth: 416,
                    background: "#f3eaff",
                    borderRadius: 2,
                  }}
                  multiline
                  rows={4}
                />
              </Grid>

              <Grid container spacing={2} xs={12}>
                <Grid item xs={12}>
                  <Button
                    variant="contained"
                    color="secondary"
                    fullWidth
                    sx={{
                      width: "100%",
                      maxWidth: 416,
                      fontWeight: 600,
                      letterSpacing: 1,
                      boxShadow: "0 4px 20px rgba(123, 47, 242, 0.15)",
                      background: "linear-gradient(90deg, #f357a8 0%, #7b2ff2 100%)",
                      color: "#fff",
                      transition: "transform 0.2s",
                      "&:hover": {
                        transform: "scale(1.04)",
                        background: "linear-gradient(90deg, #7b2ff2 0%, #f357a8 100%)",
                      },
                    }}
                    onClick={handleSubmitData}
                    disabled={isLoading || standaloneLoading}
                    startIcon={
                      (isLoading || standaloneLoading) ? (
                        <CircularProgress size={20} color="inherit" />
                      ) : null
                    }
                  >
                    {standalone
                      ? "Send Message 🚀"
                      : cta
                      ? cta
                      : "Send Message 🚀"}
                  </Button>
                </Grid>
                <Grid
                  container
                  xs={12}
                  justifyContent={"center"}
                  sx={{ maxWidth: 416, mt: 2 }}
                >
                  <Typography variant="body2">
                    Or call us at{" "}
                    <a
                      href="tel:+2347042830441"
                      style={{ color: "#7b2ff2", textDecoration: "underline", fontWeight: 500 }}
                    >
                      +234-704-283-0441
                    </a>
                    <sup>
                      <IconButton
                        size="small"
                        sx={{ mt: -2 }}
                        onClick={() => {
                          navigator.clipboard
                            .writeText("+2347042830441")
                            .then(() => setOpenClipboard(true));
                        }}
                      >
                        <ContentCopyIcon sx={{ fontSize: 16, color: "#f357a8" }} />
                      </IconButton>
                    </sup>
                  </Typography>
                </Grid>
              </Grid>
            </Grid>

            <Snackbar
              open={openClipboard}
              autoHideDuration={3000}
              message="Copied to Clipboard!"
              anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
              onClose={handleCloseClipboard}
              sx={{ width: 180 }}
            />
            <SubmitResultSnackbar
              submitResult={submitResult}
              open={openAlert}
              setOpen={setOpenAlert}
            />
            <Zoom in={showSuccess}>
              <CheckCircleOutlineIcon
                color="success"
                sx={{
                  position: "absolute",
                  top: 28,
                  right: 28,
                  fontSize: 56,
                  zIndex: 10,
                  transition: "all 0.3s",
                  background: "#fff",
                  borderRadius: "50%",
                  boxShadow: "0 2px 12px rgba(123,47,242,0.15)",
                }}
              />
            </Zoom>
          </Grid>
        </Paper>
      </Fade>
    </div>
  );
};

export default Contact;
