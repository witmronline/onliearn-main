import Button from "../base/Button";
import { cnWith, cn } from "@utils";

export default function ContactForm({ ...props }) {
  const labelClass = "text-base-content mb-2 block pl-2 text-sm font-medium";
  const inputClass = cn([
    "input",
    "border-2 w-full rounded-xl",
    "text-base-content placeholder:text-base-content/60",
    "focus-within:outline-none",
  ]);
  const textareaClass = cn([
    "textarea w-full resize-none",
    "border-2 rounded-xl",
    "text-base-content placeholder:text-base-content/60",
    "focus-within:outline-none",
  ]);

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      class={cn([
        "grid grid-cols-1 gap-6 text-left md:grid-cols-2",
        [(props?.class, props?.["class:list"])].filter(Boolean),
      ])}
      {...props}
    >
      {/* <!-- Netlify Honeypot --> */}
      <input type="hidden" name="form-name" value="contact" />
      <div hidden>
        <label>
          Don’t fill this out:
          <input name="bot-field" />
        </label>
      </div>

      {/* <!-- Name --> */}
      <label>
        <span class={labelClass}>Name</span>
        <input
          type="text"
          name="name"
          required
          placeholder="Your full name"
          autocomplete="name"
          class={inputClass}
        />
      </label>

      {/* <!-- Email --> */}
      <label>
        <span class={labelClass}>Email</span>
        <input
          type="email"
          name="email"
          required
          placeholder="you@example.com"
          autocomplete="email"
          class={inputClass}
        />
      </label>

      {/* <!-- Subject --> */}
      <label>
        <span class={labelClass}>Subject</span>
        <input
          type="text"
          name="subject"
          placeholder="What’s this about?"
          class={inputClass}
        />
      </label>

      {/* <!-- Company --> */}
      <label>
        <span class={labelClass}>Company / Website (Optional)</span>
        <input
          type="text"
          name="company"
          placeholder="yourwebsite.com"
          autocomplete="organization"
          class={inputClass}
        />
      </label>

      {/* <!-- Message --> */}
      <label class="md:col-span-2">
        <span class={labelClass}>Message</span>
        <textarea
          name="message"
          rows={6}
          required
          placeholder="Write your message here..."
          class={textareaClass}
        ></textarea>
      </label>

      {/* <!-- Submit Button --> */}
      <div class="text-center md:col-span-2">
        <Button type="submit" class="rounded-full px-8 py-3">
          Send Message
        </Button>
      </div>
    </form>
  );
}
