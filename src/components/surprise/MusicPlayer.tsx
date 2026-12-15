import { useEffect, useRef, useState } from "react";
import { Disc3, Music, Pause, Play, Sparkles, Volume2, VolumeX } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { dedicatedSong, specialFriendshipPhoto } from "@/data/birthday";

const formatTime = (seconds: number) =>
  Number.isFinite(seconds)
    ? `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`
    : "0:00";

export function MusicPlayer({ onContinue }: { onContinue: () => void }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
      setUnavailable(false);
    } catch {
      setUnavailable(true);
      setPlaying(false);
    }
  };

  return (
    <section className="stage-content player-stage">
      <div
        className="song-photo-backdrop"
        style={{ backgroundImage: `url(${specialFriendshipPhoto})` }}
        aria-hidden="true"
      />
      <motion.div className="player" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}>
        <p className="eyebrow">Dedicated to our friendship</p>
        <h1 className="script-title">A Song That Reminds Me Of You <span>♡</span></h1>

        <div className="cover-vinyl-wrap">
          <img
            src={dedicatedSong.cover}
            alt="Both friends together"
            className="song-cover-photo"
          />
          <div className={`record mini-vinyl ${playing ? "record-spinning" : ""}`} aria-hidden="true">
            <Disc3 />
          </div>
          {playing && (
            <div className="floating-notes" aria-hidden="true">
              <Music className="note-1" />
              <Music className="note-2" />
            </div>
          )}
        </div>

        <div className="track-copy">
          <strong>{dedicatedSong.title}</strong>
          <span>{dedicatedSong.artist}</span>
        </div>

        <audio
          ref={audioRef}
          src={dedicatedSong.audio}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onEnded={() => setPlaying(false)}
          onError={() => setUnavailable(true)}
        />

        <Slider
          aria-label="Song progress"
          value={[time]}
          max={duration || 1}
          step={1}
          onValueChange={([value]) => {
            const audio = audioRef.current;
            if (audio && value !== undefined) {
              audio.currentTime = value;
              setTime(value);
            }
          }}
        />
        <div className="time-row">
          <span>{formatTime(time)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        <div className="player-controls">
          <Button
            variant="romantic"
            size="iconLg"
            onClick={toggle}
            aria-label={playing ? "Pause song" : "Play song"}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
        </div>

        <div className="volume-row">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setVolume(volume === 0 ? 0.75 : 0)}
            aria-label={volume === 0 ? "Unmute song" : "Mute song"}
          >
            {volume === 0 ? <VolumeX /> : <Volume2 />}
          </Button>
          <Slider
            aria-label="Volume"
            value={[volume]}
            min={0}
            max={1}
            step={0.05}
            onValueChange={([value]) => setVolume(value ?? 0)}
          />
        </div>

        {unavailable && (
          <p className="audio-note" role="status">
            Add your MP3 file at <span>public/music/rasagulla-Hi.mp3</span> to play your dedicated song.
          </p>
        )}

        <blockquote>
          “Whenever I hear this song,
          <br />
          I remember all our memories of You ♡”
        </blockquote>

        <Button variant="romantic" size="lg" onClick={onContinue}>
          Final Sunset Surprise <Sparkles />
        </Button>
      </motion.div>
    </section>
  );
}
