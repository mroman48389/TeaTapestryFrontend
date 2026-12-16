import { useState, useEffect, Suspense } from "react";
import { useNavigate, Routes, Route } from "react-router-dom";

import { TransitionOverlay } from "./components/TransitionOverlay";
import LandingPage from "./pages/LandingPage";
import { AuthRoutes } from "./AuthRoutes";
import { SiteLayout } from "./SiteLayout";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import WhatsNewPage from "./pages/WhatsNewPage";
import TermsOfUsePage from "./pages/TermsOfUsePage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import App from "./App";
import { useAuth } from "@/hooks/logic/useAuth";
import { routeSegments } from "./constants/pages";
import { GlobalErrorBoundary } from "./components/GlobalErrorBoundary";

/* Had to move content out of main.tsx into a React component in order to use hooks. */
export function RootLayout() {
    const [transitioning, setTransitioning] = useState(false);
    /* Set up reference to call in the function below, since hooks can only be called at
       the top level of React components. */
    const navigate = useNavigate();

    const { checkSession } = useAuth();

    /* Check the user's auth status once when the app mounts. */
    useEffect(() => {
        checkSession();
    }, [checkSession]);

    function triggerTransition(path: string) {
        setTransitioning(true);

        /* Navigate to the new route with the overlay transitioning smoothly.*/
        setTimeout(() => {
            navigate(path);
            setTransitioning(false);
        }, 180);
    }

    /* 
        LandingPage: Where the user starts off when they go to Tea Tapestry. Covers the browser window.
        
        AuthRoutes: These routes display pages dealing with authorization such as log in, sign up, 
            clicking on verification links, and the like. All of these pages display the Tea Tapestry logo 
            on a green background and fit their content into a white centered card.

        App: The main (domain) content of the site. Contains pages such as what tea is, tea profiles, 
            brewing methods, FAQs, etc. All of these pages fit in a content area with the top navbar 
            overhead, a footer below, and a left sidebar to the left. 

    */
    return (
        <>
            <TransitionOverlay active={transitioning} />

            <Routes>
                <Route path = "/" element = {<LandingPage onNavigate = {triggerTransition}/>} />

                <Route path = "/auth/*" element = {<AuthRoutes onNavigate = {triggerTransition}/>} />

                <Route element={<SiteLayout onNavigate = {triggerTransition}/>}>
                    <Route path={routeSegments.about} element={<AboutPage />} />
                    <Route path={routeSegments.contact} element={<ContactPage />} />
                    <Route path={routeSegments.whatsNew} element={<WhatsNewPage />} />
                    
                    <Route 
                        path={routeSegments.privacyPolicy} 
                        element={
                            <GlobalErrorBoundary>
                                <Suspense fallback={<p>Loading Privacy Policy...</p>}>
                                    <PrivacyPolicyPage />
                                </Suspense>
                            </GlobalErrorBoundary>
                        } 
                    />
                                                
                    <Route path={routeSegments.termsOfUse} element={<TermsOfUsePage />} />
                </Route>

                <Route path = "/*" element = {<App onNavigate = {triggerTransition}/>} />
            </Routes>
        </>
    );
}
