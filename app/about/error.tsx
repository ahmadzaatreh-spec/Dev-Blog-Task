'use client';
import RouteError from '@/components/shared/RouteError/RouteError';
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <RouteError reset={reset} />; }
