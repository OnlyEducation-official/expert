/* eslint-disable react/no-array-index-key */
import React from 'react';
import { Typography } from '@mui/material';

export type TextItem = {
  text: string;
  color?: 'default' | 'primary.main' | 'secondary.dark';
  spaceLeft?: boolean; // default true
  spaceRight?: boolean; // default true
  strong?: boolean; // optional future flexibility
};

type Props = {
  data: TextItem[];
};

export default function HighlightTextUtils({ data }: Props) {
  return (
    <>
      {data.map((item, index) => {
        const space = item.spaceLeft === false ? '' : ' ';
        const spaceRight = item.spaceRight === false ? '' : ' ';

        // NORMAL TEXT
        if (!item.color || item.color === 'default') {
          return (
            <React.Fragment key={index}>
              {space}
              {item.text}
              {spaceRight}
            </React.Fragment>
          );
        }

        // HIGHLIGHTED TEXT
        return (
          <Typography
            key={index}
            component="span"
            sx={{
              color: item.color,
              fontWeight: 900,
              opacity: 0.85,
              lineHeight: 1.85,
              display: 'inline',
            }}
          >
            {space}
            {item.text}
            {spaceRight}
          </Typography>
        );
      })}
    </>
  );
}
