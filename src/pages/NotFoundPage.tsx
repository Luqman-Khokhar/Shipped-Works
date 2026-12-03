import { Link } from "react-router-dom";
import { Footer } from "@/components/layout/Footer";
import { Message } from "@/components/ui/Message";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function NotFoundPage() {
  useDocumentTitle("Page not found");
  return (
    <>
      <Message
        title="Page not found"
        text="That address does not match a page or project here."
        action={
          <Link to="/" className="text-link">
            See all projects
          </Link>
        }
      />
      <Footer />
    </>
  );
}
