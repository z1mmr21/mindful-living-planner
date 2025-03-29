
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import Index from "./pages/Index";
import Habits from "./pages/Habits";
import Planner from "./pages/Planner";
import Nutrition from "./pages/Nutrition";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Sitemap from "./pages/Sitemap";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import { AuthProvider } from "./context/Auth/AuthProvider";
import { PrivateRoute } from "./components/private-route/PrivateRoute";

const queryClient = new QueryClient();

const App = () => (
  <AuthProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
          <BrowserRouter>
            <Routes>
              <Route 
                path="/" 
                element={
                  <PrivateRoute
                    element={
                      <MainLayout>
                        <Index />
                      </MainLayout>
                    }
                  />
                } 
              />
              <Route path="/auth" element={<Auth />} />
              <Route 
                path="/habits" 
                element={
                  <PrivateRoute
                    element={
                      <MainLayout>
                        <Habits />
                      </MainLayout>
                    }
                  />
                } 
              />
              <Route 
                path="/planner" 
                element={
                  <PrivateRoute
                    element={
                      <MainLayout>
                        <Planner />
                      </MainLayout>
                    }
                  />
                  
                } 
              />
              <Route 
                path="/nutrition" 
                element={
                  <PrivateRoute
                    element={
                      <MainLayout>
                        <Nutrition />
                      </MainLayout>
                    }
                  />
                }
              />
              {/* <Route
                path="/analytics" 
                element={
                  <PrivateRoute
                    element={
                      <MainLayout>
                        <Analytics />
                      </MainLayout>
                    }
                  />
                } 
              /> */}
              <Route 
                path="/profile" 
                element={
                  <PrivateRoute
                    element={
                      <MainLayout>
                        <Profile />
                      </MainLayout>
                    }
                  />
                } 
              />
              <Route 
                path="/settings" 
                element={
                  <PrivateRoute
                    element={
                      <MainLayout>
                        <Settings />
                      </MainLayout>
                    }
                  />
                } 
              />
              <Route 
                path="/sitemap" 
                element={
                  <PrivateRoute
                    element={
                      <MainLayout>
                        <Sitemap />
                      </MainLayout>
                    }
                  />
                } 
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </AuthProvider>
);

export default App;
