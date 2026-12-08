import amethystTheme from '@mfp-design-system/tokens/themes/amethyst?raw';
import astroTheme from '@mfp-design-system/tokens/themes/astro?raw';
import badgerTheme from '@mfp-design-system/tokens/themes/badger?raw';
import bandolierTheme from '@mfp-design-system/tokens/themes/bandolier?raw';
import blueTheme from '@mfp-design-system/tokens/themes/blue?raw';
import bountyTheme from '@mfp-design-system/tokens/themes/bounty?raw';
import emeraldTheme from '@mfp-design-system/tokens/themes/emerald?raw';
import forgeTheme from '@mfp-design-system/tokens/themes/forge?raw';
import fulcrumTheme from '@mfp-design-system/tokens/themes/fulcrum?raw';
import lionTheme from '@mfp-design-system/tokens/themes/lion?raw';
import navyTheme from '@mfp-design-system/tokens/themes/navy?raw';
import obsidianTheme from '@mfp-design-system/tokens/themes/obsidian?raw';
import orangeTheme from '@mfp-design-system/tokens/themes/orange?raw';
import protocolTheme from '@mfp-design-system/tokens/themes/protocol?raw';
import ravenTheme from '@mfp-design-system/tokens/themes/raven?raw';
import sandTheme from '@mfp-design-system/tokens/themes/sand?raw';
import serpentTheme from '@mfp-design-system/tokens/themes/serpent?raw';
import sphereTheme from '@mfp-design-system/tokens/themes/sphere?raw';
import swampSageTheme from '@mfp-design-system/tokens/themes/swamp-sage?raw';
import terracottaTheme from '@mfp-design-system/tokens/themes/terracotta?raw';
import twinSunsTheme from '@mfp-design-system/tokens/themes/twin-suns?raw';

const STORAGE_KEY = 'mfp-theme';
const STYLE_ID = 'mfp-active-theme';

export const THEME_GROUPS = [
    {
        label: 'Brand',
        themes: {
            navy: { label: 'Navy', css: navyTheme },
            blue: { label: 'Blue', css: blueTheme },
            emerald: { label: 'Emerald', css: emeraldTheme },
            orange: { label: 'Orange', css: orangeTheme },
            sand: { label: 'Sand', css: sandTheme },
            terracotta: { label: 'Terracotta', css: terracottaTheme }
        }
    },
    {
        label: 'Character',
        themes: {
            amethyst: { label: 'Amethyst', css: amethystTheme },
            astro: { label: 'Astro', css: astroTheme },
            badger: { label: 'Badger', css: badgerTheme },
            bandolier: { label: 'Bandolier', css: bandolierTheme },
            bounty: { label: 'Bounty', css: bountyTheme },
            forge: { label: 'Forge', css: forgeTheme },
            fulcrum: { label: 'Fulcrum', css: fulcrumTheme },
            lion: { label: 'Lion', css: lionTheme },
            obsidian: { label: 'Obsidian', css: obsidianTheme },
            protocol: { label: 'Protocol', css: protocolTheme },
            raven: { label: 'Raven', css: ravenTheme },
            serpent: { label: 'Serpent', css: serpentTheme },
            sphere: { label: 'Sphere', css: sphereTheme },
            'swamp-sage': { label: 'Swamp Sage', css: swampSageTheme },
            'twin-suns': { label: 'Twin Suns', css: twinSunsTheme }
        }
    }
];

export const THEMES = Object.assign({}, ...THEME_GROUPS.map((group) => group.themes));

export const DEFAULT_THEME = 'navy';

const RENAMED = { portfolio: 'navy', warm: 'terracotta', earth: 'sand' };

export function getActiveTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && RENAMED[saved]) return RENAMED[saved];
    return saved && saved in THEMES ? saved : DEFAULT_THEME;
}

export function setTheme(name) {
    if (!(name in THEMES)) return;
    let styleEl = document.getElementById(STYLE_ID);
    if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = STYLE_ID;
        document.head.appendChild(styleEl);
    }
    styleEl.textContent = THEMES[name].css;
    localStorage.setItem(STORAGE_KEY, name);
}

export function initTheme() {
    setTheme(getActiveTheme());
}
