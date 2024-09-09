import { CazhTextColor, CazhTextWhite } from "@/assets/svg";
import { useTheme } from "next-themes";
import useSystemTheme from "@/hooks/use-system-theme";

const HeaderText = ({ partnerName }: { partnerName?: string }) => {
  const { theme } = useTheme();
  const { systemTheme } = useSystemTheme();

  const currentTheme = theme === "system" ? systemTheme : theme;

  if (partnerName) {
    return <h2 className="text-lg text-left leading-tight font-medium ml-1 line-clamp-2">{partnerName}</h2>;
  }

  return currentTheme === "dark" ? <CazhTextWhite /> : <CazhTextColor />;
};

export default HeaderText;
