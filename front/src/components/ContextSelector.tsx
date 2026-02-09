import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* Backend-aligned context map */
const CONTEXTS = {
  Punjab: {
    Jalandhar: ["Civil_Hospital"],
  },
};

interface ContextSelectorProps {
  state: string;
  city: string;
  hospital: string;
  onStateChange: (value: string) => void;
  onCityChange: (value: string) => void;
  onHospitalChange: (value: string) => void;
}

export function ContextSelector({
  state,
  city,
  hospital,
  onStateChange,
  onCityChange,
  onHospitalChange,
}: ContextSelectorProps) {
  const states = Object.keys(CONTEXTS);
  const cities = state ? Object.keys(CONTEXTS[state]) : [];
  const hospitals =
    state && city ? CONTEXTS[state][city] : [];

  return (
    <Card>
      <CardContent className="space-y-4 pt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide">
          Context Selection
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* STATE */}
          <div>
            <Label>State</Label>
            <Select
              value={state}
              onValueChange={(val) => {
                onStateChange(val);
                onCityChange("");
                onHospitalChange("");
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent>
                {states.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* CITY */}
          <div>
            <Label>City</Label>
            <Select
              value={city}
              onValueChange={(val) => {
                onCityChange(val);
                onHospitalChange("");
              }}
              disabled={!state}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* HOSPITAL */}
          <div>
            <Label>Hospital</Label>
            <Select
              value={hospital}
              onValueChange={onHospitalChange}
              disabled={!city}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Hospital" />
              </SelectTrigger>
              <SelectContent>
                {hospitals.map((h) => (
                  <SelectItem key={h} value={h}>
                    {h}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
