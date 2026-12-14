import { useId, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { brand } from "@/data/site-facts";
import { track } from "@/lib/analytics";

/** Free key from web3forms.com. Without it, the form opens WhatsApp with the message filled in. */
const FORM_KEY: string | undefined = import.meta.env.VITE_FORM_KEY;

const interests = { service: "A service for my business", course: "A course", internship: "An internship", workshop: "The AI Agent workshop" };
export type Interest = keyof typeof interests;

interface EnquiryFormProps {
  /** Short version: name, phone and interest only. */
  callback?: boolean;
  interest?: Interest;
  /** The exact item, e.g. "Data Science course". */
  topic?: string;
}

const fieldClass = "h-12 text-base md:text-base";

const EnquiryForm = ({ callback = false, interest = "course", topic }: EnquiryFormProps) => {
  const id = useId();
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
    // Hidden field that only bots fill in
    if (data.botcheck) return;

    const found: Record<string, string> = {};
    if (data.name.length < 2) found.name = "Please enter your name.";
    if (!/^\+?\d{10,14}$/.test(data.phone.replace(/[\s()-]/g, ""))) found.phone = "Please enter a phone number with at least 10 digits.";
    if (!callback && !/^\S+@\S+\.\S+$/.test(data.email)) found.email = "Please enter an email address like name@example.com.";
    if (!callback && data.message.length < 5) found.message = "Please tell us briefly how we can help.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const about = interests[data.interest as Interest] + (topic ? ` (${topic})` : "");
    if (!FORM_KEY) {
      const text = [
        `Hi Aspireedge, I'm ${data.name}.`, `Interested in: ${about}`, `Phone: ${data.phone}`,
        data.email && `Email: ${data.email}`, data.message,
      ].filter(Boolean).join("\n");
      track("whatsapp_click", { label: "form" });
      window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject: `${callback ? "Callback request" : "Website enquiry"}: ${about}`,
          from_name: "Aspireedge website",
          name: data.name, phone: data.phone, email: data.email, interest: about, message: data.message, page: location.href,
        }),
      });
      if (!res.ok || !(await res.json()).success) throw new Error("not accepted");
      track("form_submit", { interest: data.interest, form: callback ? "callback" : "enquiry" });
      navigate("/thank-you");
    } catch {
      setStatus("failed");
    }
  };

  const field = (name: string, label: string, props: React.ComponentProps<"input">) => (
    <div>
      <label htmlFor={`${id}-${name}`} className="block font-medium mb-1.5">
        {label}
      </label>
      <Input
        id={`${id}-${name}`}
        name={name}
        className={fieldClass}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${id}-${name}-error` : undefined}
        required
        {...props}
      />
      {error(name)}
    </div>
  );
  const error = (name: string) =>
    errors[name] && (
      <p id={`${id}-${name}-error`} className="text-red-700 mt-1">
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 text-left">
      {field("name", "Name", { autoComplete: "name" })}
      {field("phone", "Phone or WhatsApp number", { type: "tel", autoComplete: "tel", inputMode: "tel" })}
      {!callback && field("email", "Email", { type: "email", autoComplete: "email" })}
      <div>
        <label htmlFor={`${id}-interest`} className="block font-medium mb-1.5">
          I'm interested in
        </label>
        <select
          id={`${id}-interest`}
          name="interest"
          defaultValue={interest}
          className="h-12 w-full rounded-md border border-input bg-background px-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {Object.entries(interests).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      {!callback && (
        <div>
          <label htmlFor={`${id}-message`} className="block font-medium mb-1.5">
            Message
          </label>
          <Textarea
            id={`${id}-message`}
            name="message"
            rows={5}
            className="text-base"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${id}-message-error` : undefined}
            required
          />
          {error("message")}
        </div>
      )}
      <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <Button type="submit" variant="hero" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
        {status === "sending" ? (
          <>
            Sending <Loader2 className="animate-spin" aria-hidden="true" />
          </>
        ) : (
          <>
            {FORM_KEY ? (callback ? "Request a callback" : "Send message") : "Send on WhatsApp"} <Send aria-hidden="true" />
          </>
        )}
      </Button>
      <div role="status" aria-live="polite">
        {status === "failed" && (
          <p className="text-red-700">
            Your message could not be sent. Please try again, or call or WhatsApp {brand.phone}.
          </p>
        )}
      </div>
      <p className="text-muted-foreground">We only use your details to reply to you. See our privacy policy.</p>
    </form>
  );
};

export default EnquiryForm;
