import "@fontsource-variable/dm-sans";
import "./display-fonts.css";
import "./styles.css";
import "./directions.css";
import "./workspace.css";
import "./public.css";
import "./device.css";
import "./student.css";
import "./mock.css";
import "./companies.css";
import "./diagnostic.css";
import "./lab.css";
import "./subjects.css";

export const metadata = {
  title: "Prepverse • Interview practice",
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
