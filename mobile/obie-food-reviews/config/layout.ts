import { Platform, useWindowDimensions, type ViewStyle } from 'react-native';

/** Widest the signed-in app's content gets on web, so it doesn't stretch across laptop screens. */
export const WEB_MAX_WIDTH = 600;

/** Window width at which web switches from the phone layout to the desktop layout. */
export const DESKTOP_MIN_WIDTH = 768;

/** Page background behind the content column on web (matches the navigation theme background). */
export const WEB_PAGE_BACKGROUND = '#F2F2F2';

/** Caps width and centers on web; no-op on native. */
export const webColumn: ViewStyle =
    Platform.OS === 'web' ? { width: '100%', maxWidth: WEB_MAX_WIDTH, alignSelf: 'center' } : {};

/** True on web when the window is wide enough for the desktop layout (top bar, no tab bar). */
export function useIsDesktopWeb(): boolean {
    const { width } = useWindowDimensions();
    return Platform.OS === 'web' && width >= DESKTOP_MIN_WIDTH;
}
