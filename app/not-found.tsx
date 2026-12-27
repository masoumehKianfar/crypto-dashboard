"use client";

import LoadingPage from "@/src/components/common/loading-page";
import { TriangleExclamationPoint } from "lucide-react";
import { useRouter } from "next/navigation";
import { Suspense } from "react";

export default function NotFound() {
  const router = useRouter();

  return (
    <Suspense fallback={<LoadingPage />}>
      <div className="h-screen w-full flex items-center justify-center">
        <div className="flex flex-col items-center justify-center p-6 text-center lg:w-[840px] lg:h-[420px] w-full h-full bg-light-error-light/20 lg:border-2 lg:border-light-error-light lg:rounded-3xl">
          <div className="mb-4 flex flex-col items-center">
            <TriangleExclamationPoint className="w-32 h-32 text-light-error-light" />

            <h1 className="text-7xl text-light-error-light">404</h1>
          </div>

          <div className="mb-8 max-w-md">
            <h2 className="mb-2 text-2xl font-bold text-light-primary-dark dark:text-dark-gray-lighter">
              Page not found
            </h2>
            <p className="text-light-primary-light dark:text-dark-gray-light">
              The page you are looking for might have been removed, had its name
              changed, or is temporarily unavailable.
            </p>
          </div>

          <button className="w-full max-w-[200px]">Go Home</button>
        </div>
      </div>
    </Suspense>
  );
}
