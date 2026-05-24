import React from 'react'

function Footer() {
    const navLinks = [
        { label: 'Home', href: '#' },
        { label: 'Features', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'About', href: '#' },
        { label: 'Contact', href: '#' }
    ];

    {/* Sosial şəbəkələr datası (Facebook və Twitter/X nümunə iconları ilə) */ }
    const socialIcons = [
        { label: 'Facebook', viewBox: '0 0 24 24', path: 'M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z' },
        { label: 'Twitter', viewBox: '0 0 24 24', path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' }
    ];
    return (
        <>
            <footer className="bg-[#222] dark:bg-neutral-900 pt-16 mt-5 pb-8 px-4 md:px-8">
                <div className="text-center">
                    <ul className="flex gap-x-6 gap-y-4 justify-center flex-wrap text-sm text-slate-400">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <a href={link.href} className="hover:text-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-12">
                        <h6 className="text-sm text-slate-400">Stay connected with us:</h6>
                        <ul className="flex justify-center flex-wrap gap-6 mt-8">
                            {socialIcons.map((social) => (
                                <li key={social.label}>
                                    <a
                                        href="#"
                                        className="flex items-center bg-[#333] dark:bg-neutral-800 w-8 h-8 p-2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                                        aria-label={social.label}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="size-full fill-slate-50" viewBox={social.viewBox} aria-hidden="true">
                                            <path d={social.path} />
                                        </svg>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <hr className="mb-8 mt-12 border-neutral-700" />

                    <div>
                        <p className="text-sm text-slate-400">© Shop Market. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer