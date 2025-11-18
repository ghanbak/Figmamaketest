import { GradientGallery } from "./components/GradientGallery";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <GradientGallery />
      <Toaster />
    </div>
  );
}
