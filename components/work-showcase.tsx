import { WorkExperience } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";
import DateRange from "./date-range";

interface WorkShowcaseProps {
  experience: WorkExperience;
  whetherlast: boolean;
}

export default function WorkShowcase({
  experience,
  whetherlast,
}: WorkShowcaseProps) {
  return (
    <div className="">
      <div className="space-y-2 ">
        <div className="flex flex-col sm:flex-row justify-between">
          <div className="flex items-center space-x-4 mb-2 sm:mb-0">
            <Avatar>
              {experience.logo ? (
                <AvatarImage src={experience.logo} alt={`${experience.company} logo`} />
              ) : null}
              <AvatarFallback>
                {experience.company
                  .split(/\s+/)
                  .filter((w) => /^[A-Za-z]/.test(w))
                  .slice(0, 2)
                  .map((w) => w[0])
                  .join("")
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <h3 className="font-semibold leading-none tracking-tight">
              {experience.company}
            </h3>
          </div>
          <DateRange date={experience.years} />
        </div>
        <p className="text-sm text-muted-foreground pb-2">
          {experience.description}
        </p>
        {whetherlast ? <></> : <Separator />}
      </div>
    </div>
  );
}
