import Cursor from "@/components/cursor";
import Footer from "./footer";
import Hud from "./hud";
import TopNavigation from "./top-navigation";

const Layout = ({ children }: React.PropsWithChildren) => {
  return (
    <div className="relative">
      <Cursor />
      <TopNavigation />
      <Hud />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
