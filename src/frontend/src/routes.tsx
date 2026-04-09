import {
  Outlet,
  createRootRoute,
  createRoute,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Layout } from "./components/layout/Layout";
import { LoadingSpinner } from "./components/ui/LoadingSpinner";
import { useAuthStore, waitForHydration } from "./stores/auth-store";

const LoginPage = lazy(() => import("./pages/LoginPage"));
const HomePage = lazy(() => import("./pages/HomePage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const HistoryPage = lazy(() => import("./pages/HistoryPage"));
const DownloadsPage = lazy(() => import("./pages/DownloadsPage"));
const HelpPage = lazy(() => import("./pages/HelpPage"));
const FaqPage = lazy(() => import("./pages/FaqPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));

async function isAuthenticated(): Promise<boolean> {
  // Wait for persist rehydration before checking auth state.
  // This prevents the race condition where beforeLoad runs before
  // localStorage data is loaded into the Zustand in-memory store.
  await waitForHydration();
  return !!useAuthStore.getState().user;
}

const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<LoadingSpinner fullScreen />}>
      <Outlet />
    </Suspense>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  beforeLoad: async () => {
    if (await isAuthenticated()) throw redirect({ to: "/" });
  },
  component: LoginPage,
});

const protectedLayout = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  beforeLoad: async () => {
    if (!(await isAuthenticated())) throw redirect({ to: "/login" });
  },
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/",
  component: HomePage,
});

const profileRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/profile",
  component: ProfilePage,
});

const historyRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/history",
  component: HistoryPage,
});

const downloadsRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/downloads",
  component: DownloadsPage,
});

const helpRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/help",
  component: HelpPage,
});

const faqRoute = createRoute({
  getParentRoute: () => protectedLayout,
  path: "/faq",
  component: FaqPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});

export const routeTree = rootRoute.addChildren([
  loginRoute,
  adminRoute,
  protectedLayout.addChildren([
    homeRoute,
    profileRoute,
    historyRoute,
    downloadsRoute,
    helpRoute,
    faqRoute,
  ]),
]);
