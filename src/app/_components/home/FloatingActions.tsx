'use client';

import { useEffect, useState } from 'react';
import { Box, Fab, Zoom, Collapse } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import CallIcon from '@mui/icons-material/Call';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';

const PHONE_NUMBER = '+919090434376';
const WHATSAPP_NUMBER = '919090434376';
const WHATSAPP_MESSAGE = 'Hi, I want to book a studio slot.';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 350);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    window.open(url, '_blank');
    setOpen(false);
  };

  const makeCall = () => {
    window.location.href = `tel:${PHONE_NUMBER}`;
    setOpen(false);
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        right: { xs: 16, sm: 28 },
        bottom: { xs: 20, sm: 28 },
        zIndex: 1300,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Scroll to top (UNCHANGED) */}
      <Zoom in={showTop}>
        <Fab
          size="medium"
          color="primary"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          sx={{
            mb: 2,
            border: '2px solid #E59A27',
            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
          }}
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Zoom>

      {/* Expandable actions */}
      <Collapse in={open} orientation="vertical">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1.2,
            mb: 1.2,
          }}
        >
          {/* Call */}
          <Fab
            size="medium"
            onClick={makeCall}
            aria-label="Call us"
            sx={{
              bgcolor: '#E59A27',
              color: '#161616',
              boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
              '&:hover': { bgcolor: '#F0AA3E' },
            }}
          >
            <CallIcon />
          </Fab>

          {/* WhatsApp */}
          <Fab
            size="medium"
            onClick={openWhatsApp}
            aria-label="Chat on WhatsApp"
            sx={{
              bgcolor: '#25D366',
              color: '#fff',
              boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
              '&:hover': { bgcolor: '#1EBE5D' },
            }}
          >
            <WhatsAppIcon />
          </Fab>
        </Box>
      </Collapse>

      {/* Toggle FAB */}
      <Fab
        size="medium"
        aria-label="Open contact actions"
        onClick={() => setOpen((prev) => !prev)}
        sx={{
          bgcolor: '#161616',
          color: '#E59A27',
          border: '2px solid #E59A27',
          boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
          '&:hover': { bgcolor: '#000' },
        }}
      >
        {open ? <CloseIcon /> : <AddIcon />}
      </Fab>
    </Box>
  );
}
