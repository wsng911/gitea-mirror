import { Button } from "./ui/button";
import { ArrowRight, Shield, RefreshCw, HardDrive } from "lucide-react";
import React, { Suspense } from 'react';

const Spline = React.lazy(() => import('@splinetool/react-spline'));

export function Hero() {

  return (
    <section class名称="relative min-h-[100vh] pt-20 pb-10 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* spline object */}
      <div class名称="spline-object absolute inset-0 max-lg:-z-10 max-h-[40rem] -translate-y-16 md:max-h-[50rem] lg:max-h-[60%] xl:max-h-[70%] 2xl:max-h-[80%] md:-translate-y-24 lg:-translate-y-28 flex items-center justify-center">

        <div class名称="block md:hidden w-[80%]">
          <img
            src="/assets/hero_logo.webp"
            alt="Gitea 镜像 hero image"
            class名称="w-full h-full object-contain"
          />
          </div>
        <div class名称="absolute right-2 bottom-4 h-20 w-40 bg-background hidden md:block"/>
        <Suspense fallback={
          <div class名称="w-full h-full md:flex items-center justify-center hidden">
            <img
              src="/assets/hero_logo.webp"
              alt="Gitea 镜像 hero logo"
              class名称="w-[200px] h-[160px] md:w-[280px] md:h-[240px] lg:w-[360px] lg:h-[320px] xl:w-[420px] xl:h-[380px] 2xl:w-[480px] 2xl:h-[420px] object-contain"
            />
          </div>
        }>
          <Spline
            scene="https://prod.spline.design/jl0aKWbdH9vHQnYV/scene.splinecode"
            class名称="hidden md:block"
          />  
        </Suspense>
      </div>
      {/* div to avoid clipping in lower screen heights */}
      <div class名称="clip-avoid w-full h-[16rem] md:h-[20rem] lg:h-[12rem] 2xl:h-[16rem]" aria-hidden="true"></div>
      <div class名称="max-w-7xl mx-auto pb-20 lg:pb-60 xl:pb-24 text-center w-full">
        <h1 class名称="pt-10 2xl:pt-20 text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
          <span class名称="text-foreground">返回up Your GitHub</span>
          <br />
          <span class名称="text-gradient from-primary via-accent to-accent-purple">
            To Self-Hosted Gitea
          </span>
        </h1>

        <p class名称="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4 z-20">
          Automatic, private, and free. Own your code history forever.
          Preserve issues, PRs, releases, and wiki in your own Gitea server.
        </p>

        <div class名称="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-muted-foreground px-4 z-20">
          <div class名称="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary">
            <HardDrive class名称="w-3 h-3 sm:w-4 sm:h-4" />
            <span class名称="font-medium">Self-Hosted 返回up</span>
          </div>
          <div class名称="flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent">
            <RefreshCw class名称="w-3 h-3 sm:w-4 sm:h-4" />
            <span class名称="font-medium">Automated 同步ing</span>
          </div>
          <div class名称="flex items-center gap-2 px-3 py-1 rounded-full bg-accent-purple/10 text-accent-purple">
            <Shield class名称="w-3 h-3 sm:w-4 sm:h-4" />
            <span class名称="font-medium">$0/month</span>
          </div>
        </div>

         {/* Product Hunt Badge */}
        <div class名称="mt-6 sm:mt-8 flex items-center justify-center px-4 z-20">
          <a 
            href="https://www.producthunt.com/products/gitea-mirror?embed=true&utm_source=badge-featured&utm_medium=badge&utm_source=badge-gitea-mirror" 
            target="_blank"
            rel="noopener noreferrer"
            class名称="inline-block transition-transform hover:scale-105"
          >
            <img 
              src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1013721&theme=light&t=1757620787136" 
              alt="Gitea 镜像 - Automated github to gitea repository mirroring & backup | Product Hunt" 
              style={{ width: '250px', height: '54px' }}
              width="250" 
              height="54" 
              class名称="dark:hidden"
            />
            <img 
              src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1013721&theme=dark&t=1757620890723" 
              alt="Gitea 镜像 - Automated github to gitea repository mirroring & backup | Product Hunt" 
              style={{ width: '250px', height: '54px' }}
              width="250" 
              height="54" 
              class名称="hidden dark:block"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
