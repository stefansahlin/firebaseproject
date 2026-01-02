import { PageHeader } from "@/components/page-header";
import { GeneratorForm } from "./components/generator-form";

export default function GeneratorPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="AI Module Generator"
        description="Use the power of AI to generate React components based on your text prompts. Specify user roles and A/B cohorts to tailor the output."
      />
      <GeneratorForm />
    </div>
  );
}
