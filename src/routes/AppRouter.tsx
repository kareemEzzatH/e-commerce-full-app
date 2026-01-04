import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import SuspenseLoadingFeedback from "@components/feedback/SuspenseLoadingFeedback/SuspenseLoadingFeedback";
import NotFound from "@pages/NotFound/NotFound";
import { LottieHandler } from "@components/feedback";
import ProtectedRoute from "@components/Auth/ProtectedRoute";

const MainLayout = lazy(() => import("@layouts/MainLayout/MainLayout"));
const ProfileLayout=lazy(()=>import('@layouts/ProfileLayout/ProfileLayout'))
// pages
const Home = lazy(() => import("@pages/Home"));
const Wishlist = lazy(() => import("@pages/whishList"));
const Categories = lazy(() => import("@pages/Categories"));
const Cart = lazy(() => import("@pages/Cart"));
const Products = lazy(() => import("@pages/Products"));
const AboutUs = lazy(() => import("@pages/AboutUs"));
const Login = lazy(() => import("@pages/Login"));
const Register = lazy(() => import("@pages/Register"));
const Account =lazy(()=> import('@pages/Account'))
const Orders = lazy(()=> import("@pages/Orders"));

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "",
      element: (
        <Suspense
          fallback={
            <div style={{ marginTop: "10%" }}>
              <LottieHandler type="loading" message="Loading please wait..." />
            </div>
          }
        >
          <MainLayout />
        </Suspense>
      ),
      errorElement: <NotFound />,

      children: [
        {
          index: true,
          element: (
            <SuspenseLoadingFeedback>
              <Home />
            </SuspenseLoadingFeedback>
          ),
        },
        {
          path: "login",
          element: (
            <SuspenseLoadingFeedback>
              <Login />
            </SuspenseLoadingFeedback>
          ),
        },

        {
          path: "register",
          element: (
            <SuspenseLoadingFeedback>
              <Register />
            </SuspenseLoadingFeedback>
          ),
        },



        {
          path: "categories",
          element: (
            <SuspenseLoadingFeedback>
              <Categories />
            </SuspenseLoadingFeedback>
          ),
        },
        {
          path: "about-us",
          element: (
            <SuspenseLoadingFeedback>
              <AboutUs />
            </SuspenseLoadingFeedback>
          ),
        },
        {
          path: "products/:prefix",
          element: (
            <SuspenseLoadingFeedback>
              <Products />
            </SuspenseLoadingFeedback>
          ),
          loader: function ({ params }) {
            if (
              typeof params.prefix !== "string" ||
              !/^[a-z]+$/i.test(params.prefix)
            ) {
              throw new Response("bad request", {
                status: 404,
                statusText: "page not found",
              });
            }
            return true;
          },
        },
        {
          path: "cart",
          element: (
            <SuspenseLoadingFeedback>
              <Cart />
            </SuspenseLoadingFeedback>
          ),
        },
        {
          path: "wish-list",
          element: (
            <ProtectedRoute>
            <SuspenseLoadingFeedback>
              <Wishlist />
            </SuspenseLoadingFeedback>
          </ProtectedRoute>
          ),
        },
        {
          path: "profile",
          element: (
            <ProtectedRoute>
            <SuspenseLoadingFeedback>
              <ProfileLayout />
            </SuspenseLoadingFeedback>
          </ProtectedRoute>
          ),
          children:[
            {
              index:true,
              element:
              <SuspenseLoadingFeedback>
                <Account/>
                </SuspenseLoadingFeedback>
            },
            {
              path:'orders',
              element:
              <SuspenseLoadingFeedback>
                <Orders/>
              </SuspenseLoadingFeedback>
            }
          ]
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRouter;
