import "../styles/globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import AIChatbot from "../components/AIChatbot";

export const metadata = {
  title: "AI Algo Quest - Gamified Algorithm Learning Platform",
  description: "Interactive learning platform for mastering computer science algorithms through gamified challenges, visual demonstrations, and comprehensive explanations"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-50">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">{children}</main>
          <Footer />
        </div>
        <AIChatbot />
      </body>
    </html>
  );
}
