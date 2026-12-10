// CSS, not Framer: a JS-driven initial={{ opacity: 0 }} ships every page invisible in the
// server HTML until hydration. The keyframe (transform only) runs on first paint; globals.css clamps it under reduced motion.
export default function Template({ children }: { children: React.ReactNode }) {
    return <div className="flex-1 flex flex-col animate-slide-up">{children}</div>;
}
