import React from "react";

const footerLinks = [
  { label: "HOME", href: "/" },
  { label: "PRODUCTS", href: "/products" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

export default function Footer() {
  return (
    <>
      <style>{`
        .ub-footer{position:relative;overflow:hidden;padding:64px clamp(22px,6vw,88px) 24px;color:#fff;background:#080808;font-family:'Manrope',Arial,sans-serif}
        .ub-footer *{box-sizing:border-box}.ub-footer a{color:inherit;text-decoration:none}
        .ub-footer-main{display:grid;grid-template-columns:1.25fr .75fr .9fr;gap:50px;padding-bottom:68px}
        .ub-footer-logo{display:inline-block;font-size:clamp(30px,4vw,48px);line-height:.9;font-weight:800;letter-spacing:-.1em}
        .ub-footer-logo sup{margin-left:4px;font-size:10px;letter-spacing:0}
        .ub-footer-statement{max-width:290px;margin:22px 0 0;color:#929292;font-size:11px;line-height:1.9}
        .ub-footer-label{display:block;margin:5px 0 20px;color:#777;font-size:8px;font-weight:800;letter-spacing:.16em}
        .ub-footer-nav{display:flex;flex-direction:column;align-items:flex-start;gap:13px}
        .ub-footer-nav a,.ub-footer-contact a{color:#e8e8e8;font-size:11px;font-weight:600;transition:color .2s}
        .ub-footer-nav a:hover,.ub-footer-contact a:hover{color:#888}
        .ub-footer-contact p{max-width:220px;margin:0 0 15px;color:#929292;font-size:10px;line-height:1.8}
        .ub-footer-mail{display:inline-block;padding-bottom:6px;border-bottom:1px solid #777}
        .ub-footer-bottom{display:flex;justify-content:space-between;align-items:center;gap:18px;padding-top:18px;border-top:1px solid #292929;color:#777;font-size:8px;font-weight:800;letter-spacing:.12em}
        .ub-footer-bottom a{color:#aaa}.ub-footer-bottom a:hover{color:#fff}
        @media(max-width:700px){.ub-footer{padding:48px 20px 20px}.ub-footer-main{grid-template-columns:1fr 1fr;gap:38px 24px;padding-bottom:45px}.ub-footer-brand-block{grid-column:1/-1}.ub-footer-statement{max-width:330px}.ub-footer-bottom{flex-wrap:wrap;font-size:7px}}
        @media(max-width:390px){.ub-footer-main{gap:30px 15px}.ub-footer-nav a,.ub-footer-contact a{font-size:10px}.ub-footer-bottom span:last-child{width:100%}}
      `}</style>
      <footer className="ub-footer">
        <div className="ub-footer-main">
          <div className="ub-footer-brand-block">
            <a href="/" className="ub-footer-logo">BHARAT<sup>Series 01</sup></a>
            <p className="ub-footer-statement">
              Lighting. Objects. New possibilities. We make ordinary things interesting through thoughtful product design.
            </p>
          </div>
          <div>
            <span className="ub-footer-label">EXPLORE</span>
            <nav className="ub-footer-nav" aria-label="Footer navigation">
              {footerLinks.map((link) => <a href={link.href} key={link.label}>{link.label}</a>)}
            </nav>
          </div>
          <div className="ub-footer-contact">
            <span className="ub-footer-label">START A CONVERSATION</span>
            <p>Have a product idea, a project or a collaboration in mind? We'd like to hear about it.</p>
            <a className="ub-footer-mail" href="mailto:hello@bharatdesign.com">hello@bharatdesign.com ↗</a>
          </div>
        </div>
        <div className="ub-footer-bottom">
          <span>© {new Date().getFullYear()} Rights Reserved</span>
          <span>HARIS DESIGN STUDIO</span>
          <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </>
  );
}
