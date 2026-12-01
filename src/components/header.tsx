import { ScrambleText } from "@/components/scramble-text";
import { Building2, MapPin } from "lucide-react";

export function Header() {
    return (
        <header className="mb-16 space-y-4">
            <h1 className="text-4xl font-bold mb-4 animate-fade-in text-white">
                <span className="inline-block">
                    <ScrambleText text="HARSHAVARDHAN VADLURI" />
                </span>
            </h1>
            <div className="flex flex-col gap-2 text-gray-400">
                <div className="flex items-center gap-2">hyderabad, india</div>
                <div className="flex items-center gap-2">software engineer</div>
            </div>
            <div className="space-y-4 leading-relaxed tracking-wider animate-fade-in-up">
                <p>
                    I build things, break things, and occasionally make them
                    work.
                </p>
                <p>
                    Full-stack developer focused on building useful software and
                    integrating AI into real-world products. Curious about
                    systems, obsessed with figuring out how things work under
                    the hood.
                </p>
                <p>
                    Currently turning caffeine, code, and questionable amounts
                    of debugging into software.
                </p>
            </div>
        </header>
    );
}
