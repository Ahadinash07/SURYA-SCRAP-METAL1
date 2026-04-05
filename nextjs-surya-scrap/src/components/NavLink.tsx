import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href?: string;
  to?: string;
  className?: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ className, href, to, children, onClick, ...props }, ref) => {
    const linkHref = href || to || "#";
    
    const handleClick = (e: React.MouseEvent) => {
      if (linkHref.startsWith("#")) {
        e.preventDefault();
        const element = document.querySelector(linkHref);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
      if (onClick) {
        onClick(e);
      }
    };

    return (
      <a
        ref={ref}
        href={linkHref}
        className={cn(className)}
        onClick={handleClick}
        {...props}
      >
        {children}
      </a>
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };
