import { Box, Typography } from '@mui/material';

interface EmailTemplateProps {
  firstName: string;
}

export default function EmailTemplate({ firstName }: EmailTemplateProps) {
  return (
    <Box>
      <Typography variant="h1">Welcome, {firstName}!</Typography>
    </Box>
  );
}
