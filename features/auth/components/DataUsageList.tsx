import { FileText, History, ShieldCheck, User } from "lucide-react";
import { FieldSeparator } from "@/components/ui/field";
import { Item, ItemContent, ItemGroup, ItemMedia } from "@/components/ui/item";

const sharedDataUsageItems = [
  {
    icon: ShieldCheck,
    text: "Nothing from your YouTube history, subscriptions or Gmail.",
  },
  {
    icon: FileText,
    text: "None of your notes. Hush doesn't save them, so copy or download them when they're ready.",
  },
  {
    icon: History,
    text: "Your Hush history, so you can find videos again. Clear it anytime.",
  },
];

type DataUsageListProps = {
  accountItemText: string;
  className?: string;
};

export function DataUsageList({
  accountItemText,
  className,
}: DataUsageListProps) {
  const dataUsageItems = [
    { icon: User, text: accountItemText },
    ...sharedDataUsageItems,
  ];

  return (
    <div className={className}>
      <FieldSeparator className="my-0 text-xs">What Hush uses</FieldSeparator>

      <ItemGroup className="mt-6 gap-3">
        {dataUsageItems.map(({ icon: Icon, text }) => (
          <Item
            key={text}
            role="listitem"
            size="xs"
            className="flex-nowrap items-start gap-3 p-0 text-zinc-700 dark:text-zinc-300"
          >
            <ItemMedia variant="icon" className="mt-0.5">
              <Icon aria-hidden />
            </ItemMedia>
            <ItemContent className="leading-normal">{text}</ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </div>
  );
}
