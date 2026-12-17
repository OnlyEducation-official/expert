// 'use client';

// import React, { useCallback, useRef } from 'react';
// import { Box, Grid, Typography, Card, CardContent, Button } from '@mui/material';
// import useEmblaCarousel from 'embla-carousel-react';
// import Autoplay from 'embla-carousel-autoplay';
// import Image from 'next/image';
// import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

// const portfolioData = [
//   {
//     id: 1,
//     title: 'Ignite India',
//     percent: '+340%',
//     founder: '+340% Traffic Growth',
//     targetLocation: 'India',
//     floatingText: 'Brand Awareness Campaign',
//   },
//   { id: 2, title: 'Project Two', description: 'Brand Awareness Campaign' },
//   { id: 3, title: 'Project Three', description: 'SEO Optimization' },
//   { id: 4, title: 'Project Four', description: 'Paid Ads Strategy' },
// ];

// export default function Portfolio() {
//   const autoplay = useRef(Autoplay({ delay: 3000, stopOnInteraction: false }));

//   const [emblaRef, emblaApi] = useEmblaCarousel(
//     {
//       loop: true,
//       align: 'start',
//     },
//     [autoplay.current],
//   );

//   return (
//     <Box sx={{ py: 6 }}>
//       {/* Section Title */}
//       <Typography
//         variant="h4"
//         sx={{
//           textAlign: 'center',
//           fontWeight: 900,
//           fontSize: { xs: 24, sm: 32, md: 40 },
//           mb: 4,
//         }}
//       >
//         Our{' '}
//         <Typography
//           component="span"
//           sx={{
//             color: 'primary.main',
//             fontWeight: 900,
//             fontSize: { xs: 24, sm: 32, md: 40 },
//             mb: 4,
//           }}
//         >
//           Portfolio
//         </Typography>
//       </Typography>

//       {/* Embla Wrapper */}
//       <Box sx={{ overflow: 'hidden' }} ref={emblaRef}>
//         <Box
//           sx={{
//             display: 'flex',
//           }}
//         >
//           {portfolioData.map((item) => (
//             <Box
//               key={item.id}
//               sx={{
//                 flex: '0 0 100%',
//                 px: 2,
//                 py: 2,
//                 // Tablet
//                 '@media (min-width:600px)': {
//                   flex: '0 0 50%',
//                 },

//                 // Desktop
//                 '@media (min-width:900px)': {
//                   flex: '0 0 33.33%',
//                 },
//                 '@media (min-width:1200px)': {
//                   flex: '0 0 25%',
//                 },
//               }}
//             >
//               <Card sx={{ borderRadius: 3, height: '100%' }}>
//                 <CardContent sx={{ position: 'relative' }}>
//                   <Box sx={{ position: 'relative', width: '100%', height: 200 }}>
//                     <Image
//                       src="/image.png"
//                       alt="Portfolio"
//                       fill
//                       sizes="(max-width: 768px) 100vw, 50vw"
//                       style={{ objectFit: 'cover' }}
//                     />
//                   </Box>
//                   <Box
//                     sx={{
//                       position: 'absolute',
//                       width: 400,
//                       height: 'fit-content',
//                       bgcolor: 'red',
//                     }}
//                   >
//                     <Typography
//                       variant="body1"
//                       fontWeight={700}
//                       sx={{
//                         position: 'absolute',
//                         top: -15,
//                         right: 0,
//                         paddingBlock: 0.5,
//                         paddingInline: 1,
//                         // transform: 'translate(-50%, -50%)',
//                         zIndex: 1,
//                         color: '#fafafa',
//                         bgcolor: 'primary.main',
//                       }}
//                     >
//                       {item.title}
//                     </Typography>
//                   </Box>
//                   <Typography variant="subtitle1" fontWeight={700} sx={{ color: 'secondary.dark' }}>
//                     234%
//                     <Typography
//                       component="span"
//                       variant="subtitle1"
//                       sx={{ color: 'primary.main', fontWeight: 700 }}
//                     >
//                       {item.title}{' '}
//                     </Typography>
//                   </Typography>
//                   <Typography variant="body2" mt={2}>
//                     Founder : {item.description}
//                   </Typography>
//                   <Typography variant="body2" mt={2}>
//                     Target Location : {item.description}
//                   </Typography>
//                   <Box
//                     sx={{
//                       display: 'flex',
//                       justifyContent: 'space-between',
//                       alignItemsS: 'center',
//                       bgcolor: 'primary.main',
//                       paddingBlock: 0.5,
//                       paddingInline: 1,
//                       //   maxHeight: 50,
//                       mt: 2,
//                     }}
//                   >
//                     <Typography
//                       variant="overline"
//                       //   mt={2}
//                       sx={{
//                         color: '#fafafa',
//                         fontWeight: 700,
//                         height: '100%',
//                         // display: 'flex',
//                         // alignItems: 'center',
//                       }}
//                     >
//                       {item.description}
//                     </Typography>
//                     <Button
//                       variant="text"
//                       sx={{
//                         color: '#fafafa',
//                         fontWeight: 700,
//                         typography: 'overline',
//                         height: '100%',
//                       }}
//                       endIcon={<ArrowRightAltIcon />}
//                     >
//                       View Portfolio
//                     </Button>
//                   </Box>
//                 </CardContent>
//               </Card>
//             </Box>
//           ))}
//         </Box>
//       </Box>

//       {/* Controls */}
//     </Box>
//   );
// }
