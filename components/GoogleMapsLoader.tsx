'use client';

import { PropsWithChildren } from 'react';
import { useJsApiLoader } from '@react-google-maps/api';

type LoaderProps = PropsWithChildren<{ fallback?: React.ReactNode }>;

const libraries: ('places')[] = ['places'];

export default function GoogleMapsLoader({ children, fallback }: LoaderProps) {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',               // unify id
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
    libraries                               // ['places']
  });

  if (!isLoaded) return <>{fallback ?? <div className="h-12 w-full animate-pulse rounded-xl bg-gray-100" />}</>;
  return <>{children}</>;
}
