import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Gift, Heart, Music2, Pause, Sparkles, Volume2, VolumeX } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Balloon } from "./Balloon";
import { FairyLights, FloatingHearts, HeartBurst } from "./Effects";
import { MemoryGallery } from "./MemoryGallery";
import { MusicPlayer } from "./MusicPlayer";
import { Button } from "@/components/ui/button";
import { birthdayConfig, stageNames } from "@/data/birthday";
import { useAmbientMusic, useSoundEffects } from "@/hooks/use-sound-effects";
import sunset from "@/assets/sunset-welcome.jpg";
import kittenGift from "@/assets/kitten-gift.jpg";
import kittenEnvelope from "@/assets/kitten-envelope.jpg";
import finalSunset from "@/assets/final-sunset.jpg";

const balloonStages = [
  { label: "HAPPY ♡", tone: "pink" as const, note: "First, endless happiness for my bestie", burst: "text-pink" },
  { label: "BIRTHDAY ♡", tone: "purple" as const, note: "A wish wrapped in sunset stardust", burst: "text-purple" },
  { label: "BESTIE ♡", tone: "red" as const, note: "And to the friendship that means everything", burst: "text-rose-glow" },
];

export function BirthdayJourney() {
  const [stage, setStage] = useState(0);
  const [busy, setBusy] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [finalReveal, setFinalReveal] = useState(false);
  const reduceMotion = useReducedMotion();
  const { muted, setMuted, play } = useSoundEffects();
  const ambient = useAmbientMusic(muted);

  useEffect(() => {
    if (stage !== 8) setFinalReveal(false);
    if (stage === 8) {
      const timer = window.setTimeout(() => {
        setFinalReveal(true);
        play("final");
      }, reduceMotion ? 400 : 3000);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [stage, reduceMotion, play]);

  const advance = (sound: "pop" | "magic" | "paper" | "transition" | "final" = "pop") => {
    if (busy) return;
    setBusy(true);
    play(sound);
    window.setTimeout(() => {
      setStage((value) => Math.min(value + 1, 8));
      setBusy(false);
    }, reduceMotion ? 120 : 720);
  };

  const goBack = () => {
    if (!busy && stage > 0) {
      play("transition");
      setStage((value) => Math.max(0, value - 1));
    }
  };

  const replay = () => {
    play("transition");
    setStage(0);
    setGiftOpen(false);
    setEnvelopeOpen(false);
    setFinalReveal(false);
    setBusy(false);
  };

  const content = (() => {
    if (stage === 0) return <Welcome onStart={() => advance("pop")} />;
    if (stage >= 1 && stage <= 3) {
      const item = balloonStages[stage - 1];
      if (!item) return null;
      return (
        <section className="stage-content balloon-stage">
          <motion.p className="eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {item.note}
          </motion.p>
          <h1 className="script-title">Make a wish, Pottoda ♡</h1>
          <div className="pop-wrap">
            <span className="pop-hint">
              Pop! <i>↘</i>
            </span>
            <Balloon label={item.label} tone={item.tone} large popping={busy} onPop={() => advance("pop")} />
            {busy && <HeartBurst color={item.burst} />}
          </div>
          <p className="tap-note">Click the balloon to reveal the next surprise</p>
        </section>
      );
    }
    if (stage === 4) {
      return (
        <GiftStage
          open={giftOpen}
          onOpen={() => {
            if (!giftOpen) {
              setGiftOpen(true);
              play("magic");
              window.setTimeout(() => setStage(5), reduceMotion ? 250 : 1500);
            }
          }}
        />
      );
    }
    if (stage === 5) {
      return (
        <LetterStage
          open={envelopeOpen}
          onOpen={() => {
            setEnvelopeOpen(true);
            play("paper");
          }}
          onContinue={() => advance("magic")}
        />
      );
    }
    if (stage === 6) return <MemoryGallery onContinue={() => advance("magic")} />;
    if (stage === 7) return <MusicPlayer onContinue={() => advance("final")} />;
    return (
      <FinalStage
        revealed={finalReveal}
        onReveal={() => {
          setFinalReveal(true);
          play("final");
        }}
        onReplay={replay}
      />
    );
  })();

  const progressCurrent = Math.min(stage + 1, 8);

  return (
    <main
      className={`journey-shell ${stage === 8 ? "twilight-mode" : ""}`}
      style={{ "--stage-bg": `url(${stage === 8 ? finalSunset : sunset})` } as React.CSSProperties}
    >
      <div className="cinematic-bg" />
      <div className={`cinematic-shade ${stage === 8 ? "twilight-shade" : ""}`} />
      {stage === 8 && <div className="moon-glow" aria-hidden="true" />}
      <FloatingHearts dense={stage === 8} />
      <FairyLights />

      <header className="journey-toolbar">
        <div className="progress-wrap">
          <span>
            {stage === 8 ? "Surprise 8 / 8 — Forever ♡" : `Surprise ${progressCurrent} / 8`}
          </span>
          <div className="progress-track">
            <motion.i animate={{ width: `${(progressCurrent / 8) * 100}%` }} />
          </div>
        </div>
        <div className="toolbar-actions">
          {stage > 0 && (
            <Button variant="glass" size="icon" onClick={goBack} aria-label="Previous surprise">
              <ArrowLeft />
            </Button>
          )}
          <Button
            variant="glass"
            size="sm"
            className="music-toggle-pill"
            onClick={ambient.toggle}
            aria-label={ambient.playing ? "Pause background music" : "Turn On Music"}
          >
            {ambient.playing ? <Pause className="size-4" /> : <Music2 className="size-4" />}
            <span>{ambient.playing ? "Pause Music" : "Turn On Music ♡"}</span>
          </Button>
          <Button
            variant="glass"
            size="icon"
            onClick={() => setMuted(!muted)}
            aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
          >
            {muted ? <VolumeX /> : <Volume2 />}
          </Button>
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          className="stage-frame"
          initial={{ opacity: 0, scale: 1.025 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: reduceMotion ? 0.05 : 0.55 }}
        >
          {content}
        </motion.div>
      </AnimatePresence>

      {!reduceMotion && busy && (
        <button
          type="button"
          className="skip-animation"
          onClick={() => {
            setBusy(false);
            setStage((value) => Math.min(value + 1, 8));
          }}
        >
          Skip animation
        </button>
      )}
    </main>
  );
}

function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <section className="stage-content welcome-stage">
      <motion.div initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }}>
        <p className="eyebrow">A golden sunset surprise from Your Friend ♡</p>
        <h1 className="script-title">{birthdayConfig.greeting}</h1>
        <p className="intro-copy">
          Click the balloons
          <br />
          to start your birthday surprise...
        </p>
      </motion.div>

      <div className="welcome-balloons">
        {balloonStages.map((item, index) => (
          <Balloon
            key={item.label}
            label={item.label}
            tone={item.tone}
            onPop={onStart}
            delay={index * 0.16}
          />
        ))}
      </div>

      <motion.div
        className="welcome-kitten"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <img
          src={kittenGift}
          alt="Cute kitten near a birthday gift box"
          width={1024}
          height={1024}
        />
      </motion.div>
    </section>
  );
}

