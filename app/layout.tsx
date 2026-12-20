import type {Metadata} from "next";
import "./globals.css";
export const metadata:Metadata={title:"Indigo — FP&A Dashboard",description:"Modern corporate finance dashboard template with integrated fictional financial statements."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body>{children}</body></html>}
