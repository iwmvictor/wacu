import Link from "next/link";
import React from "react";
import "@/style/component.scss";

const Footer = () => {
  return (
    <>
      <div className="footer">
        <div className="container">
          <div className="content">
            <div className="top__content">
              <div className="div_l">
                <Link href="/">
                  <img src="/images/brand/logo.svg" alt="Wacu__logo_full" />
                </Link>
                <p>
                  Wacu is a Rwanda-based creative commerce platform connecting
                  people with handcrafted, personalized, and creator-made
                  products.
                </p>
                <p className="copy">
                  &copy; {new Date().getFullYear()} Wacu Shop.
                </p>
              </div>
              <div className="div_r">
                <ul>
                  <li><Link href="/"><span>Home</span></Link></li>
                  <li><Link href="/shop"><span>Shop</span></Link></li>
                  <li><Link href="/account"><span>Account</span></Link></li>
                  <li><Link href="/contact"><span>Contact</span></Link></li>
                </ul>
                <ul>
                  <li><Link href="https://instagram.com" target="_blank"><span>Instagram</span></Link></li>
                  <li><Link href="https://linkedin.com" target="_blank"><span>Linkedin</span></Link></li>
                  <li><Link href="https://twitter.com" target="_blank"><span>Twitter</span></Link></li>
                  <li><Link href="https://facebook.com" target="_blank"><span>Facebook</span></Link></li>
                </ul>
              </div>
            </div>
            <div className="bottom__content">
              <img src="/images/brand/logo.svg" alt="Wacu__logo" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
