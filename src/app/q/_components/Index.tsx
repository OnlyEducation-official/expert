'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import LeadPackageSection from './PackageCalc';

export default function Index() {
  const searchParams = useSearchParams();

  const plan = searchParams.get('plan') || 'lite';
  const service = searchParams.get('service') || 'digital-marketing';
  const billing = searchParams.get('billing') || 'Half Yearly';
  return (
    <LeadPackageSection defaultPlan={plan} defaultBilling={billing} defaultService={service} />
  );
  // return <h1>seomtghighn</h1>;
}
