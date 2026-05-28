import React from 'react';
import { HeroSection } from '../components/Hero';
import { VideoList } from '../components/VideoList';
import { ShortsList } from '../components/ShortsList';
import { Stories } from '../components/Stories';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { forYouVideos, trendingVideos, shortsVideos } from '../data';
import { useLanguage } from '../i18n';

export function Home() {
  const { t } = useLanguage();
  return (
    <div className="p-8 pt-2 max-w-[1600px] w-full mx-auto">
      <Stories />
      <HeroSection />
      <FeaturedProducts />
      <VideoList title={t('forYou')} videos={forYouVideos} showNavigationButtons />
      <ShortsList videos={shortsVideos} />
      <VideoList title={t('trending')} videos={trendingVideos} />
    </div>
  );
}
