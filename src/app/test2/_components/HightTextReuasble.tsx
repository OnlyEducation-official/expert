/* eslint-disable react/no-array-index-key */

'use client';

import { Box } from '@mui/material';

export type THighlight = {
  text: string;
  highlight?: boolean;
  color?: 'inherit' | 'primary.main' | 'secondary.dark';
};

export default function HightTextReuasble({ parts }: { parts: THighlight[] }) {
  return (
    <>
      {parts.map((obj, index) =>
        obj.highlight ? (
          <Box
            key={index}
            component="span"
            sx={{
              // position: 'relative',
              // display: 'inline-block',
              fontWeight: 700,
              color: obj.color || 'text.primary',
            }}
          >
            {obj.text}
          </Box>
        ) : (
          <Box key={index} component="span" sx={{ color: 'inherit' }}>
            {obj.text}
          </Box>
        ),
      )}
    </>
  );
}
