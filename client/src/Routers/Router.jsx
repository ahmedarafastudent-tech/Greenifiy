import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import Loading from "../Components/Common/Loading/Loading";
import Main from "../Layouts/MainLayout";

const Home = lazy(() => import("../Pages/Home/Home"));
const AuthPage = lazy(() => import("../Pages/AuthPage/AuthPage"));
const AboutUs = lazy(() => import("../Pages/AboutUs/AboutUs"));
const Contact = lazy(() => import("../Pages/Contact/Contact"));
const Indoor = lazy(() => import("../Pages/indoor/Indoor"));
const Outdoor = lazy(() => import("../Pages/Outdoor/Outdoor"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      {
        index: true, // بدال path: "/"
        element: (
          <Suspense fallback={<Loading />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "/about",
        element: (
          <Suspense fallback={<Loading />}>
            <AboutUs />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: (
          <Suspense fallback={<Loading />}>
            <Contact />
          </Suspense>
        ),
      },
      {
        path: "/indoor",
        element: (
          <Suspense fallback={<Loading />}>
            <Indoor />
          </Suspense>
        ),
      },
      {
        path: "/outdoor",
        element: (
          <Suspense fallback={<Loading />}>
            <outdoor />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "/signup",
    element: (
      <Suspense fallback={<Loading />}>
        <AuthPage defaultMode={false} />
      </Suspense>
    ),
  },
  {
    path: "/signin",
    element: (
      <Suspense fallback={<Loading />}>
        <AuthPage defaultMode={true} />
      </Suspense>
    ),
  },
]);
