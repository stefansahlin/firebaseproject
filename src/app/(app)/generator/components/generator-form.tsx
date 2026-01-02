"use client";

import { useFormState, useFormStatus } from "react-dom";
import { generateModuleAction } from "@/app/(app)/generator/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Bot, Clipboard, Code, Loader2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-4 w-4" />
          Generate Module
        </>
      )}
    </Button>
  );
}

export function GeneratorForm() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [initialState, setInitialState] = useState({
    message: "",
    data: null,
  });

  const [state, formAction] = useFormState(generateModuleAction, initialState);

  useEffect(() => {
    if (state.message && !state.data) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      });
    }
    if (state.message && state.data) {
        formRef.current?.reset();
    }
  }, [state, toast]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
        title: "Copied to clipboard!",
        description: "The module code has been copied."
    })
  };


  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <form ref={formRef} action={formAction}>
          <Card>
            <CardHeader>
              <CardTitle>Module Details</CardTitle>
              <CardDescription>
                Describe the module you want to create.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="prompt">Prompt</Label>
                <Textarea
                  id="prompt"
                  name="prompt"
                  placeholder="e.g., A user profile card with an avatar, name, and email."
                  rows={5}
                  required
                />
                {state.issues && (
                  <p className="text-sm font-medium text-destructive">
                    {state.issues[0]}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="userRole">User Role</Label>
                <Select name="userRole" defaultValue="admin">
                  <SelectTrigger id="userRole">
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="editor">Editor</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="abTestCohort">A/B Test Cohort</Label>
                <Select name="abTestCohort" defaultValue="A">
                  <SelectTrigger id="abTestCohort">
                    <SelectValue placeholder="Select cohort" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A">Cohort A</SelectItem>
                    <SelectItem value="B">Cohort B</SelectItem>
                    <SelectItem value="C">Cohort C</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </Card>
        </form>
      </div>

      <div className="lg:col-span-2">
        <Card className="min-h-full">
          <CardHeader>
            <CardTitle>Generated Module</CardTitle>
            <CardDescription>
              The output of the AI generation will appear here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {state.data ? (
              <div className="space-y-6">
                <div>
                    <h3 className="font-semibold mb-2">Explanation</h3>
                    <p className="text-sm text-muted-foreground">{state.data.explanation}</p>
                </div>
                <Separator />
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="font-semibold">Generated Code</h3>
                        <Button variant="ghost" size="sm" onClick={() => copyToClipboard(state.data.moduleCode)}>
                            <Clipboard className="mr-2 h-4 w-4" />
                            Copy
                        </Button>
                    </div>
                     <CardDescription className="text-xs mb-4">Note: The AI is configured to generate Material UI components, which may differ from this app's style.</CardDescription>
                    <div className="bg-muted rounded-md p-4 text-sm font-code overflow-x-auto">
                        <pre><code>{state.data.moduleCode}</code></pre>
                    </div>
                </div>
              </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-12 border-2 border-dashed rounded-lg">
                    <Code className="h-12 w-12 mb-4"/>
                    <p>Your generated code will be displayed here.</p>
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
