import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Admin Panel", 
    template:"%s | next app Admin"
  },
  description: "nvidia graphic cards panel",
};

export default function AdminLayout({ children }) {
  return (
        <>
        {children}
        </>
      
  );
}
