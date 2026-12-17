'use client';

/* eslint-disable no-nested-ternary */

/* eslint-disable react/no-array-index-key */
// components/PricingCardAdvance.tsx
// Next.js + MUI

import {
  Box,
  Card,
  Typography,
  Button,
  Divider,
  Stack,
  Chip,
  Container,
  Grid,
  Paper,
} from '@mui/material';
import EastRoundedIcon from '@mui/icons-material/EastRounded';
import { useState } from 'react';
import DoneIcon from '@mui/icons-material/Done';
import CloseIcon from '@mui/icons-material/Close';
import { servicePricingCards, smoPackages, TPlanDuration, TPricingCardProps } from './PlanPricing';
import ScrollDialog from './ScrollDialog';

// type PricingCardProps = {
//   planName?: string;
//   originalPrice?: string;
//   discountLabel?: string;
//   price?: string;
//   priceSuffix?: string;
//   category?: string;
//   features?: string[];
//   getPopularPlan?: boolean;
// };

function MyButton({
  label,
  isActive,
  handleClick,
}: {
  label: string;
  isActive: boolean;
  handleClick: () => void;
}) {
  return (
    <Button
      onClick={handleClick}
      sx={{
        typography: 'body1',
        bgcolor: isActive ? 'primary.main' : 'common.white',
        paddingInline: 1.2,
        paddingBlock: 1.8,
        color: isActive ? 'common.white' : 'primary.main',
        borderRadius: 3,
        fontWeight: '600 !important',
        textTransform: 'none',
        width: { xs: 'fit-content', sm: '190px' },
        border: '1px solid',
        borderColor: isActive ? 'primary.main' : 'primary.main',
      }}
    >
      {label}
    </Button>
  );
}

