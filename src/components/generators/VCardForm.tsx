import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { VCardData } from "@/types/vcard";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const vCardSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().optional(),
  mobile: z.string().optional(),
  email: z.email("Invalid email").or(z.literal("")).optional(),
  company: z.string().optional(),
  title: z.string().optional(),
  website: z.url("Invalid URL").or(z.literal("")).optional(),
  street: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zip: z.string().optional(),
  country: z.string().optional(),
  note: z.string().optional(),
  bloodGroup: z.enum(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", ""]).optional(),
  emergencyContactName: z.string().optional(),
  emergencyContactPhone: z.string().optional(),
});

interface VCardFormProps {
  data: VCardData;
  onChange: (data: VCardData) => void;
}

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export function VCardForm({ data, onChange }: VCardFormProps) {
  const form = useForm<z.infer<typeof vCardSchema>>({
    resolver: zodResolver(vCardSchema),
    defaultValues: {
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone ?? "",
      mobile: data.mobile ?? "",
      email: data.email ?? "",
      company: data.company ?? "",
      title: data.title ?? "",
      website: data.website ?? "",
      street: data.street ?? "",
      city: data.city ?? "",
      state: data.state ?? "",
      zip: data.zip ?? "",
      country: data.country ?? "",
      note: data.note ?? "",
      bloodGroup: data.bloodGroup ?? "",
      emergencyContactName: data.emergencyContactName ?? "",
      emergencyContactPhone: data.emergencyContactPhone ?? "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/incompatible-library
    const subscription = form.watch((values) => {
      onChange(values as VCardData);
    });
    return () => subscription.unsubscribe();
  }, [form, onChange]);

  return (
    <Form {...form}>
      <form className="space-y-6">
        <Section title="Personal">
          <div className="grid grid-cols-2 gap-3">
            <TextField control={form.control} name="firstName" label="First Name" required />
            <TextField control={form.control} name="lastName" label="Last Name" required />
          </div>
        </Section>

        <Section title="Contact">
          <TextField control={form.control} name="phone" label="Phone" type="tel" />
          <TextField control={form.control} name="mobile" label="Mobile" type="tel" />
          <TextField control={form.control} name="email" label="Email" type="email" />
          <TextField control={form.control} name="website" label="Website" type="url" />
        </Section>

        <Section title="Professional">
          <TextField control={form.control} name="company" label="Company" />
          <TextField control={form.control} name="title" label="Job Title" />
        </Section>

        <Section title="Address">
          <TextField control={form.control} name="street" label="Street" />
          <div className="grid grid-cols-2 gap-3">
            <TextField control={form.control} name="city" label="City" />
            <TextField control={form.control} name="state" label="State" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <TextField control={form.control} name="zip" label="ZIP" />
            <TextField control={form.control} name="country" label="Country" />
          </div>
        </Section>

        <Section title="Medical / Emergency">
          <FormField
            control={form.control}
            name="bloodGroup"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Blood Group</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {BLOOD_GROUPS.map((bg) => (
                      <SelectItem key={bg} value={bg}>
                        {bg}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <TextField control={form.control} name="emergencyContactName" label="Emergency Contact Name" />
          <TextField control={form.control} name="emergencyContactPhone" label="Emergency Contact Phone" type="tel" />
        </Section>

        <Section title="Notes">
          <FormField
            control={form.control}
            name="note"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    {...field}
                    placeholder="Additional notes..."
                    rows={3}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </Section>
      </form>
    </Form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {children}
    </div>
  );
}

function TextField({
  control,
  name,
  label,
  type = "text",
  required = false,
}: {
  control: ReturnType<typeof useForm<z.infer<typeof vCardSchema>>>["control"];
  name: keyof z.infer<typeof vCardSchema>;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}{required && <span className="text-destructive"> *</span>}</FormLabel>
          <FormControl>
            <Input type={type} {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
