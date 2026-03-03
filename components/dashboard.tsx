"use client";

import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Platform, EndpointConfig, ENDPOINTS, getEndpointsByPlatform } from "@/lib/endpoints";
import { useScraper } from "@/hooks/use-scraper";
import { PlatformSelector } from "@/components/platform-selector";
import { EndpointPicker } from "@/components/endpoint-picker";
import { DynamicForm } from "@/components/dynamic-form";
import { ResultsPanel } from "@/components/results-panel";
import { CachedBadge } from "@/components/cached-badge";
import { LoadingSkeleton } from "@/components/loading-skeleton";
import { ErrorDisplay } from "@/components/error-display";
import { PaginationControls } from "@/components/pagination-controls";
import { RawJsonViewer } from "@/components/result-renderers/raw-json-viewer";
import { ThemeToggle } from "@/components/theme-toggle";
import { Zap } from "lucide-react";

export function Dashboard() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [endpointId, setEndpointId] = useState<string>(ENDPOINTS[0].id);
  const [showRawJson, setShowRawJson] = useState(false);

  const platformEndpoints = getEndpointsByPlatform(platform);
  const endpoint = ENDPOINTS.find((e) => e.id === endpointId) || null;

  const { data, allItems, isLoading, error, cached, pagination, execute, loadMore, reset } = useScraper(endpoint);

  const handlePlatformChange = useCallback(
    (p: Platform) => {
      setPlatform(p);
      const eps = getEndpointsByPlatform(p);
      if (eps.length > 0) setEndpointId(eps[0].id);
      reset();
      setShowRawJson(false);
    },
    [reset]
  );

  const handleEndpointChange = useCallback(
    (id: string) => {
      setEndpointId(id);
      reset();
      setShowRawJson(false);
    },
    [reset]
  );

  const hasResults = data !== null || allItems.length > 0;
  const totalLoaded = allItems.length;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <Zap className="h-6 w-6 text-primary" />
            <div>
              <h1 className="text-xl font-bold">Social Media Scraper</h1>
              <p className="text-xs text-muted-foreground">Instagram, Reddit & Pinterest</p>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-4xl space-y-6">
        {/* Platform & Endpoint Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Select Endpoint</CardTitle>
            <CardDescription>Choose a platform and endpoint to scrape</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <PlatformSelector value={platform} onChange={handlePlatformChange} />
            <EndpointPicker
              endpoints={platformEndpoints}
              value={endpointId}
              onChange={handleEndpointChange}
            />
          </CardContent>
        </Card>

        {/* Dynamic Form */}
        {endpoint && (
          <Card>
            <CardHeader>
              <CardTitle>{endpoint.label}</CardTitle>
              <CardDescription>{endpoint.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <DynamicForm
                endpoint={endpoint}
                isLoading={isLoading}
                onSubmit={execute}
              />
            </CardContent>
          </Card>
        )}

        {/* Error */}
        {error && <ErrorDisplay message={error} />}

        {/* Loading */}
        {isLoading && !hasResults && <LoadingSkeleton />}

        {/* Results */}
        {hasResults && endpoint && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <CardTitle>Results</CardTitle>
                  <CardDescription>
                    {endpoint.label}
                    {totalLoaded > 0 && ` — ${totalLoaded} items`}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <CachedBadge cached={cached} />
                  <button
                    onClick={() => setShowRawJson(!showRawJson)}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
                  >
                    {showRawJson ? "Rich View" : "Raw JSON"}
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {showRawJson ? (
                <RawJsonViewer data={allItems.length > 0 ? allItems : data} />
              ) : (
                <ResultsPanel endpoint={endpoint} data={data} allItems={allItems} />
              )}

              {endpoint.supportsPagination && (
                <PaginationControls
                  pagination={pagination}
                  isLoading={isLoading}
                  totalLoaded={totalLoaded}
                  onLoadMore={loadMore}
                />
              )}
            </CardContent>
          </Card>
        )}
      </main>

      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-4 text-center text-xs text-muted-foreground">
          Social Media Scraper API v2.0.0
        </div>
      </footer>
    </div>
  );
}
