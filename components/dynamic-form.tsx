"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EndpointConfig, FieldConfig } from "@/lib/endpoints";
import { Loader2, Send, ChevronDown, ChevronUp } from "lucide-react";

interface Props {
  endpoint: EndpointConfig;
  isLoading: boolean;
  onSubmit: (values: Record<string, unknown>) => void;
}

export function DynamicForm({ endpoint, isLoading, onSubmit }: Props) {
  const [values, setValues] = useState<Record<string, string | number>>({});
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    const defaults: Record<string, string | number> = {};
    endpoint.fields.forEach((f) => {
      if (f.defaultValue !== undefined) defaults[f.name] = f.defaultValue;
    });
    setValues(defaults);
  }, [endpoint]);

  const mainFields = endpoint.fields.filter((f) => f.group !== "auth");
  const authFields = endpoint.fields.filter((f) => f.group === "auth");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  const updateField = (name: string, value: string | number) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const renderField = (field: FieldConfig) => {
    if (field.type === "select" && field.options) {
      return (
        <Select
          value={String(values[field.name] ?? "")}
          onValueChange={(v) => updateField(field.name, v)}
        >
          <SelectTrigger>
            <SelectValue placeholder={field.placeholder || `Select ${field.label}`} />
          </SelectTrigger>
          <SelectContent>
            {field.options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }

    return (
      <Input
        type={field.type === "number" ? "number" : "text"}
        placeholder={field.placeholder}
        required={field.required}
        min={field.min}
        max={field.max}
        value={values[field.name] ?? ""}
        onChange={(e) =>
          updateField(
            field.name,
            field.type === "number" ? Number(e.target.value) : e.target.value
          )
        }
      />
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {mainFields.map((field) => (
          <div key={field.name} className="space-y-1.5">
            <Label htmlFor={field.name}>
              {field.label}
              {field.required && <span className="text-destructive ml-1">*</span>}
            </Label>
            {renderField(field)}
          </div>
        ))}
      </div>

      {authFields.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setShowAuth(!showAuth)}
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {showAuth ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            Authentication (optional)
          </button>
          {showAuth && (
            <div className="grid gap-4 sm:grid-cols-2 mt-3">
              {authFields.map((field) => (
                <div key={field.name} className="space-y-1.5">
                  <Label htmlFor={field.name}>{field.label}</Label>
                  {renderField(field)}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Send className="mr-2 h-4 w-4" />
        )}
        {isLoading ? "Scraping..." : "Scrape"}
      </Button>
    </form>
  );
}
