//import "./App.css";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod/v4";
import { useState } from "react";

const testSchema = z.object({
  file: z
    .file()
    .max(5_000_000, { message: "File too large (max 5MB)" })
    .mime(["image/png", "image/jpeg"], { message: "Only PNG and JPEG allowed" }),
});

type TestFormValues = z.infer<typeof testSchema>;

function App() {
  const form = useForm<TestFormValues>({
    resolver: zodResolver(testSchema),
    mode: "onChange",
  });

  const [done, setDone] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(() => setDone(true))}>
          <FormField
            control={form.control}
            name="file"
            render={({ field: { ...fieldProps } }) => (
              <FormItem className="grid gap-2">
                <FormLabel>Upload an image here</FormLabel>
                <FormControl>
                  <div className="flex flex-col gap-2">
                    <p className="mb-2 text-lg">Click below to add an image</p>

                    <Input
                      id="file"
                      type="file"
                      className=""
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        fieldProps.onChange(file);
                      }}
                      value=""
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Submit</Button>
        </form>
      </Form>
      {done && <p>Upload successful!</p>}
    </div>
  );
}

export default App;
