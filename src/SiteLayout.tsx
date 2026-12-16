import { lazy }  from "react";
import { Outlet } from "react-router-dom";

import TopNavbar from './components/TopNavbar/TopNavbar';
const Footer = lazy(() =>
    import('./components/Footer')
);

type SiteLayoutProps = {
    onNavigate: (path: string) => void;
};

export function SiteLayout(props: SiteLayoutProps) {
    const {onNavigate, ...rest} = props;

    /* min-h-dvh: minimum dynamic viewport height will set the minimum height to the current visible viewport
       height so pages with less content are guaranteed to fill the screen down to the footer and pages with
       lots of content can grow as needed. */
    return (
        <div className="min-h-dvh flex flex-col">
            <TopNavbar onNavigate={onNavigate}/>

            <main className="main">
                <Outlet/>
            </main>

            <Footer fullScreen = {true} sidebarOpen = {false}/>
        </div>
    );
}