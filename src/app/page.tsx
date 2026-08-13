import MechaBuilder from "@/components/MechaBuilder";
import { MechaProvider } from "@/context/MechaContext";

export default function Home() {
  return (
    <MechaProvider>
      <MechaBuilder />
    </MechaProvider>
  );
}
