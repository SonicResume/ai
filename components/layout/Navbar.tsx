"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
{ name: "Home", href: "/" },
{ name: "Services", href: "/services" },
{ name: "Blog", href: "/blog" },
{ name: "Catalog", href: "/catalog" },
{ name: "Store", href: "/store" },
{ name: "About", href: "/about" },
{ name: "Contact", href: "/contact" },
{ name: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <Link
            href="/"
            className="brand"
            onClick={() => setOpen(false)}
          >
            <div className="logo">
              <Image
                src="/logo.png"
                alt="SonicResume"
                width={42}
                height={42}
                priority
              />
            </div>

            <div className="brand-copy">
              <span className="brand-name">SonicResume</span>
              <span className="brand-sub">GROUP</span>
            </div>
          </Link>

          <button
            type="button"
            className={`menu-button ${open ? "open" : ""}`}
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div className={`menu-overlay ${open ? "visible" : ""}`}>
        <div className="menu-panel">
          <div className="menu-top">
            <span>MENU</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              ×
            </button>
          </div>

          <nav className="menu-list">
            {links.map((link, index) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`menu-item ${active ? "active" : ""}`}
                  onClick={() => setOpen(false)}
                >
                  <span className="number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="menu-name">
                    {link.name}
                  </span>

                  <span className="menu-arrow">↗</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;

          width: 100%;

          background: #ffffff;

          border-bottom: 1px solid #e8e8e8;
        }

        .navbar-inner {
          width: min(1240px, calc(100% - 40px));
          height: 76px;

          margin: 0 auto;

          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 11px;

          text-decoration: none;
        }

        .logo {
          width: 42px;
          height: 42px;

          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo :global(img) {
          display: block;

          width: 42px;
          height: 42px;

          object-fit: contain;
        }

        .brand-copy {
          display: flex;
          flex-direction: column;
        }

        .brand-name {
          color: #111111;

          font-size: 16px;
          line-height: 18px;

          font-weight: 800;
          letter-spacing: -0.4px;
        }

        .brand-sub {
          margin-top: 4px;

          color: #888888;

          font-size: 7px;
          line-height: 8px;

          font-weight: 700;
          letter-spacing: 3px;
        }

        /* MENU BUTTON */

        .menu-button {
          width: 46px;
          height: 46px;

          padding: 0;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          gap: 5px;

          border: 1px solid #dddddd;
          border-radius: 50%;

          background: #ffffff;

          cursor: pointer;

          transition:
            background 0.2s ease,
            border-color 0.2s ease,
            transform 0.2s ease;
        }

        .menu-button:hover {
          background: #f5f5f5;
          border-color: #c8c8c8;
        }

        .menu-button span {
          width: 17px;
          height: 1.5px;

          background: #111111;

          transition:
            transform 0.25s ease,
            opacity 0.2s ease;
        }

        .menu-button.open span:nth-child(1) {
          transform: translateY(6.5px) rotate(45deg);
        }

        .menu-button.open span:nth-child(2) {
          opacity: 0;
        }

        .menu-button.open span:nth-child(3) {
          transform: translateY(-6.5px) rotate(-45deg);
        }

        /* OVERLAY */

        .menu-overlay {
          position: fixed;
          inset: 0;

          z-index: 999;

          visibility: hidden;
          opacity: 0;

          background: rgba(255, 255, 255, 0.98);

          transition:
            opacity 0.25s ease,
            visibility 0.25s ease;
        }

        .menu-overlay.visible {
          visibility: visible;
          opacity: 1;
        }

        .menu-panel {
          width: min(1240px, calc(100% - 40px));

          min-height: 100%;

          margin: 0 auto;

          padding-top: 100px;
        }

        .menu-top {
          display: flex;
          align-items: center;
          justify-content: space-between;

          padding-bottom: 20px;

          border-bottom: 1px solid #dddddd;
        }

        .menu-top span {
          color: #888888;

          font-size: 11px;
          font-weight: 700;

          letter-spacing: 2px;
        }

        .menu-top button {
          border: 0;

          background: transparent;

          color: #111111;

          font-size: 32px;
          font-weight: 300;

          line-height: 1;

          cursor: pointer;
        }

        /* MENU ITEMS */

        .menu-list {
          display: flex;
          flex-direction: column;
        }

        .menu-item {
          display: grid;

          grid-template-columns: 70px 1fr auto;

          align-items: center;

          min-height: 92px;

          border-bottom: 1px solid #e5e5e5;

          color: #111111;

          text-decoration: none;

          transition:
            padding 0.2s ease,
            background 0.2s ease;
        }

        .menu-item:hover {
          padding-left: 12px;
          background: #fafafa;
        }

        .number {
          color: #999999;

          font-size: 11px;
          font-weight: 600;
        }

        .menu-name {
          font-size: clamp(28px, 4vw, 48px);

          font-weight: 700;

          letter-spacing: -1.5px;
        }

        .menu-arrow {
          color: #888888;

          font-size: 24px;

          transition:
            color 0.2s ease,
            transform 0.2s ease;
        }

        .menu-item:hover .menu-arrow {
          color: #111111;
          transform: translate(3px, -3px);
        }

        .menu-item.active .menu-name {
          color: #111111;
        }

        .menu-item.active .number {
          color: #4f86c6;
        }

        @media (max-width: 600px) {
          .navbar-inner {
            width: calc(100% - 24px);
            height: 68px;
          }

          .logo,
          .logo :global(img) {
            width: 36px;
            height: 36px;
          }

          .brand-name {
            font-size: 14px;
          }

          .brand-sub {
            font-size: 6px;
          }

          .menu-button {
            width: 42px;
            height: 42px;
          }

          .menu-panel {
            width: calc(100% - 32px);
            padding-top: 88px;
          }

          .menu-item {
            grid-template-columns: 42px 1fr auto;
            min-height: 78px;
          }

          .menu-name {
            font-size: 30px;
          }
        }
      `}</style>
    </>
  );
}
