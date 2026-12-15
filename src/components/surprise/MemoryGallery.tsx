import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { memories } from "@/data/birthday";

export function MemoryGallery({ onContinue }: { onContinue: () => void }) {
  const [active, setActive] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active]);

  const move = (amount: number) =>
    setActive((current) => (current === null ? 0 : (current + amount + memories.length) % memories.length));

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      move(diff > 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  return (
    <section className="stage-content gallery-stage">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
        <p className="eyebrow">Every laugh, gossip &amp; golden moment</p>
        <h1 className="script-title">Our Beautiful Memories <span>♡</span></h1>
      </motion.div>

      <div className="photo-string" aria-hidden="true" />

      <div className="polaroid-grid six-polaroids">
        {memories.map((memory, index) => (
          <motion.button
            type="button"
            key={memory.image}
            className={`polaroid polaroid-${index + 1}`}
            onClick={() => setActive(index)}
            aria-label={`Open memory ${index + 1}: ${memory.title}`}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: [0, -6, 0] }}
            whileHover={{ y: -12, scale: 1.05, rotate: 0 }}
            transition={{
              opacity: { delay: 0.1 * index },
              y: { duration: 4 + (index % 3), repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <div className="polaroid-photo-frame">
              <img
                src={memory.image}
                alt={memory.caption}
                loading="lazy"
                width={800}
                height={1000}
              />
            </div>
            <span>{memory.title}</span>
          </motion.button>
        ))}
      </div>

      <Button variant="romantic" size="lg" onClick={onContinue}>
        Listen to our dedicated song <span aria-hidden="true">♡</span>
      </Button>

      {active !== null && (
        <div
          className="memory-lightbox"
          role="presentation"
          onClick={() => setActive(null)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="memory-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="memory-dialog-title"
            aria-describedby="memory-dialog-description"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="memory-dialog-title" className="sr-only">
              Memory {active + 1}: {memories[active]?.title}
            </h2>
            <img
              src={memories[active]?.image}
              alt={memories[active]?.caption ?? "Friendship memory"}
              width={1024}
              height={1280}
            />
            <p id="memory-dialog-description">{memories[active]?.caption}</p>
            <span className="lightbox-counter">
              {active + 1} / {memories.length}
            </span>
            <Button variant="glass" size="icon" className="dialog-prev" onClick={() => move(-1)} aria-label="Previous memory">
              <ChevronLeft />
            </Button>
            <Button variant="glass" size="icon" className="dialog-next" onClick={() => move(1)} aria-label="Next memory">
              <ChevronRight />
            </Button>
            <Button variant="glass" size="icon" className="dialog-close" onClick={() => setActive(null)} aria-label="Close memory">
              <X />
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
