import { PageHeader } from "@/components/page-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { SendHorizonal } from "lucide-react";

const messages = [
  {
    user: "Alex",
    avatar: "https://picsum.photos/seed/alex/40/40",
    text: "Hey, how's the integration with the new API going?",
    timestamp: "10:30 AM",
    isCurrentUser: false,
  },
  {
    user: "You",
    avatar: "https://picsum.photos/seed/user-avatar/40/40",
    text: "It's going well! I'm just working on the final error handling logic.",
    timestamp: "10:31 AM",
    isCurrentUser: true,
  },
  {
    user: "Alex",
    avatar: "https://picsum.photos/seed/alex/40/40",
    text: "Great to hear. Let me know if you need another pair of eyes on it.",
    timestamp: "10:32 AM",
    isCurrentUser: false,
  },
  {
    user: "You",
    avatar: "https://picsum.photos/seed/user-avatar/40/40",
    text: "Will do, thanks!",
    timestamp: "10:32 AM",
    isCurrentUser: true,
  },
];

export default function ChatPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-theme(spacing.14)-theme(spacing.12))]">
      <PageHeader
        title="Chat"
        description="Integrate with external services for real-time communication."
      />
      <div className="flex-grow py-4">
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle>#general-channel</CardTitle>
            </CardHeader>
          <CardContent className="flex-grow p-0">
            <ScrollArea className="h-full px-6">
              <div className="space-y-6">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex items-start gap-3",
                      message.isCurrentUser && "flex-row-reverse"
                    )}
                  >
                    <Avatar>
                      <AvatarImage src={message.avatar} />
                      <AvatarFallback>{message.user.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className={cn("flex flex-col", message.isCurrentUser ? "items-end" : "items-start")}>
                      <div
                        className={cn(
                          "max-w-xs rounded-lg p-3 text-sm",
                          message.isCurrentUser
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        )}
                      >
                        <p>{message.text}</p>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {message.user}, {message.timestamp}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter className="pt-6">
            <div className="relative w-full">
              <Input placeholder="Type a message..." className="pr-16" />
              <Button size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-12">
                <SendHorizonal className="h-4 w-4" />
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
