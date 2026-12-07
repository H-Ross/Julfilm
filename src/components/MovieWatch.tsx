import type { Movie } from "@/lib/movies";

function safeWatchUrl(value?: string): string | undefined {
  if (!value) return undefined;

  try {
    const url = new URL(value);

    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password
    ) {
      return undefined;
    }

    return url.href;
  } catch {
    return undefined;
  }
}

export function MovieWatch({ movie }: { movie: Movie }) {
  const href = safeWatchUrl(movie.watchUrl);

  return (
    <p className="movie-watch text-sm text-muted-foreground">
      Watch on{" "}
      {href ? (
        <a
          className="streaming-badge pointer-events-auto underline"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${movie.title} on ${movie.where} (opens in a new tab)`}
        >
          {movie.where}
        </a>
      ) : (
        <span className="streaming-badge">
          {movie.where}
        </span>
      )}
    </p>
  );
}
