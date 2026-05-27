import "./globals.css";
import { AuthProvider } from "../context/AuthContext";

export const metadata = {
  title: "Horizon Academy | Smart School Portal",
  description: "Horizon Academy delivers state-of-the-art education for classes 1st to 10th standard. Experience interactive learning, automated homework trackers, digital reports, and school ERP dashboards.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
