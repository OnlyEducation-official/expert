import { Box, Button, Typography, Divider, Stack } from '@mui/material';
import React from 'react';
import DoneIcon from '@mui/icons-material/Done';

export default function PlanCard() {
  const bulletPointList = [
    {
      id: 1,
      title: 'Dedicated Backlink Building Executive, Shared Marketing Support T...',
      icon: <DoneIcon />,
    },
    {
      id: 2,
      title: 'Basic backlink strategy development and research for your website',
      icon: <DoneIcon />,
    },
    {
      id: 3,
      title: '3 quality backlinks from niche-relevant sites, quarterly updates',
      icon: <DoneIcon />,
    },
    {
      id: 4,
      title: 'Basic backlink performance tracking and analysis',
      icon: <DoneIcon />,
    },
    {
      id: 5,
      title: '1-hour monthly consultation to review link-building progress and...',
      icon: <DoneIcon />,
    },
  ];
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        // alignItems: 'center',
        maxWidth: { xs: 400, md: '100%' },
        paddingInline: 2,
        paddingBlock: 2,
        border: '1px solid #ccc',
        borderRadius: 2,
        gap: 2,
        flexShrink: 1,
        // maxWidth: 500,
        boxShadow: '1px 7px 20px 2px #ededed',
      }}
    >
      {/* <Box sx={{ bgcolor: 'primary.main', borderRadius: '0px 40px 40px 40px' }}> */}
      <Typography
        variant="subtitle1"
        sx={{
          color: '#fff',
          // p: 1,
          // borderRadius: 1,
          bgcolor: 'primary.main',
          textAlign: 'center',
          fontWeight: 600,
          letterSpacing: 1.3,
          textTransform: 'uppercase',
          borderRadius: '0px 40px 40px 40px',
        }}
      >
        Lite
      </Typography>
      {/* </Box> */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <Box>
          <Typography
            component="span"
            variant="body1"
            sx={{ fontWeight: 900, textDecoration: 'line-through' }}
          >
            ₹10,000
          </Typography>
          <Typography
            component="span"
            variant="body2"
            sx={{ color: true ? 'green' : 'yellow', paddingInlineStart: 2, fontWeight: 700 }}
          >
            20% Off
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'end' }}>
          <Typography
            // component="span"
            variant="h2"
            sx={{
              fontWeight: 900,
              marginInlineEnd: { xs: 1 },
              fontSize: 'clamp(26px, 1.4vw, 33px)',
            }}
          >
            ₹19,0000
          </Typography>
          <Typography variant="body1">/month</Typography>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button
          sx={{
            paddingInline: 2.4,
            paddingBlock: 1.2,
            borderRadius: 1.8,
            typography: 'body1',
            color: 'common.white',
            bgcolor: 'primary.main',
            width: 'fit-content',
            fontWeight: 600,
            textTransform: 'capitalize',
            // maxWidth: 250,
            // marginInline: 'auto',
            // ':hover': {
            //   bgcolor: 'common.white',
            //   color: 'primary.main',
            // },
          }}
        >
          Get Quote
        </Button>
      </Box>

      <Divider
        sx={{
          width: '100%',
          borderBottomWidth: 2,
          borderBottomStyle: 'dashed',
          borderColor: 'primary.main',
        }}
      />

      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
        Small Business
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 1 }}>
        {bulletPointList.map((item) => (
          <Box
            key={item.id}
            sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-start' }}
          >
            <DoneIcon
              fontSize="medium"
              sx={{
                verticalAlign: 'middle',
                mr: 1,
                mt: 1,
                bgcolor: 'primary.main',
                color: 'common.white',
                borderRadius: '50%',
                p: 0.3,
              }}
            />
            <Typography
              component="span"
              variant="subtitle2"
              sx={{
                fontWeight: 500,
                textAlign: 'start',
                fontSize: 'clamp(12px, 1.4vw, 14px)',
                // fontWeight: 400,
                lineHeight: 1.3,
              }}
            >
              {item.title}
            </Typography>
          </Box>
        ))}
        {/* <Box>
          <DoneIcon
            fontSize="large"
            sx={{
              verticalAlign: 'middle',
              mr: 1,
              bgcolor: 'primary.main',
              color: 'common.white',
              borderRadius: '50%',
              p: 0.3,
            }}
          />
          <Typography component="span" variant="subtitle2" sx={{ fontWeight: 600 }}>
            5 Projects
          </Typography>
        </Box> */}
      </Box>
      <Box>
        <Button
          variant="outlined"
          sx={{
            bgcolor: 'primary.main',
            color: 'common.white',
            paddingInline: 2.4,
            paddingBlock: 1.2,
            borderRadius: 1.8,
            width: 'fit-content',
            letterSpacing: 1,
            ':hover': {
              bgcolor: 'common.white',
              color: 'primary.main',
            },
          }}
        >
          View Details
        </Button>
      </Box>
    </Box>
  );
}
