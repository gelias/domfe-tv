export const DEFAULT_MUSIC_VOLUME = 0.22;
export const DEFAULT_VIDEO_VOLUME = 0.088;

export function mediaVolume(settings, kind) {
  const value = settings?.[kind]?.volume ?? (kind === 'video' ? DEFAULT_VIDEO_VOLUME : DEFAULT_MUSIC_VOLUME);
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 1) {
    throw new Error(`Volume de ${kind} inválido: use um número entre 0 e 1.`);
  }
  return value;
}

export function sceneMediaContext(settings, context, muted) {
  return { ...context, muted, videoVolume: mediaVolume(settings, 'video') };
}
