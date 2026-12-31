import { router, type Href } from 'expo-router';

/**
 * Goes back if there is a screen to go back to; otherwise replaces the current
 * screen with `fallback`. Needed on web, where a page opened directly (deep link,
 * reload, email link) has no history and router.back() does nothing.
 */
export function goBackOr(fallback: Href) {
    if (router.canGoBack()) {
        router.back();
    } else {
        router.replace(fallback);
    }
}
