import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import type { ComponentType } from "react";
import { useEffect } from "react";
import { toast } from "sonner";
import { Route, Switch, useParams } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { loginErrorMessage } from "./const";
import { ThemeProvider } from "./contexts/ThemeContext";
import type { Lang } from "./i18n";
import { resolveLang, ROUTE_PATHS, type RouteKey } from "./lib/routes";
import Arc from "./pages/Arc";
import Books from "./pages/Books";
import Contact from "./pages/Contact";
import Family from "./pages/Family";
import Opening from "./pages/Opening";
import Press from "./pages/Press";
import Work from "./pages/Work";

type PageProps = { lang: Lang };
type PageComponent = ComponentType<PageProps>;

/** Every page exists in all four languages: /path (EN) and /:lang/path (FR, RU, PT). */
const PAGES: { key: Exclude<RouteKey, "opening">; component: PageComponent }[] = [
  { key: "family", component: Family },
  { key: "work", component: Work },
  { key: "books", component: Books },
  { key: "arc", component: Arc },
  { key: "press", component: Press },
  { key: "contact", component: Contact },
];

function WithLang({ component: Component }: { component: PageComponent }) {
  const params = useParams<{ lang?: string }>();
  const lang = resolveLang(params.lang);
  if (!lang) return <NotFound />;
  return <Component lang={lang} />;
}

function Router() {
  return (
    <Switch>
      <Route path="/404" component={NotFound} />
      {PAGES.map(({ key, component }) => (
        <Route key={key} path={ROUTE_PATHS[key]}>
          <WithLang component={component} />
        </Route>
      ))}
      {PAGES.map(({ key, component }) => (
        <Route key={`${key}-lang`} path={`/:lang${ROUTE_PATHS[key]}`}>
          <WithLang component={component} />
        </Route>
      ))}
      <Route path="/">
        <WithLang component={Opening} />
      </Route>
      <Route path="/:lang">
        <WithLang component={Opening} />
      </Route>
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    const message = loginErrorMessage();
    if (message) toast.error(message);
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
