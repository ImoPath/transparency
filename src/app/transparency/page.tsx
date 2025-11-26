"use client"

import React from 'react';
import PageContainer from '@/app/components/container/PageContainer';
import TransparencyHeader from '@/app/components/transparency/header/TransparencyHeader';
import HeroSection from '@/app/components/transparency/hero/HeroSection';
import ValueProposition from '@/app/components/transparency/value-proposition/ValueProposition';
import CallToEngage from '@/app/components/transparency/call-to-engage/CallToEngage';
import HowItWorks from '@/app/components/transparency/how-it-works/HowItWorks';
import TransparencyFooter from '@/app/components/transparency/footer/TransparencyFooter';

export default function TransparencyPage() {
  return (
    <PageContainer title="Transparency at Your Fingertips" description="Ask about any government project. Get verified, real-time updates instantly.">
      <TransparencyHeader />
      <HeroSection />
      <ValueProposition />
      <CallToEngage />
      <HowItWorks />
      <TransparencyFooter />
    </PageContainer>
  );
}

TransparencyPage.layout = "Blank";

