import "./globals.css";
import Footer from "@/componentes/Footer";
import Header from "@/componentes/Header";


export const metadata = {title: "Museo en tu bolsillo"};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className="min-h-full flex flex-col">
                <Header/>
                {children}
                <Footer/>
            </body>
        </html>
    );
}
