import { cn } from "@utils";
import Input from "../base/Input";

export interface Props  {
  size?: string;
  class?: string;
}

export default function SubscribeForm({ size="md", class: externalClass, ...props }: Props) {
  const formClass = cn(
    "flex w-full flex-col gap-3 sm:flex-row",
    externalClass
  );

  return (
    <form
      method="POST"
      name="subscribe"
      class={formClass}
      data-netlify="true"
      netlify-honeypot="bot-field"
      {...props}
    >
      {/* Hidden for Netlify Bot Protection */}
      <input type="hidden" name="form-name" value="subscribe" />
      <div hidden>
        <label>
          Don’t fill this out: <input name="bot-field" />
        </label>
      </div>

      {/* Premium Input */}
      <Input
        size={size}
        type="email"
        name="email"
        required
        buttonLabel="Send"
        placeholder="you@example.com"
        aria-label="Your email address"
      />
    </form>
  );
}
