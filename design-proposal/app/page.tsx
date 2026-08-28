import { Landing } from "@/components/landing";
import { LocaleProvider } from "@/components/locale-provider";

export default function Home() {
  return (
    <LocaleProvider>
      <Landing />
    </LocaleProvider>
  );
}
