"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EndpointConfig } from "@/lib/endpoints";

interface Props {
  endpoints: EndpointConfig[];
  value: string;
  onChange: (id: string) => void;
}

export function EndpointPicker({ endpoints, value, onChange }: Props) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select an endpoint" />
      </SelectTrigger>
      <SelectContent>
        {endpoints.map((ep) => (
          <SelectItem key={ep.id} value={ep.id}>
            <div className="flex flex-col">
              <span>{ep.label}</span>
              <span className="text-xs text-muted-foreground">{ep.description}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
