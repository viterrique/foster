import { BackToTop } from "@/components/layout/back-to-top";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />

      {children}

      <Footer />

      <BackToTop />
    </>
  );
}
