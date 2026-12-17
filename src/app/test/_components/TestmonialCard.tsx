'use client';

import { Box, Chip, Grid, Typography } from '@mui/material';
import React from 'react';
import FaceIcon from '@mui/icons-material/Face';
import Image from 'next/image';
import XIcon from '@mui/icons-material/X';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import CommentIcon from '@mui/icons-material/Comment';
import MessageOutlinedIcon from '@mui/icons-material/MessageOutlined';
import FacebookOutlinedIcon from '@mui/icons-material/FacebookOutlined';
import InstagramIcon from '@mui/icons-material/Instagram';

export interface TestimonialCardProps {
  user: {
    name: string;
    role: string;
    avatar: string;
  };
  social: 'facebook' | 'instagram' | 'twitter';
  text: string;
  likes: string | number;
  comments: string | number;
  //   timestamp: string;
  time: string;
  date: string;
}

export default function TestmonialCard({
  user,
  text,
  likes,
  comments,
  //   timestamp,
  time,
  date,
  social,
}: TestimonialCardProps) {
  const highlightMentions = ({ texts }: { texts: string }) => {
    return (
      <Typography variant="caption" sx={{ fontWeight: 500, lineHeight: 1.15 }}>
        {text.split(/(@\w+)/g).map((part) =>
          part.startsWith('@') ? (
            <Box
              key={part}
              component="span"
              sx={{
                color: 'primary.main',
                fontWeight: 700,
                bgcolor: 'transparent',
                px: 0.5,
                borderRadius: 0.5,
              }}
            >
              {part}
            </Box>
          ) : (
            part
          ),
        )}
      </Typography>
    );
  };
  return (
    <Box
      sx={{
        width: '100%',
        bgcolor: 'white',
        borderRadius: 'clamp(14px, 2vw, 16px)',
        p: 'clamp(12px, 2vw, 20px)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'clamp(10px, 1.5vw, 16px)',
        boxShadow: '0 5px clamp(30px, 6vw, 80px) rgba(40,40,40,0.12)',
      }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box
          sx={{
            display: 'flex',
            gap: 'clamp(8px, 1.5vw, 12px)',
            alignItems: 'center',
          }}
        >
          <Image
            src={user.avatar}
            alt={user.name}
            // width={clampPx(32, 5, 44)}
            // height={clampPx(32, 5, 44)}
            width={35}
            height={35}
            style={{ borderRadius: '50%', objectFit: 'cover' }}
          />

          <Box>
            <Typography
              sx={{
                fontSize: 'clamp(0.75rem, 1.2vw, 0.95rem)',
                fontWeight: 700,
                lineHeight: 1.1,
              }}
            >
              {user.name}
            </Typography>

            <Typography
              sx={{
                fontSize: 'clamp(0.7rem, 1vw, 0.85rem)',
                opacity: 0.55,
              }}
            >
              {user.role}
            </Typography>
          </Box>
        </Box>

        {/* Social Icon */}
        <Box
          sx={{
            // fontSize: 'clamp(22px, 3vw, 30px)',
            // fontSize: 'small',
            lineHeight: 0,
          }}
        >
          {social === 'facebook' && (
            <FacebookOutlinedIcon fontSize="medium" sx={{ color: '#1877F2' }} />
          )}
          {social === 'instagram' && (
            <InstagramIcon
              fontSize="medium"
              // sx={{
              //   bgcolor: 'common.black',
              //   color: 'common.white',
              //   p: 0.2,
              //   // background:
              //   //   'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
              //   // WebkitBackgroundClip: 'text',
              //   // WebkitTextFillColor: 'transparent',
              // }}
            />
          )}
          {social === 'twitter' && <XIcon fontSize="small" sx={{ color: '#000000' }} />}
        </Box>
      </Box>

      {/* Content */}
      <Typography
        sx={{
          fontSize: 'clamp(0.75rem, 1.3vw, 0.95rem)',
          lineHeight: 1.35,
        }}
      >
        {/* {text} */}
        {highlightMentions({ texts: text })}
      </Typography>

      {/* Footer */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box
          sx={{
            display: 'flex',
            gap: 'clamp(8px, 1.2vw, 12px)',
            alignItems: 'center',
          }}
        >
          <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
            <FavoriteBorderIcon
              sx={{ fontSize: 'clamp(16px, 2vw, 20px)', color: 'primary.main' }}
            />
            <Typography sx={{ fontSize: 'clamp(0.65rem, 1vw, 0.8rem)' }}>{likes}</Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
            <MessageOutlinedIcon
              sx={{ fontSize: 'clamp(16px, 2vw, 20px)', color: 'primary.main' }}
            />
            <Typography sx={{ fontSize: 'clamp(0.65rem, 1vw, 0.8rem)' }}>{comments}</Typography>
          </Box>
        </Box>

        <Typography
          sx={{
            fontSize: 'clamp(0.45rem, 0.3vw, 0.75rem)',
            opacity: 0.7,
          }}
        >
          {date}
          {/* {timestamp} */}
        </Typography>
      </Box>
    </Box>
  );
}
