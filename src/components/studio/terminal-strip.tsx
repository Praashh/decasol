import { Terminal } from "lucide-react";

interface TerminalStripProps {
    title: string;
    command: string;
    output?: string;
}

export function TerminalStrip({ title, command, output }: TerminalStripProps) {
    return (
        <div className="peer backdrop-blur-sm group flex flex-col border h-[32.5%] bg-background rounded-xl transition-all duration-500 shadow-lg hover:shadow-orange-500/30 peer-hover:opacity-40 peer-hover:blur-xs hover:!opacity-100 hover:!blur-none">
            <div className="flex bg-card py-3 px-4 rounded-t-xl items-center gap-2">
                <Terminal className="size-4 group-hover:text-orange-500 duration-500 ease-in-out " />
                <span className="text-sm group-hover:text-orange-500  duration-500 ease-in-out font-medium">{title}</span>
            </div>
            <div className="font-mono flex flex-col text-sm flex-1">
                <div className="text-muted-foreground  p-4 mb-1">
                    <span className="text-orange-500">$</span> {command}
                </div>
                {output && (
                    <div className="text-foreground/80 px-4 py-2 flex justify-center flex-col bg-accent/20 rounded-b-2xl flex-1">
                        <div>
                            Output
                        </div>
                        {output}
                    </div>
                )}
            </div>
        </div>
    );
}