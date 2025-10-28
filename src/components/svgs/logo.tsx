import Image from "next/image";
import { cn } from "~/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
    return (
        <Image src="/decasol_logo.png" className={cn(`size-12`, className)} width={"1000"} height={"1000"} alt="logo" />
    );
};