function GiftStage({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  return (
    <section className="stage-content gift-stage">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <p className="eyebrow">Three wishes unlocked</p>
        <h1 className="script-title">All Popped!</h1>
        <p className="intro-copy">Open your special birthday gift...</p>
      </motion.div>

      <motion.button
        type="button"
        aria-label="Open your special birthday gift"
        className={`gift-button ${open ? "gift-open" : ""}`}
        onClick={onOpen}
        whileHover={{ rotate: [-1.5, 1.5, -1.5, 0], scale: 1.03 }}
      >
        <img
          src={kittenGift}
          alt="Cute kitten beside a wrapped birthday gift box"
          loading="lazy"
          width={1024}
          height={1024}
        />
        <span className="gift-light" aria-hidden="true" />
        <Gift aria-hidden="true" />
      </motion.button>
      {open && <HeartBurst color="text-amber-300" />}
      <p className="tap-note">Tap the gift box to untie the ribbon ♡</p>
    </section>
  );
}

function LetterStage({
  open,
  onOpen,
  onContinue,
}: {
  open: boolean;
  onOpen: () => void;
  onContinue: () => void;
}) {
  if (!open) {
    return (
      <section className="stage-content envelope-stage">
        <p className="eyebrow">A heartfelt note from Your Friend ♡</p>
        <h1 className="script-title">Open me Pottoda ♡</h1>
        <motion.button
          type="button"
          className="envelope-button"
          aria-label="Open friendship letter envelope"
          onClick={onOpen}
          whileHover={{ y: -8, scale: 1.02 }}
        >
          <img
            src={kittenEnvelope}
            alt="Cute kitten holding an envelope"
            loading="lazy"
            width={1024}
            height={1024}
          />
          <span>
            Open me Pottoda ♡
            <br />
            <b>— Your Friend ♡</b>
          </span>
        </motion.button>
      </section>
    );
  }

  return (
    <section className="stage-content letter-stage">
      <div className="petals" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <i key={i}>❀</i>
        ))}
      </div>
      <motion.article
        className="love-letter"
        initial={{ opacity: 0, y: 180, rotateX: 20 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.7 }}
      >
        {birthdayConfig.letter.map((paragraph, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.35, 2.8) }}
            className={
              index === 0
                ? "letter-greeting"
                : index === birthdayConfig.letter.length - 1
                  ? "letter-signoff"
                  : ""
            }
          >
            {paragraph}
          </motion.p>
        ))}
        <Button variant="romantic" size="lg" onClick={onContinue}>
          Our Beautiful Memories ♡ <ArrowRight />
        </Button>
      </motion.article>
    </section>
  );
}

