
import "./globals.css";
import Footer from "./components/Footer";

export const metadata = {
  title: {
    default: "Scholarship Ground",
    template: "%s | Scholarship Ground",
  },
  description: "Find fully funded scholarships worldwide",
  icons: {
    icon: "/og-image2.png",
  },
};

export default function RootLayout({ children }) {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en">
      <head>
        {GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}');
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="antialiased">
        {children}
        <div className="mt-10">
          <Footer />
        </div>
      </body>
    </html>
  );
}
