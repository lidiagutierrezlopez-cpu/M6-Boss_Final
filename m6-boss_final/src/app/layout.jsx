import Footer from "@/componentes/Footer";
import Header from "@/componentes/Header";
import "./globals.css";

export const metadata = {title: "Museo en tu bolsillo", description: ""};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className="min-h-screen flex flex-col">
                <Header/>
                <main className="contenedor py-8 flex-1">
                    {children}
                </main>
                <Footer/>
            </body>
        </html>
    );
}