export function PricingCardSection({
  planName,
  originalPrice,
  discountLabel,
  price,
  priceSuffix,
  category,
  features,
  isPopularPlan = false,
  sections,
}: TPricingCardProps) {
  return (
    <Card
      elevation={1}
      sx={{
        // width: 320,

        maxWidth: { xs: 450, sm: 'auto', md: 400, lg: 290, xl: 320 },
        width: { xs: '100%', sm: '45%', md: '40%', lg: 'auto' },
        borderRadius: 2,
        border: '1px solid rgba(0,0,0,0.08)',
        bgcolor: isPopularPlan ? 'primary.main' : '#fff',
        position: 'relative',
        overflow: 'visible',
        '&:after': {
          visibility: isPopularPlan ? 'visible' : 'hidden',
          content: '"Popular"',
          position: 'absolute',
          top: -16,
          left: '50%',
          transform: 'translateX(-50%)',
          bgcolor: isPopularPlan ? 'primary.main' : 'common.white',
          color: isPopularPlan ? 'common.white' : 'primary.main',
          fontSize: 12,
          fontWeight: 800,
          px: 2,
          py: 0.8,
          borderRadius: 2,
          letterSpacing: 1.3,
          border: '1px solid rgba(0,0,0,1)',
          boxShadow: '4px 4px 4px rgba(0,0,0,0.08)',
        },
      }}
    >
      <Box sx={{ p: 2.5 }}>
        {/* Top pill */}
        <Box
          sx={{
            bgcolor: isPopularPlan ? 'common.white' : 'primary.main',
            // borderRadius: 999,
            px: 2,
            py: 1.2,
            textAlign: 'center',
            fontWeight: 600,
            letterSpacing: 0.5,
            color: isPopularPlan ? 'primary.main' : 'common.white',
            borderBottomRightRadius: 20,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 4,
            borderBottomLeftRadius: 4,
          }}
        >
          {planName}
        </Box>

        {/* Price row */}
        {(originalPrice || discountLabel) && (
          <Stack
            direction="row"
            justifyContent="center"
            alignItems="center"
            spacing={0.75}
            sx={{ mt: 2 }}
          >
            <Typography
              sx={{
                color: isPopularPlan ? 'common.white' : 'text.secondary',
                textDecoration: 'line-through',
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              {originalPrice}
            </Typography>

            <Chip
              label={discountLabel}
              size="small"
              sx={{
                bgcolor: 'transparent',
                color: '#1B9E4B',
                fontWeight: 900,
                '& .MuiChip-label': { px: 0.6 },
              }}
            />
          </Stack>
        )}

        <Stack
          direction="row"
          justifyContent="center"
          alignItems="flex-end"
          spacing={1}
          sx={{ mt: 0.8, marginBlockStart: !(originalPrice || discountLabel) ? 2 : 0 }}
        >
          <Typography
            variant="h3"
            sx={{
              // fontSize: 44,
              // fontWeight: 1000,
              // letterSpacing: -0.6,
              color: isPopularPlan ? '#E59A27' : 'primary.main',
              fontWeight: 800,
              // lineHeight: 1,
            }}
          >
            {price}
          </Typography>
          <Typography
            sx={{
              fontWeight: 800,
              color: isPopularPlan ? 'common.white' : 'grey.800',
              mb: 0.6,
            }}
          >
            {priceSuffix}
          </Typography>
        </Stack>

        {/* Primary CTA */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <Button
            variant="outlined"
            sx={[
              isPopularPlan
                ? {
                    borderColor: '#fff',
                    color: '#fff',
                    // bgcolor: '#1F1F1F',
                    // color: '#fff',
                    // px: 3.2,
                    // py: 1.1,
                    // borderRadius: 1.6,
                    // fontWeight: 900,
                    // textTransform: 'none',
                    // boxShadow: 'none',
                    // '&:hover': { bgcolor: '#161616', boxShadow: 'none' },
                  }
                : {},
            ]}
          >
            Get Quote
          </Button>
        </Box>

        {/* dashed divider */}
        <Divider
          sx={{
            mt: 2.6,
            mb: 2.2,
            borderStyle: 'dashed',
            borderColor: isPopularPlan ? '#fff' : 'secondary.dark',
          }}
        />

        {/* Category */}
        <Typography
          sx={{
            color: isPopularPlan ? '#fff' : 'rgba(0,0,0,0.78)',
            fontSize: 14,
            textAlign: 'center',
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: 0.25,
          }}
        >
          {category}
        </Typography>

        {/* Features */}
        <Stack spacing={1.35} sx={{ mt: 1.8 }}>
          {features.map((f, i) => (
            <Stack key={f} direction="row" spacing={1.2} alignItems="flex-start">
              {/* <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: 'primary.main', padding: 0.35, borderRadius: '50%' }}> */}
              <Box sx={{ paddingBlockStart: 0.1 }}>
                <EastRoundedIcon
                  fontSize="small"
                  sx={{ color: isPopularPlan ? '#fff' : 'primary.main' }}
                />
              </Box>
              {/* </Box> */}
              <Typography
                sx={{
                  color: isPopularPlan ? '#fff' : 'rgba(0,0,0,0.70)',
                  fontWeight: 400,
                  fontSize: { sm: 13.5, md: 14.5 },
                  lineHeight: 1.35,
                  letterSpacing: 0.35,
                  wordSpacing: 1.5,
                }}
              >
                {f}
              </Typography>
            </Stack>
          ))}
        </Stack>

        {/* Bottom CTA */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <ScrollDialog isPopularPlan={isPopularPlan}>
            <Grid container rowSpacing={3} columnSpacing={2}>
              {sections.map((section, index) => (
                <Grid key={index} component={Paper} size={{ xs: 12, md: 4 }} sx={{ padding: 0 }}>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      borderBlockEnd: '1px solid',
                      borderColor: 'grey.700',
                      paddingInline: 2,
                      paddingBlockEnd: 0.5,
                      paddingBlockStart: 0.75,
                      fontWeight: 600,
                      color: 'primary.main',
                    }}
                  >
                    {section.title}
                  </Typography>
                  <Grid container spacing={1} sx={{ padding: 2 }}>
                    {section.items.map((item, ind) => (
                      <Grid
                        container
                        key={ind}
                        size={{ xs: 12, md: 12 }}
                        spacing={2}
                        sx={{ paddingBlockEnd: 0.5 }}
                      >
                        <Grid size={{ xs: 'grow', md: 'grow' }}>
                          <Typography
                            component="p"
                            variant="caption"
                            sx={{
                              fontWeight: 600,
                              lineHeight: 1.25,
                              letterSpacing: 0.5,
                              wordSpacing: 0.7,
                            }}
                          >
                            {item.label}
                          </Typography>
                        </Grid>
                        <Grid
                          size={{ xs: 'grow', md: 'auto' }}
                          textAlign="center"
                          sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                          :
                        </Grid>
                        <Grid
                          size={{ xs: 'grow', md: 4 }}
                          sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                        >
                          <Typography
                            component="p"
                            variant="caption"
                            sx={{
                              fontWeight: 600,
                              lineHeight: 1.25,
                              letterSpacing: 0.5,
                              wordSpacing: 0.7,
                            }}
                          >
                            {typeof item.value === 'boolean' ? (
                              item.value ? (
                                <DoneIcon sx={{ color: 'success.main' }} />
                              ) : (
                                <CloseIcon sx={{ color: 'error.main' }} />
                              )
                            ) : (
                              item.value
                            )}
                          </Typography>
                        </Grid>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              ))}
            </Grid>
          </ScrollDialog>
          {/* <Button
                        sx={{
                            bgcolor: isPopularPlan ? '#E59A27' : 'primary.main',
                            color: isPopularPlan ? 'primary.main' : 'common.white',
                            textTransform: 'none',
                            fontWeight: 600,
                            px: 3.6,
                            py: 1.15,
                            borderRadius: 1.6,
                            // give some box shadow
                            boxShadow:
                                'rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.06) 0px 2px 4px -1px',
                            '&:hover': {
                                bgcolor: isPopularPlan ? '#fff' : '#161616D9',
                                boxShadow: 'none',
                            },
                        }}
                    >
                        View Details
                    </Button> */}
        </Box>
      </Box>
    </Card>
  );
}

export interface PricingCardProps {
  packageList: servicePricingCards;
}
export default function PricingCard({ packageList }: PricingCardProps) {
  const [planDuration, setPlanDuration] = useState<TPlanDuration>('perMonth');
  return (
    <Box sx={{ paddingBlock: 8, bgcolor: 'grey.50' }}>
      <Container maxWidth="xl">
        <Typography
          variant="h2"
          sx={{
            textAlign: 'center',
            mb: 2.5,
            fontWeight: 700,
            color: 'secondary.dark',
            textTransform: 'uppercase',
          }}
        >
          Pricing{' '}
          <Box component="span" sx={{ color: 'primary.main' }}>
            Plan
          </Box>
        </Typography>
        <Stack sx={{ flexDirection: 'row', justifyContent: 'center', gap: 2.5, marginBlockEnd: 4 }}>
          <MyButton
            label="Monthly"
            isActive={planDuration === 'perMonth'}
            handleClick={() => setPlanDuration('perMonth')}
          />
          <MyButton
            label="Quaterly"
            isActive={planDuration === 'threeMonths'}
            handleClick={() => setPlanDuration('threeMonths')}
          />
          <MyButton
            label="Half Yearly"
            isActive={planDuration === 'halfYearly'}
            handleClick={() => setPlanDuration('halfYearly')}
          />
          <MyButton
            label="Yearly"
            isActive={planDuration === 'yearly'}
            handleClick={() => setPlanDuration('yearly')}
          />
        </Stack>
        <Stack
          direction="row"
          justifyContent="center"
          sx={{
            gap: { xs: 3, sm: 3, lg: 3, xl: 4 },
            flexWrap: { xs: 'wrap', md: 'wrap', lg: 'nowrap' },
          }}
        >
          {packageList[planDuration].map((card) => (
            <PricingCardSection
              key={card.planName}
              planName={card.planName}
              originalPrice={card.originalPrice}
              discountLabel={card.discountLabel}
              price={card.price}
              priceSuffix={card.priceSuffix}
              category={card.category}
              features={card.features}
              isPopularPlan={card.isPopularPlan}
              sections={card.sections}
            />
          ))}
          {/* <PricingCardSection /> */}
        </Stack>
      </Container>
    </Box>
  );
}
