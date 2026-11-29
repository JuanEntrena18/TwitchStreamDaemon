import { parseAppEdition, getEditionCapabilities, isTabEnabledInEdition } from '@streamdaemon/shared';

/**
 * Versión y edición de la aplicación — única fuente de verdad en el frontend.
 * Mantener sincronizada con los `package.json` del monorepo.
 */
export const APP_VERSION = '0.8.2';
export const APP_EDITION = parseAppEdition(import.meta.env.VITE_EDITION);
export const EDITION_CAPS = getEditionCapabilities(APP_EDITION);
export const APP_VERSION_LABEL =
  APP_EDITION === 'standard'
    ? `v${APP_VERSION}`
    : `v${APP_VERSION} · ${EDITION_CAPS.badgeLabel}`;

export function isTabEnabled(tab: string): boolean {
  return isTabEnabledInEdition(tab, APP_EDITION);
}
