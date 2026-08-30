export default function LudumDare33() {
  return (
    <article className="max-w-2xl">
      <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
        Project
      </p>
      <h1 className="mt-2 text-2xl font-bold text-zinc-800">
        LudumDare 33: You Are The Monster
      </h1>
      <p className="mt-1 text-sm text-zinc-400">August 2015</p>

      <div className="mt-8 space-y-5 text-zinc-600 leading-relaxed">
        <p>
          Ludum Dare 33 ran August 21&ndash;24, 2015 with the theme &ldquo;You Are The
          Monster.&rdquo; 2,725 games were submitted. Mine is a Java/JavaFX
          side-scrolling platformer where you play as a cursed werewolf fighting
          through a dark fantasy world to defeat the Vampire Lord who cursed you.
        </p>

        <h2 className="mt-10 mb-2">The Game</h2>
        <div className="space-y-4">
          <p>
            Six areas, three levels each, eighteen levels total. You start in a
            Dark Forest learning the basics, push through an Abandoned Village
            and Haunted Graveyard, navigate Cursed Caves, scale Castle Walls, and
            finally face the Vampire Lord in his Throne Room.
          </p>
          <p>
            Eight enemy types &mdash; bats, werewolves, skeletons, guards, zombies,
            spiders, knights, and the Vampire Lord himself. Four difficulty tiers
            from Easy (2x HP, half enemy damage) to Nightmare (quarter HP, 4x
            enemy damage).
          </p>
          <p>
            The player gets a double jump from the start, with unlockable
            abilities as you progress: charge attack, ground slam, wall jump,
            howl stun, and rage mode for the final stretch.
          </p>
        </div>

        <h2 className="mt-10 mb-2">Tech Stack</h2>
        <div className="space-y-4">
          <p>
            Built in Java with JavaFX for rendering. No game engine &mdash; just a
            custom engine with sprite animation, rectangle-based collision
            detection, a camera system following the player, and a level manager
            loading levels from generated files.
          </p>
          <p>
            Levels are produced by a Python script (<code className="text-zinc-800">scripts/genlevels.py</code>),
            which makes iterating on layout fast. A Gradle build produces
            platform-specific executables for Windows, macOS, and Linux.
          </p>
        </div>

        <h2 className="mt-10 mb-2">Still Going</h2>
        <div className="space-y-4">
          <p>
            The jam version was playable but rough &mdash; a few enemies, a
            hardcoded level, no UI. Since then it&apos;s been expanded into something
            closer to a real game: a full HUD with health and ability indicators,
            title screen, pause menu, game over and victory screens, difficulty
            selection, story cutscenes between areas, and a combat system with
            knockback, invincibility frames, and damage numbers.
          </p>
          <p>
            Still on the roadmap: particle effects, screen shake, audio, save
            system, and finishing the remaining enemy sprites. The original jam
            deadline was 72 hours. Turns out making a good game takes a bit
            longer.
          </p>
        </div>
      </div>
    </article>
  );
}