function FinalStage({
  revealed,
  onReveal,
  onReplay,
}: {
  revealed: boolean;
  onReveal: () => void;
  onReplay: () => void;
}) {
  const handleStageClick = () => {
    if (!revealed) {
      onReveal();
    } else {
      onReplay();
    }
  };

  return (
    <section
      className="stage-content final-stage"
      onClick={handleStageClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleStageClick();
        }
      }}
      aria-label={revealed ? "Click anywhere to replay the birthday surprise" : "Click to reveal final message"}
    >
      <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <p className="eyebrow">From Golden Sunset to Moonlit Twilight</p>
        <h1 className="final-title">
          Happy Birthday
          <br />
          Pottoda <span>♡</span>
        </h1>
        <p className="forever">Best Friends Forever ♡</p>
        <p className="names">With Lots Of Love, Your Friend ♡</p>
      </motion.div>

      <motion.button
        type="button"
        className={`final-heart ${revealed ? "final-heart-open" : ""}`}
        onClick={(event) => {
          event.stopPropagation();
          onReveal();
        }}
        aria-label={birthdayConfig.finalHeartInside}
        animate={{ scale: revealed ? 1 : [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: revealed ? 0 : Infinity }}
      >
        <Heart aria-hidden="true" />
        {revealed ? (
          <span>
            I&apos;m so lucky
            <br />
            to have a friend
            <br />
            like you <b>♡</b>
          </span>
        ) : (
          <span>
            Tap the glowing
            <br />
            heart ♡
          </span>
        )}
      </motion.button>

      {revealed && (
        <motion.div
          className="replay-wrap"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="gratitude-copy">
            Thank you for all the memories,
            <br />
            the laughter, the mini fights,
            <br />
            the endless gossips, and the happiness.
          </p>
          <motion.h2
            className="final-celebration-line"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.75 }}
          >
            {birthdayConfig.finalCelebrationLine}
          </motion.h2>
          <p className="replay-hint">Click Anywhere To Replay ♡</p>
          <Button
            variant="romantic"
            size="lg"
            onClick={(event) => {
              event.stopPropagation();
              onReplay();
            }}
          >
            Replay Surprise <Sparkles />
          </Button>
        </motion.div>
      )}
    </section>
  );
}
