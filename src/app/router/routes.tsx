import { useEffect, useState } from "react";
import { RedirectIfAuthenticated } from "./guards";
import { CallbackPage } from "../../features/auth/CallbackPage";
import { LoginPage } from "../../features/auth/LoginPage";
import { NotFoundPage } from "../../features/auth/NotFoundPage";
import { HomeScreen } from "../../features/home/HomeScreen";
import { AboutScreen } from "../../features/about/AboutScreen";
import { ContactScreen } from "../../features/contact/ContactScreen";
import { EditorScreen } from "../../features/editor/EditorScreen";
import { RequireEditor } from "./editorGuard";

const visitorRoutes = {
  "/": HomeScreen,
  "/about": AboutScreen,
  "/contact": ContactScreen
} as const;

export function AppRouter() {
  const [path, setPath] = useState(() => window.location.pathname);
  const [search, setSearch] = useState(() => window.location.search);

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname);
      setSearch(window.location.search);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Every route change starts at the top of the page, as a fresh page does.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  function navigate(nextPath: string) {
    const [nextPathname = "/", queryString = ""] = nextPath.split("?");
    window.history.pushState({}, "", nextPath);
    setPath(nextPathname);
    setSearch(queryString ? `?${queryString}` : "");
  }

  if (path === "/login/callback") {
    return <CallbackPage onNavigate={navigate} />;
  }

  if (path === "/login") {
    const returnTo = new URLSearchParams(search).get("returnTo") || undefined;
    return (
      <RedirectIfAuthenticated onNavigate={navigate}>
        <LoginPage returnTo={returnTo} />
      </RedirectIfAuthenticated>
    );
  }

  if (path === "/editor" || path.startsWith("/editor/")) {
    return (
      <RequireEditor currentPath={path} onNavigate={navigate}>
        <EditorScreen onNavigate={navigate} />
      </RequireEditor>
    );
  }

  const Page = visitorRoutes[path as keyof typeof visitorRoutes];
  if (!Page) {
    return <NotFoundPage onNavigate={navigate} />;
  }

  return <Page onNavigate={navigate} />;
}
