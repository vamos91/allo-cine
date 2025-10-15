import { BrowserRouter, Routes, Route } from "react-router";
import PageMovies from "./pages/PageMovies";
import PageMyList from "./pages/PageMyList";
import PageSignin from "./pages/PageSignin";
import PageSignup from "./pages/PageSignup";
import PageMoviesDetails from "./pages/PageMoviesDetails";
import PrivateRoute from "./components/auth/PrivateRoute";
import PageDashBoard from "./pages/PageDashBoard";
import AdminLayout from "./components/Layout/AdminLayout";
import DefaultLayout from "./components/Layout/DefaultLayout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'


const queryClient = new QueryClient()

const App = () => {
  return (   
    <QueryClientProvider client={queryClient}>
              <BrowserRouter>
                <Routes>
                  <Route element={<PrivateRoute />}>
                    
                    <Route path="/" element={<DefaultLayout />}>
                      <Route index element={<PageMovies />} />
                      <Route path=":id" element={<PageMoviesDetails />} />
                      <Route path="my-list" element={<PageMyList />} />
                    </Route>
                    
                    <Route path="/admin" element={<AdminLayout />}>
                      <Route index element={<PageDashBoard />} />
                    </Route>
                    
                  </Route>

                  <Route path="/signin" element={<PageSignin />} />
                  <Route path="/signup" element={<PageSignup />} />
                  
                  </Routes>
                </BrowserRouter>
      <ReactQueryDevtools />
    </QueryClientProvider>
    
    
     
  );
};

export default App;