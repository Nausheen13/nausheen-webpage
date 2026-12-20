import Header from "@/components/Header";
import DesignStory from "@/components/DesignStory";
import Footer from "@/components/Footer";

const DesignStoryPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <DesignStory />
      </main>
      <Footer />
    </div>
  );
};

export default DesignStoryPage;
