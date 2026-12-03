import { Link } from "react-router-dom";
import { buttonClass } from "@/components/ui/buttonClass";
import { Message } from "@/components/ui/Message";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function NotFoundPage() {
  useDocumentTitle("Page not found");
  return (
    <Message
      title="Page not found"
      text="That address does not match a page or project here."
      action={
        <Link to="/" className={buttonClass()}>
          See all projects
        </Link>
      }
    />
  );
}
