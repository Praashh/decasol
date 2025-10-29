import { Github, Twitter } from "lucide-react";
import { Logo } from "../svgs/logo";
import { Dithering } from '@paper-design/shaders-react';
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";


export const team = [
    {
        name: "Praash",
        role: "Software Engineer",
        image: "https://avatars.githubusercontent.com/u/99237795",
        github: "https://github.com/Praashh",
        x: "https://x.com/10Xpraash",
    },
    {
        name: "Manak Kumar Singh",
        role: "Software Engineer",
        image: "https://avatars.githubusercontent.com/u/32923170?v=4",
        github: "https://github.com/Hiperultimate",
        x: "https://x.com/manak_official1",
    },
    {
        name: "Aman Bairagi",
        role: "Frontend Developer",
        image: "https://avatars.githubusercontent.com/u/118182376",
        github: "https://github.com/amanbairagi3",
        x: "https://x.com/amanbairagi30",
    },
];

export const Footer = () => {
    return (
        <div className="w-full flex pt-40  items-start justify-center overflow-hidden h-[40rem] md:h-[50rem] relative">

            <div className="absolute top-50 left-60 w-[30rem] h-full bg-indigo-500 rounded-full blur-[8em]"></div>
            <div className="absolute top-50 right-60 w-[30rem] h-full bg-orange-500 rounded-full blur-[8em]"></div>

            <div className="w-[200%] flex flex-col overflow-hidden pt-24 ring-8 ring-white/10 items-center absolute rounded-full translate-y-[1rem] !aspect-square bg-background">

                <Dithering
                    colorBack="#00000000"
                    className="absolute top-10 left-1/2 h-full w-full -translate-x-1/2 z-[-1]"
                    colorFront="#ffffff20"
                    shape="swirl"
                    type="8x8"
                    size={0.2}
                    speed={0.92}
                    scale={0.4}
                    offsetY={-0.5}
                />
                <div className="flex items-center justify-center w-full">
                    <Logo className="size-[17rem] [mask-image:linear-gradient(to_top,transparent,white_90%)]" />
                </div>
                {/* <div className="font-cooper bg-gradient-to-r from-indigo-400 via-white to-orange-400 bg-clip-text text-transparent leading-tight font-extrabold  text-[3rem] md:text-[6rem] lg:text-[10rem] -translate-y-20">
                    Decasol
                </div> */}
                <div className="flex items-center -translate-y-14 justify-center h-fit z-[10] gap-2">
                    {["D", "e", "c", "a", "S", "o", "l"].map(
                        (item, index, arr) => {
                            return (
                                <span
                                    // onClick={() => router.push("/")}
                                    key={`item-${index}`}
                                    className={`text-[3rem] font-cooper md:text-[6rem] leading-tight lg:text-[8rem] font-bold ${index + 1 <= arr.length / 2
                                        ? "hover:-rotate-12 hover:text-indigo-500"
                                        : "hover:rotate-12 hover:text-orange-500"
                                        }  cursor-pointer transition-all duration-200 ease-out hover:scale-110 `}
                                >
                                    {item}
                                </span>
                            );
                        }
                    )}
                </div>
                <div className="text-[1rem] text-muted-foreground -translate-y-12">
                    Copyright &copy; 2025
                </div>
                <div className="text-sm text-neutral-300 -translate-y-10">
                    Developed by{" "}
                    <Dialog>
                        <DialogTrigger asChild>
                            <span className="underline font-medium cursor-pointer hover:text-primary transition-colors">
                                Decasol Team
                            </span>
                        </DialogTrigger>
                        <DialogContent className="max-w-[95vw] sm:max-w-3xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle className="text-xl sm:text-2xl font-medium text-center mb-4 sm:mb-6">
                                    Meet Our Team
                                </DialogTitle>
                            </DialogHeader>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                                {team.map((member) => (
                                    <div
                                        key={member.name}
                                        className="flex flex-col bg-accent/50 p-1 pb-3 rounded-xl items-center gap-3 sm:gap-4 group"
                                    >
                                        <Avatar className="h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 rounded-xl border-2 group-hover:border-primary transition-colors">
                                            <AvatarImage
                                                className="rounded-xl"
                                                src={member.image}
                                                alt={member.name}
                                            />
                                            <AvatarFallback>
                                                {member.name
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="text-center">
                                            <h3 className="font-medium text-sm">{member.name}</h3>
                                            <p className="text-neutral-400 text-xs/tight">
                                                {member.role}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <Link
                                                href={member.github}
                                                target="_blank"
                                                className="hover:text-primary transition-colors"
                                            >
                                                <Github className="size-5" />
                                            </Link>
                                            <Link
                                                href={member.x}
                                                target="_blank"
                                                className="hover:text-primary transition-colors"
                                            >
                                                <Twitter className="size-5" />
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </DialogContent>
                    </Dialog>
                </div>

            </div>
        </div>
    );
};
