import Link from "next/link";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Briefcase, Compass, Home, Settings, User } from "lucide-react";
import { LogoIcon } from "@/components/icons";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const navItems = [
  { href: "#", icon: Home, label: "Home" },
  { href: "#", icon: Compass, label: "Explore" },
  { href: "#", icon: Briefcase, label: "Portfolio" },
  { href: "#", icon: Settings, label: "Settings" },
];

export default function AppSidebar() {
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

  return (
    <div className="flex h-full flex-col border-r border-border bg-card p-4">
      <div className="flex items-center gap-2 px-2 py-4">
        <LogoIcon className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold font-headline text-foreground">NeonVest</h1>
      </div>
      <nav className="mt-8 flex flex-1 flex-col">
        <ul className="flex flex-col gap-2">
          {navItems.map((item) => (
            <li key={item.label}>
              <Button
                variant={item.label === "Home" ? "secondary" : "ghost"}
                className="w-full justify-start text-base"
                asChild
              >
                <Link href={item.href}>
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.label}
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </nav>
      <Separator />
      <div className="py-4">
        <Button variant="ghost" className="w-full justify-start" asChild>
            <Link href="#">
                <div className="flex w-full items-center gap-3">
                {userAvatar && (
                    <Avatar className="h-10 w-10">
                    <AvatarImage src={userAvatar.imageUrl} alt="User Avatar" data-ai-hint={userAvatar.imageHint} />
                    <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                )}
                <div className="flex flex-col items-start">
                    <span className="font-medium">John Doe</span>
                    <span className="text-sm text-muted-foreground">View Profile</span>
                </div>
                </div>
            </Link>
        </Button>
      </div>
    </div>
  );
}
