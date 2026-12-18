"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTransitionRouter } from "next-view-transitions";



const items = [
  { href: "/", label: "Profession" },
  { href: "/lifestyle", label: "Lifestyle" },
  { href: "/blog", label: "Journal" },
];

export default function MainNav() {

   const router = useTransitionRouter();

  function slideInOut() {
    document.documentElement.animate(
      [
        {
          opacity: 1,
          transform: "translateY(0)",
        },
        {
          opacity: 0.2,
          transform: "translateY(-35%)",
        },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.87, 0, 0.13, 1)",
        fill: "forwards",
        pseudoElement: "::view-transition-old(root)",
      }
    );

    document.documentElement.animate(
      [
        {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        },
        {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 0%, 0% 0%)",
        },
      ],
      {
        duration: 1500,
        easing: "cubic-bezier(0.87, 0, 0.13, 1)",
        fill: "forwards",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  }
  const pathname = usePathname();
  return (
    <nav className="main-nav" aria-label="Main navigation">
      <div className="nav-wrap">
        <Link href="/" className="nav-brand">
          FK<span>.</span>
        </Link>
        <div className="nav-items">
          {items.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/" || pathname.startsWith("/proffession")
                : pathname === item.href;
            return (

              <a
            onClick={(e) => {
              e.preventDefault();
              router.push(item.href, {
                onTransitionReady: slideInOut,
              });
            }}
            href={item.href}

             className={active ? "active" : ""}
                aria-current={active ? "page" : undefined}
          >
           {item.label}
          </a>
             
            );
          })}
        </div>
        <a className="nav-contact" href="mailto:hello@example.com">
          Let’s connect <span>↗</span>
        </a>
      </div>
    </nav>
  );
}
