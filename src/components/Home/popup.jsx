import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  IconButton,
  Alert,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function DiscountFormModal() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });
  const [status, setStatus] = useState("");

  // Show popup after 5 seconds on every page load
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getFormattedDate = () => {
    const now = new Date();
    const pad = (n) => n.toString().padStart(2, "0");
    let hours = now.getHours();
    const minutes = pad(now.getMinutes());
    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;
    return (
      `${pad(now.getDate())}-${pad(now.getMonth() + 1)}-${now.getFullYear()}, ` +
      `${pad(hours)}:${minutes} ${ampm}`
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("⏳ Submitting...");

    const submission = {
      "data[contact-name]": formData.name,
      "data[contact-phone]": formData.phone,
      "data[contact-email]": formData.email,
      "data[submitted_at]": getFormattedDate(),
    };

    try {
      const res = await fetch("https://sheetdb.io/api/v1/vi7g61a9s5pit", {
        method: "POST",
        body: new URLSearchParams(submission),
      });

      if (res.ok) {
        setStatus("✅ Successfully submitted!");
        setFormData({ name: "", phone: "", email: "" });
      } else {
        const data = await res.json();
        throw new Error(data.error || "Submission failed");
      }
    } catch (err) {
      setStatus(`❌ Error: ${err.message}`);
    }
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
      <Box sx={{ display: "flex", alignItems: "center", pr: 2, pt: 1 }}>
        <DialogTitle sx={{ flexGrow: 1, color: "green" }}>
          Please fill out the form
        </DialogTitle>
        <IconButton onClick={() => setOpen(false)} sx={{ color: "green" }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            margin="dense"
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            margin="dense"
            label="Phone Number"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            margin="dense"
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {status && (
            <Box mt={2}>
              <Alert
                severity={
                  status.startsWith("✅")
                    ? "success"
                    : status.startsWith("❌")
                    ? "error"
                    : "info"
                }
                sx={{
                  "&.MuiAlert-root": {
                    backgroundColor: "rgba(0,128,0,0.1)",
                    color: "green",
                  },
                }}
              >
                {status}
              </Alert>
            </Box>
          )}

          <DialogActions sx={{ mt: 2 }}>
            <Button onClick={() => setOpen(false)} sx={{ color: "green" }}>
              Cancel
            </Button>
            <Button
              variant="contained"
              type="submit"
              sx={{
                backgroundColor: "green",
                "&:hover": { backgroundColor: "darkgreen" },
              }}
            >
              Register
            </Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  );
}
