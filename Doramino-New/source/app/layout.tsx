import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Doramino | Likeness protection for talent agencies",
  description:"Talent is a gift. Protect it. Doramino helps talent agencies spot deepfakes, voice clones and unauthorised ads, review evidence and request takedowns.",
  icons:{icon:"/favicon.svg"}
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
  return <html lang="en-IE"><body>{children}</body></html>;
}
