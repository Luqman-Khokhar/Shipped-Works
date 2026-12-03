import { buttonClass } from "@/components/ui/buttonClass";
import { Message } from "@/components/ui/Message";

export function ErrorPage() {
  return (
    <Message
      title="This page failed to load"
      text="Something went wrong while showing it. Reloading usually fixes it."
      action={
        <button type="button" onClick={() => window.location.reload()} className={buttonClass()}>
          Reload page
        </button>
      }
    />
  );
}
