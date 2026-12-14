import Quill from "quill";
import "quill/dist/quill.snow.css";
import { toast } from "vanilla-sonner";
import "vanilla-sonner/style.css";
import "./style.css";

const VIDEO_EXT = [".mp4", ".mov", ".webm", ".avi", ".ogg"];
const THEME_KEY = "video-preview-theme";
const CONTROLS_KEY = "video-preview-controls";
const NOTEPAD_CONTENT_KEY = "video-preview-notepad-content";
const NOTEPAD_OPEN_KEY = "video-preview-notepad-open";
const KEY_STEP_STORAGE_KEY = "video-preview-key-step";
const KEY_STEP_CUSTOM_STORAGE_KEY = "video-preview-key-step-custom";
const SORT_FILTER_OPEN_KEY = "video-preview-sort-filter-open";

const ICON = {
    upload: '<path d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />',
    trash: '<path d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />',
    refresh:
        '<path d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />',
    tag: '<path d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" /><path d="M6 6h.008v.008H6V6z" />',
    sliders:
        '<path d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />',
    sun: '<path d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />',
    moon: '<path d="M21.752 15.002A9.72 9.72 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />',
    focus: '<path d="M7.5 3.75H6A2.25 2.25 0 003.75 6v1.5M16.5 3.75H18A2.25 2.25 0 0120.25 6v1.5m0 9V18A2.25 2.25 0 0118 20.25h-1.5m-9 0H6A2.25 2.25 0 013.75 18v-1.5M15 12a3 3 0 11-6 0 3 3 0 016 0z" />',
    bell: '<path d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />',
    speakerOn:
        '<path d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.483 0-.964-.078-1.423-.23l-.108-.036A1.125 1.125 0 012.25 15.06v-6.12a1.125 1.125 0 01.729-1.052l.108-.036c.46-.153.94-.231 1.423-.231H6.75z" />',
    speakerOff:
        '<path d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.483 0-.964-.078-1.423-.23l-.108-.036A1.125 1.125 0 012.25 15.06v-6.12a1.125 1.125 0 01.729-1.052l.108-.036c.46-.153.94-.231 1.423-.231H6.75z" />',
    singleFrame: '<rect x="5.25" y="5.25" width="13.5" height="13.5" rx="2.25" />',
    grid: '<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />',
    funnel: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />',
    chevronLeft: '<path d="M15.75 19.5L8.25 12l7.5-7.5" />',
    chevronRight: '<path d="M8.25 4.5l7.5 7.5-7.5 7.5" />',
    megaphone:
        '<path stroke-linecap="round" stroke-linejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 110-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38c-.551.318-1.26.117-1.527-.461a20.845 20.845 0 01-1.44-4.282m3.102.069a18.03 18.03 0 01-.59-4.59c0-1.586.205-3.124.59-4.59m0 9.18a23.848 23.848 0 018.835 2.535M10.34 6.66a23.847 23.847 0 008.835-2.535m0 0A23.74 23.74 0 0018.795 3m.38 1.125a23.91 23.91 0 011.014 5.395m-1.014 8.855c-.118.38-.245.754-.38 1.125m.38-1.125a23.91 23.91 0 001.014-5.395m0-3.46c.495.413.811 1.035.811 1.73 0 .695-.316 1.317-.811 1.73m0-3.46a24.347 24.347 0 010 3.46" />',
    play: '<path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" />',
    pause: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />',
    copy: '<path d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />',
    download:
        '<path d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />',
    bookmark:
        '<path d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />',
    note: '<path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />',
};

function icon(name) {
    return (
        '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        ICON[name] +
        "</svg>"
    );
}

function escapeHtml(value) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

const KEY_STEP_OPTIONS = [0.05, 0.025, 0.0125, 0.01, 0.005];
const KEY_STEP_DEFAULT = 0.025;

const RELEASE_NOTES = [
    {
        date: "December 14, 2026",
        items: [
            "Added a Duration calculator at the bottom of the Notepad: type or paste timestamps (e.g. 00:00:01.725 and 00:00:03.575) to see the duration between them",
            "Capture frame now opens a preview of the captured images and asks whether to save them as image files",
            "Save timestamp and Capture frame buttons now show their names",
            "The scrubber handle turns yellow and beats while selected, and arrow keys now leave the videos paused",
            "Removed Safe zone overlays (outdated)",
        ],
    },
    {
        date: "December 13, 2026",
        items: [
            "Added toast notifications for actions like copying a timestamp, capturing a frame, and invalid timestamps",
            "Video names now wrap onto multiple lines instead of being cut off with an ellipsis",
            "Left/right arrow keys on the selected scrubber step the time in small increments (0.025s by default); hold to repeat",
            "Added a time jump dropdown (0.05, 0.025, 0.0125, 0.01, 0.005 or a custom value) for the arrow-key step",
            "Added Save timestamp: marks the current position on the scrubber with a coloured label and adds it to the Notepad; click a mark to jump back to it, remove one with its ×, or clear them all",
            "Fixed arrow-key stepping getting stuck near frame boundaries, and times like 2.05 showing as 2.0499",
            "The scrubber bar is now two rows, wider, and centred over the main area between the side panels",
            "Fixed the scrubber jumping when clicking its handle, and made every video seek to the same time",
        ],
    },
    {
        date: "December 6, 2026",
        items: [
            "Added a timestamp box to the scrubber bar: enter decimal seconds (12.345) or 0:01:30.500, then Seek, or Seek & pause to also pause the videos",
            "Added Copy timestamp and Capture frame buttons to the scrubber bar",
        ],
    },
    {
        date: "October 16, 2026",
        items: [
            "Added a floating scrubber at the bottom of the screen that scrubs all videos together: dragging pauses them, and releasing resumes the ones that were playing",
            "Video times now show 4 decimal places",
            "Added a play/pause button beside the global scrubber",
            "Added per-video and global safe zone overlays (removed on December 14)",
        ],
    },
    {
        date: "September 8, 2026",
        items: [
            "Added focus mode to spotlight one or more videos for comparison, plus Unfocus All",
            "Added spacebar shortcut to play/pause all videos",
            "Added mute/unmute per video, plus a Mute All / Unmute All toggle",
            "Removed the select/compare checkbox in favor of focus mode",
            "Added a slider view to step through videos one at a time",
            "Added a Playing/Paused toast when using the spacebar shortcut",
            "Click any video to play/pause just that one, with an icon that fades after a second",
            "Added a Notepad panel with rich-text formatting to paste copy and compare it against the video preview",
            "Combined Sort by and Dimension into one Sort & Filter dropdown, with multi-select dimension checkboxes",
            "Added a red dot on the bell icon when there's a release you haven't seen yet",
            "Added a Per Row control to cap how many videos show per row",
            "Added a sliding transition when navigating between videos in Slider View",
            "Combined Size and Per Row into one Size & Layout dropdown",
            "Moved the intro text to a megaphone icon toast next to the bell, and merged Select Videos onto the same row as the header buttons",
            "Replaced the Size & Layout dropdown with separate number-spinner controls for Size and Per row",
            "Renamed Refresh to Replay, and added a per-video Replay button next to mute/unmute",
            "Made Labels and Scrubber icon-only, and the release notes dot always visible (red when unread, gray when read)",
            "Made per-video Replay and Focus buttons always visible instead of hover-only",
            "Added a Videos section to Sort & Filter for filtering by specific video name",
            "Added a per-video play/pause toggle button next to mute/unmute",
            "Turned Sort & Filter into an expandable side panel (like Notepad, but from the left), with All / None quick-select for Videos and Dimension",
            "Narrowed the Sort & Filter panel, and made the bell's notification dot always red",
        ],
    },
];

const state = {
    items: [],
    speed: 1,
    sort: { key: "name" },
    labelsVisible: true,
    scrubberVisible: true,
    dimensionFilters: new Set(),
    nameFilters: new Set(),
    sizeScale: 0.25,
    perRow: 0,
    theme: "light",
    viewMode: "grid",
    sliderIndex: 0,
};

const app = document.getElementById("app");

app.innerHTML = `
    <div class="page">
        <aside id="sortFilterPanel" class="side-panel side-panel-left" hidden>
            <div class="side-panel-header">
                <span class="side-panel-title">Sort &amp; Filter</span>
                <button id="sortFilterCloseBtn" class="side-panel-icon-btn" type="button" aria-label="Close sort &amp; filter">&times;</button>
            </div>
            <div class="side-panel-body">
                <div class="sort-filter-section">
                    <div class="sort-filter-section-title">Sort by</div>
                    <label class="sort-filter-option">
                        <input type="radio" name="sortRadio" value="name" checked />
                        <span>Name</span>
                    </label>
                    <label class="sort-filter-option">
                        <input type="radio" name="sortRadio" value="dimension" />
                        <span>Dimension</span>
                    </label>
                </div>
                <div class="sort-filter-section">
                    <div class="sort-filter-section-header">
                        <div class="sort-filter-section-title">Videos</div>
                        <div class="sort-filter-select-actions">
                            <button type="button" class="sort-filter-link" data-target="nameCheckboxList" data-action="all">All</button>
                            <span class="sort-filter-link-sep">/</span>
                            <button type="button" class="sort-filter-link" data-target="nameCheckboxList" data-action="none">None</button>
                        </div>
                    </div>
                    <div id="nameCheckboxList" class="sort-filter-checklist">
                        <p class="sort-filter-empty">No videos yet</p>
                    </div>
                </div>
                <div class="sort-filter-section">
                    <div class="sort-filter-section-header">
                        <div class="sort-filter-section-title">Dimension</div>
                        <div class="sort-filter-select-actions">
                            <button type="button" class="sort-filter-link" data-target="dimensionCheckboxList" data-action="all">All</button>
                            <span class="sort-filter-link-sep">/</span>
                            <button type="button" class="sort-filter-link" data-target="dimensionCheckboxList" data-action="none">None</button>
                        </div>
                    </div>
                    <div id="dimensionCheckboxList" class="sort-filter-checklist">
                        <p class="sort-filter-empty">No videos yet</p>
                    </div>
                </div>
            </div>
        </aside>
        <div class="panel">
            <header class="panel-header">
                <div id="dropzone">
                    <input id="fileInput" type="file" accept="video/*" multiple hidden />
                    <button id="selectBtn" class="btn btn-primary" type="button">${icon("upload")}<span class="btn-label">Select Videos</span></button>
                    <button id="clearBtn" class="btn btn-secondary" type="button" hidden>${icon("trash")}<span class="btn-label">Clear Selected</span></button>
                    <span id="dropHint">or drag &amp; drop video files here</span>
                </div>
                <div class="header-actions">
                    <button id="notepadToggle" class="icon-button" type="button" title="Notepad" aria-label="Toggle notepad">
                        ${icon("note")}
                    </button>
                    <div class="release-notes-wrap">
                        <button id="releaseNotesToggle" class="icon-button" type="button" title="Release notes" aria-label="Release notes">
                            ${icon("bell")}
                            <span class="notification-dot"></span>
                        </button>
                        <div id="releaseNotesPanel" class="release-notes-panel" hidden>
                            <div class="release-notes-header">
                                <span>What's new</span>
                                <button id="releaseNotesClose" class="release-notes-close" type="button" aria-label="Close">&times;</button>
                            </div>
                            ${RELEASE_NOTES.map(
                                (release) => `
                                <div class="release-notes-entry">
                                    <p class="release-notes-date">${release.date}</p>
                                    <ul>
                                        ${release.items.map((item) => `<li>${item}</li>`).join("")}
                                    </ul>
                                </div>
                            `,
                            ).join("")}
                        </div>
                    </div>
                    <div class="info-toast-wrap">
                        <button id="infoToastToggle" class="icon-button" type="button" title="About this tool" aria-label="About this tool">
                            ${icon("megaphone")}
                        </button>
                        <div id="infoToastPanel" class="info-toast-panel" hidden>
                            <p class="subtitle">Select local video files to preview, sort, and compare — nothing leaves your browser.</p>
                            <p class="hint">Press <kbd>Space</kbd> to play/pause all videos.</p>
                        </div>
                    </div>
                    <button id="themeToggle" class="icon-button" type="button" title="Toggle theme" aria-label="Toggle theme">
                        <span class="icon-sun">${icon("sun")}</span>
                        <span class="icon-moon">${icon("moon")}</span>
                    </button>
                </div>
            </header>

            <div id="controls" hidden>
                <button id="sortFilterToggle" class="chip-button" type="button">
                    ${icon("funnel")}<span class="btn-label">Sort &amp; Filter</span>
                </button>
                <div class="sort-group">
                    <label for="sizeInput">Size</label>
                    <div class="number-spinner" id="sizeSpinner">
                        <button type="button" class="spinner-btn" data-step="-1" aria-label="Decrease size">&minus;</button>
                        <input id="sizeInput" class="spinner-input" type="number" min="5" max="100" step="5" value="25" inputmode="numeric" />
                        <button type="button" class="spinner-btn" data-step="1" aria-label="Increase size">&plus;</button>
                    </div>
                </div>
                <div class="sort-group">
                    <label for="perRowInput">Per row</label>
                    <div class="number-spinner" id="perRowSpinner">
                        <button type="button" class="spinner-btn" data-step="-1" aria-label="Decrease per row">&minus;</button>
                        <input id="perRowInput" class="spinner-input" type="number" min="0" max="12" step="1" value="0" inputmode="numeric" />
                        <button type="button" class="spinner-btn" data-step="1" aria-label="Increase per row">&plus;</button>
                    </div>
                </div>
                <button id="refreshBtn" class="chip-button" type="button">${icon("refresh")}<span class="btn-label">Replay</span></button>
                <button id="muteToggleBtn" class="chip-button chip-button-icon" type="button" title="Mute All" aria-label="Mute All">${icon("speakerOff")}</button>
                <button id="unfocusAllBtn" class="chip-button chip-button-icon" type="button" title="Unfocus All" aria-label="Unfocus All">${icon("focus")}</button>
                <button id="labelsBtn" class="chip-button chip-button-icon active" type="button" title="Labels" aria-label="Toggle labels">${icon("tag")}</button>
                <button id="scrubberBtn" class="chip-button chip-button-icon active" type="button" title="Scrubber" aria-label="Toggle scrubber">${icon("sliders")}</button>
                <div id="viewModeSwitch" class="view-mode-switch">
                    <button id="sliderModeBtn" class="view-mode-option" type="button" title="Slider view" aria-label="Slider view">${icon("singleFrame")}</button>
                    <button id="gridModeBtn" class="view-mode-option active" type="button" title="Grid view" aria-label="Grid view">${icon("grid")}</button>
                </div>
                <div id="speedToggle">
                    <button class="speed-button active" data-speed="1" type="button">1x</button>
                    <button class="speed-button" data-speed="0.5" type="button">0.5x</button>
                    <button class="speed-button" data-speed="0.25" type="button">0.25x</button>
                </div>
            </div>

            <div id="videoStage">
                <button id="sliderPrevBtn" class="slider-arrow slider-arrow-prev" type="button" title="Previous video" aria-label="Previous video" hidden>${icon("chevronLeft")}</button>
                <div id="videoGrid"></div>
                <button id="sliderNextBtn" class="slider-arrow slider-arrow-next" type="button" title="Next video" aria-label="Next video" hidden>${icon("chevronRight")}</button>
                <div id="globalScrubberBar" hidden>
                    <div class="global-bar-row">
                        <button id="globalPlayPauseBtn" class="play-pause-button" type="button" title="Pause" aria-label="Pause">${icon("pause")}</button>
                        <div class="global-scrubber-wrap">
                            <div id="globalMarkers" class="global-markers"></div>
                            <input id="globalScrubber" class="scrubber" type="range" min="0" max="1000" step="1" value="0" aria-label="Scrub all videos" />
                        </div>
                        <span id="globalTimeLabel" class="time-label">0:00</span>
                    </div>
                    <div class="global-bar-row global-bar-controls">
                        <label for="globalStepSelect" class="time-label global-step-label">time jump for arrow(&lt; and &gt;)</label>
                        <select id="globalStepSelect" class="compact-select global-step-select" title="Arrow-key time jump" aria-label="Arrow-key time jump">
                            ${KEY_STEP_OPTIONS.map((v) => `<option value="${v}">${v}s</option>`).join("")}
                            <option value="custom">Custom</option>
                        </select>
                        <input id="globalStepCustom" class="global-seek-input global-step-custom" type="number" min="0.001" step="any" value="0.1" title="Custom time jump (seconds)" aria-label="Custom time jump in seconds" hidden />
                        <form id="globalSeekForm" class="global-seek-form" autocomplete="off">
                            <input id="globalSeekInput" class="global-seek-input" type="text" inputmode="decimal" placeholder="12.345 or 0:01:30.5" title="Jump to timestamp: decimal seconds (12.345) or 0:01:30.500" aria-label="Jump to timestamp" />
                            <button id="globalSeekBtn" class="chip-button" type="submit">Seek</button>
                            <button id="globalSeekPauseBtn" class="chip-button" type="button">Seek &amp; pause</button>
                        </form>
                        <div class="global-bar-actions">
                            <button id="globalSaveTimeBtn" class="chip-button global-bar-chip" type="button" title="Save timestamp to Notepad" aria-label="Save timestamp to Notepad">${icon("bookmark")}<span>Save timestamp</span></button>
                            <button id="globalClearMarkersBtn" class="play-pause-button global-bar-btn" type="button" title="Clear all saved timestamps" aria-label="Clear all saved timestamps" hidden>${icon("trash")}</button>
                            <button id="globalCopyTimeBtn" class="play-pause-button global-bar-btn" type="button" title="Copy timestamp" aria-label="Copy timestamp">${icon("copy")}</button>
                            <button id="globalCaptureBtn" class="chip-button global-bar-chip" type="button" title="Capture frame" aria-label="Capture frame">${icon("download")}<span>Capture frame</span></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <aside id="notepadPanel" class="side-panel side-panel-right notepad-panel" hidden>
            <div class="side-panel-header">
                <span class="side-panel-title">Notepad</span>
                <div class="side-panel-header-actions">
                    <button id="notepadClearBtn" class="side-panel-icon-btn" type="button" title="Clear notes" aria-label="Clear notes">${icon("trash")}</button>
                    <button id="notepadCloseBtn" class="side-panel-icon-btn" type="button" aria-label="Close notepad">&times;</button>
                </div>
            </div>
            <div id="notepadEditor" class="side-panel-body"></div>
            <div class="notepad-duration">
                <label for="notepadDurationInput" class="notepad-duration-title">Duration</label>
                <textarea id="notepadDurationInput" class="notepad-duration-input" rows="2" spellcheck="false" placeholder="00:00:01.725&#10;00:00:03.575"></textarea>
                <div id="notepadDurationResult" class="notepad-duration-result"></div>
            </div>
        </aside>
    </div>

    <div id="captureModal" class="capture-modal" hidden>
        <div class="capture-modal-backdrop" data-close></div>
        <div class="capture-modal-card" role="dialog" aria-modal="true" aria-labelledby="captureModalTitle">
            <div class="capture-modal-header">
                <h2 id="captureModalTitle">Captured frames</h2>
                <button id="captureModalClose" class="side-panel-icon-btn" type="button" aria-label="Close">&times;</button>
            </div>
            <div id="captureModalGrid" class="capture-modal-grid"></div>
            <p class="capture-modal-note">Save these images as image files?</p>
            <div class="capture-modal-actions">
                <button id="captureModalCancel" class="chip-button" type="button">Cancel</button>
                <button id="captureModalSave" class="chip-button capture-modal-save" type="button">${icon("download")}<span>Save as image</span></button>
            </div>
        </div>
    </div>

    <ol id="sonner-toast-container" position="bottom-left" duration="1000" max-toasts="3" theme="light"></ol>

    <div id="playbackToast" class="toast" hidden>
        <span id="playbackToastIcon" class="toast-icon"></span>
        <span id="playbackToastText" class="toast-text"></span>
    </div>
`;

const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("fileInput");
const selectBtn = document.getElementById("selectBtn");
const clearBtn = document.getElementById("clearBtn");
const themeToggle = document.getElementById("themeToggle");
const releaseNotesToggle = document.getElementById("releaseNotesToggle");
const releaseNotesPanel = document.getElementById("releaseNotesPanel");
const releaseNotesClose = document.getElementById("releaseNotesClose");
const controls = document.getElementById("controls");
const sortFilterToggle = document.getElementById("sortFilterToggle");
const sortFilterPanel = document.getElementById("sortFilterPanel");
const sortFilterCloseBtn = document.getElementById("sortFilterCloseBtn");
const dimensionCheckboxList = document.getElementById("dimensionCheckboxList");
const nameCheckboxList = document.getElementById("nameCheckboxList");
const sizeInput = document.getElementById("sizeInput");
const sizeSpinner = document.getElementById("sizeSpinner");
const perRowInput = document.getElementById("perRowInput");
const perRowSpinner = document.getElementById("perRowSpinner");
const refreshBtn = document.getElementById("refreshBtn");
const muteToggleBtn = document.getElementById("muteToggleBtn");
const unfocusAllBtn = document.getElementById("unfocusAllBtn");
const labelsBtn = document.getElementById("labelsBtn");
const scrubberBtn = document.getElementById("scrubberBtn");
const sliderModeBtn = document.getElementById("sliderModeBtn");
const gridModeBtn = document.getElementById("gridModeBtn");
const sliderPrevBtn = document.getElementById("sliderPrevBtn");
const sliderNextBtn = document.getElementById("sliderNextBtn");
const videoGrid = document.getElementById("videoGrid");
const globalScrubberBar = document.getElementById("globalScrubberBar");
const globalScrubber = document.getElementById("globalScrubber");
const globalPlayPauseBtn = document.getElementById("globalPlayPauseBtn");
const globalTimeLabel = document.getElementById("globalTimeLabel");
const globalSeekForm = document.getElementById("globalSeekForm");
const globalSeekInput = document.getElementById("globalSeekInput");
const globalStepCustom = document.getElementById("globalStepCustom");
const globalStepSelect = document.getElementById("globalStepSelect");
const globalClearMarkersBtn = document.getElementById("globalClearMarkersBtn");
const globalSaveTimeBtn = document.getElementById("globalSaveTimeBtn");
const globalMarkers = document.getElementById("globalMarkers");
const globalCopyTimeBtn = document.getElementById("globalCopyTimeBtn");
const captureModal = document.getElementById("captureModal");
const captureModalGrid = document.getElementById("captureModalGrid");
const captureModalSave = document.getElementById("captureModalSave");
const globalCaptureBtn = document.getElementById("globalCaptureBtn");
const videoStage = document.getElementById("videoStage");
const playbackToast = document.getElementById("playbackToast");
const playbackToastIcon = document.getElementById("playbackToastIcon");
const playbackToastText = document.getElementById("playbackToastText");
const infoToastToggle = document.getElementById("infoToastToggle");
const infoToastPanel = document.getElementById("infoToastPanel");
const notepadToggle = document.getElementById("notepadToggle");
const notepadPanel = document.getElementById("notepadPanel");
const notepadCloseBtn = document.getElementById("notepadCloseBtn");
const notepadDurationInput = document.getElementById("notepadDurationInput");
const notepadDurationResult = document.getElementById("notepadDurationResult");
const notepadClearBtn = document.getElementById("notepadClearBtn");

const notepadEditor = new Quill("#notepadEditor", {
    theme: "snow",
    placeholder: "Paste copy here to compare against the preview...",
    modules: {
        toolbar: [
            ["bold", "italic", "underline", "strike"],
            [{ list: "ordered" }, { list: "bullet" }],
            ["clean"],
        ],
    },
});

function isVideoFile(file) {
    if (file.type && file.type.startsWith("video/")) return true;
    const lower = file.name.toLowerCase();
    return VIDEO_EXT.some((ext) => lower.endsWith(ext));
}

function extractName(filename) {
    return filename
        .replace(/^Z-/i, "")
        .replace(/\d+x\d+/gi, "")
        .replace(/[_-]+/g, " ")
        .replace(/\.(mp4|mov|webm|avi|ogg)$/i, "")
        .trim();
}

function formatTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) return "0:00.0000";
    // Epsilon so float error (2.05 * 10000 = 20499.999…) doesn't display as 2.0499.
    const ms = Math.floor(seconds * 10000 + 1e-3);
    const m = Math.floor(ms / 600000);
    const s = ((ms % 600000) / 10000).toFixed(4).padStart(7, "0");
    return m + ":" + s;
}

function updateToolbarVisibility() {
    controls.hidden = state.items.length === 0;
    clearBtn.hidden = state.items.length === 0;

    const showArrows = state.viewMode === "slider" && state.items.length > 0;
    sliderPrevBtn.hidden = !showArrows;
    sliderNextBtn.hidden = !showArrows;
}

function updateSortFilterToggleLabel() {
    const label = sortFilterToggle.querySelector(".btn-label");
    const count = state.dimensionFilters.size + state.nameFilters.size;
    label.textContent = "Sort & Filter" + (count > 0 ? " (" + count + ")" : "");
    sortFilterToggle.classList.toggle("active", count > 0);
}

function populateChecklist(listEl, values, activeSet) {
    listEl.innerHTML = values.length
        ? values
              .map((v) => {
                  const safe = escapeHtml(v);
                  return (
                      '<label class="sort-filter-option"><input type="checkbox" value="' +
                      safe +
                      '"' +
                      (activeSet.has(v) ? " checked" : "") +
                      " /><span>" +
                      safe +
                      "</span></label>"
                  );
              })
              .join("")
        : '<p class="sort-filter-empty">No videos yet</p>';
}

function refreshDimensionOptions() {
    const dims = new Set();
    const names = new Set();

    videoGrid.querySelectorAll(".video-item").forEach((el) => {
        if (el.dataset.width !== "0" && el.dataset.height !== "0") {
            dims.add(el.dataset.width + "×" + el.dataset.height);
        }
        if (el.dataset.name) names.add(el.dataset.name);
    });

    state.dimensionFilters.forEach((d) => {
        if (!dims.has(d)) state.dimensionFilters.delete(d);
    });
    state.nameFilters.forEach((n) => {
        if (!names.has(n)) state.nameFilters.delete(n);
    });

    populateChecklist(dimensionCheckboxList, Array.from(dims).sort(), state.dimensionFilters);
    populateChecklist(nameCheckboxList, Array.from(names).sort(), state.nameFilters);

    updateSortFilterToggleLabel();
}

function isPerRowGridActive() {
    return state.perRow > 0 && state.viewMode !== "slider";
}

function applySizeToItem(wrapper, video) {
    const nativeW = Number(wrapper.dataset.width);
    const nativeH = Number(wrapper.dataset.height);
    if (!nativeW || !nativeH) return;

    const w = Math.round(nativeW * state.sizeScale);
    const h = Math.round(nativeH * state.sizeScale);

    video.width = w;
    video.height = h;
    wrapper.style.width = w + "px";
}

function applySizeToAll() {
    videoGrid.querySelectorAll(".video-item").forEach((wrapper) => {
        applySizeToItem(wrapper, wrapper.querySelector("video"));
    });
    applyPerRow();
}

function applyPerRow() {
    const active = isPerRowGridActive();
    videoGrid.classList.toggle("per-row-active", active);
    videoGrid.style.gridTemplateColumns = active
        ? "repeat(" + state.perRow + ", minmax(0, 1fr))"
        : "";
}

function matchesDimensionFilter(el) {
    if (state.dimensionFilters.size === 0) return true;
    const dimKey = el.dataset.width + "×" + el.dataset.height;
    return state.dimensionFilters.has(dimKey);
}

function matchesNameFilter(el) {
    if (state.nameFilters.size === 0) return true;
    return state.nameFilters.has(el.dataset.name);
}

function matchesActiveFilters(el) {
    return matchesDimensionFilter(el) && matchesNameFilter(el);
}

function applyFilters() {
    if (state.viewMode === "slider") {
        renderSlider();
        return;
    }

    videoGrid.querySelectorAll(".video-item").forEach((el) => {
        el.style.display = matchesActiveFilters(el) ? "" : "none";
    });
}

function getSliderItems() {
    return Array.from(videoGrid.querySelectorAll(".video-item")).filter(matchesActiveFilters);
}

const SLIDE_CLASSES = [
    "slide-anim",
    "slide-from-right",
    "slide-from-left",
    "slide-exit-left",
    "slide-exit-right",
];

function resetSlideClasses(el) {
    el.classList.remove(...SLIDE_CLASSES);
}

function renderSlider() {
    const allItems = Array.from(videoGrid.querySelectorAll(".video-item"));
    allItems.forEach((el) => {
        el.style.display = "none";
        resetSlideClasses(el);
    });

    const items = getSliderItems();
    if (items.length === 0) return;

    if (state.sliderIndex >= items.length) state.sliderIndex = items.length - 1;
    if (state.sliderIndex < 0) state.sliderIndex = 0;

    const currentItem = items[state.sliderIndex];
    currentItem.style.display = "";
}

let slideCleanup = null;

function slideToIndex(step) {
    const items = getSliderItems();
    if (items.length === 0) return;

    const outgoing = items[state.sliderIndex] || null;
    const newIndex = (((state.sliderIndex + step) % items.length) + items.length) % items.length;
    const incoming = items[newIndex];

    state.sliderIndex = newIndex;

    if (!outgoing || outgoing === incoming || items.length < 2) {
        renderSlider();
        return;
    }

    if (slideCleanup) slideCleanup();

    const direction = step > 0 ? "next" : "prev";

    outgoing.style.display = "";
    incoming.style.display = "";
    resetSlideClasses(outgoing);
    resetSlideClasses(incoming);
    outgoing.classList.add("slide-anim");
    incoming.classList.add("slide-anim");
    incoming.classList.add(direction === "next" ? "slide-from-right" : "slide-from-left");

    void outgoing.offsetWidth;
    void incoming.offsetWidth;

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            outgoing.classList.add(direction === "next" ? "slide-exit-left" : "slide-exit-right");
            incoming.classList.remove("slide-from-right", "slide-from-left");
        });
    });

    const cleanup = () => {
        Array.from(videoGrid.querySelectorAll(".video-item")).forEach((el) => {
            if (el !== incoming) el.style.display = "none";
            resetSlideClasses(el);
        });
        incoming.removeEventListener("transitionend", cleanup);
        clearTimeout(fallbackTimer);
        slideCleanup = null;
    };
    const fallbackTimer = setTimeout(cleanup, 400);
    incoming.addEventListener("transitionend", cleanup);
    slideCleanup = cleanup;
}

function updateSliderStageHeight() {
    if (state.viewMode !== "slider") {
        videoStage.style.height = "";
        return;
    }
    const topOffset = videoStage.getBoundingClientRect().top + window.scrollY;
    videoStage.style.height = Math.max(window.innerHeight - topOffset, 200) + "px";
}

function applyViewMode() {
    const isSlider = state.viewMode === "slider";
    videoGrid.classList.toggle("slider-view", isSlider);
    videoStage.classList.toggle("slider-mode", isSlider);
    sliderModeBtn.classList.toggle("active", isSlider);
    gridModeBtn.classList.toggle("active", !isSlider);
    updateToolbarVisibility();
    applyPerRow();
    applyFilters();
    updateSliderStageHeight();
}

function syncMuteToggleBtn() {
    const videos = Array.from(videoGrid.querySelectorAll("video"));
    const allMuted = videos.length === 0 || videos.every((video) => video.muted);
    muteToggleBtn.classList.toggle("active", allMuted);
    muteToggleBtn.innerHTML = icon(allMuted ? "speakerOn" : "speakerOff");
    muteToggleBtn.title = allMuted ? "Unmute All" : "Mute All";
    muteToggleBtn.setAttribute("aria-label", muteToggleBtn.title);
}

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("sonner-toast-container")?.setAttribute("theme", theme);
    state.theme = theme;
    try {
        localStorage.setItem(THEME_KEY, theme);
    } catch {
        /* localStorage unavailable */
    }
}

function initTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    state.theme = current === "dark" ? "dark" : "light";
    document.getElementById("sonner-toast-container")?.setAttribute("theme", state.theme);
}

function saveControlsState() {
    try {
        localStorage.setItem(
            CONTROLS_KEY,
            JSON.stringify({
                speed: state.speed,
                sortKey: state.sort.key,
                labelsVisible: state.labelsVisible,
                scrubberVisible: state.scrubberVisible,
                sizeScale: state.sizeScale,
                viewMode: state.viewMode,
                perRow: state.perRow,
            }),
        );
    } catch {
        /* localStorage unavailable */
    }
}

function loadControlsState() {
    try {
        const raw = localStorage.getItem(CONTROLS_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function applyControlsState(saved) {
    if (!saved) return;

    if (saved.sortKey === "name" || saved.sortKey === "dimension") {
        state.sort.key = saved.sortKey;
        setSortRadio(saved.sortKey);
    }

    if (typeof saved.labelsVisible === "boolean") {
        state.labelsVisible = saved.labelsVisible;
        videoGrid.classList.toggle("hide-labels", !state.labelsVisible);
        labelsBtn.classList.toggle("active", state.labelsVisible);
    }

    if (typeof saved.scrubberVisible === "boolean") {
        state.scrubberVisible = saved.scrubberVisible;
        videoGrid.classList.toggle("hide-scrubber", !state.scrubberVisible);
        scrubberBtn.classList.toggle("active", state.scrubberVisible);
    }

    if (saved.speed === 1 || saved.speed === 0.5 || saved.speed === 0.25) {
        state.speed = saved.speed;
        document.querySelectorAll(".speed-button").forEach((btn) => {
            btn.classList.toggle("active", Number(btn.dataset.speed) === saved.speed);
        });
    }

    const sizeScale = Number(saved.sizeScale);
    if (Number.isFinite(sizeScale) && sizeScale >= 0.05 && sizeScale <= 1) {
        state.sizeScale = sizeScale;
        sizeInput.value = String(Math.round(sizeScale * 100));
        applySizeToAll();
    }

    const perRow = Number(saved.perRow);
    if (Number.isInteger(perRow) && perRow >= 0 && perRow <= 12) {
        state.perRow = perRow;
        perRowInput.value = String(perRow);
        applyPerRow();
    }

    if (saved.viewMode === "grid" || saved.viewMode === "slider") {
        state.viewMode = saved.viewMode;
        applyViewMode();
    }
}

function buildItem(item) {
    const wrapper = document.createElement("div");
    wrapper.className = "video-item";
    wrapper.dataset.id = item.id;
    wrapper.dataset.name = item.name;
    wrapper.dataset.width = "0";
    wrapper.dataset.height = "0";

    const focusBtn = document.createElement("button");
    focusBtn.type = "button";
    focusBtn.className = "focus-button";
    focusBtn.title = "Focus this video";
    focusBtn.setAttribute("aria-label", "Focus this video");
    focusBtn.innerHTML = icon("focus");

    focusBtn.addEventListener("click", () => {
        wrapper.classList.toggle("focused");
        const anyFocused = videoGrid.querySelector(".video-item.focused") !== null;
        videoGrid.classList.toggle("focus-mode", anyFocused);
    });

    const video = document.createElement("video");
    video.src = item.url;
    video.autoplay = true;
    video.muted = true;
    video.playsInline = true;
    video.playbackRate = state.speed;

    const muteBtn = document.createElement("button");
    muteBtn.type = "button";
    muteBtn.className = "mute-button";
    muteBtn.innerHTML = icon("speakerOff");

    function syncMuteButton() {
        muteBtn.innerHTML = icon(video.muted ? "speakerOff" : "speakerOn");
        muteBtn.title = video.muted ? "Unmute" : "Mute";
        muteBtn.setAttribute("aria-label", muteBtn.title);
        muteBtn.classList.toggle("is-unmuted", !video.muted);
        syncMuteToggleBtn();
    }

    video.addEventListener("volumechange", syncMuteButton);
    syncMuteButton();

    muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
    });

    const playPauseBtn = document.createElement("button");
    playPauseBtn.type = "button";
    playPauseBtn.className = "play-pause-button";
    playPauseBtn.innerHTML = icon("pause");

    function syncPlayPauseButton() {
        playPauseBtn.innerHTML = icon(video.paused ? "play" : "pause");
        playPauseBtn.title = video.paused ? "Play" : "Pause";
        playPauseBtn.setAttribute("aria-label", playPauseBtn.title);
    }

    video.addEventListener("play", syncPlayPauseButton);
    video.addEventListener("pause", syncPlayPauseButton);
    syncPlayPauseButton();

    playPauseBtn.addEventListener("click", () => {
        if (video.paused) {
            video.play().catch(() => {});
        } else {
            video.pause();
        }
    });

    const replayBtn = document.createElement("button");
    replayBtn.type = "button";
    replayBtn.className = "replay-button";
    replayBtn.title = "Replay this video";
    replayBtn.setAttribute("aria-label", "Replay this video");
    replayBtn.innerHTML = icon("refresh");

    replayBtn.addEventListener("click", () => {
        video.pause();
        video.currentTime = 0;
        video.playbackRate = state.speed;
        video.play().catch(() => {});
    });

    const videoToolbar = document.createElement("div");
    videoToolbar.className = "video-toolbar";
    videoToolbar.appendChild(muteBtn);
    videoToolbar.appendChild(playPauseBtn);
    videoToolbar.appendChild(replayBtn);
    videoToolbar.appendChild(focusBtn);

    const scrubber = document.createElement("input");
    scrubber.type = "range";
    scrubber.className = "scrubber";
    scrubber.min = "0";
    scrubber.max = "100";
    scrubber.step = "0.01";
    scrubber.value = "0";

    const timeLabel = document.createElement("div");
    timeLabel.className = "time-label";
    timeLabel.textContent = "0:00.0000 / 0:00.0000";

    const nameEl = document.createElement("div");
    nameEl.className = "video-name";
    nameEl.title = item.name;
    nameEl.textContent = item.name;

    video.addEventListener("loadedmetadata", () => {
        wrapper.dataset.width = String(video.videoWidth || 320);
        wrapper.dataset.height = String(video.videoHeight || 180);
        applySizeToItem(wrapper, video);
        applyPerRow();

        scrubber.max = String(video.duration || 0);
        timeLabel.textContent = formatTime(video.currentTime) + " / " + formatTime(video.duration);

        video.playbackRate = state.speed;
        video.play().catch(() => {});

        refreshDimensionOptions();
        applyFilters();
    });

    video.addEventListener("timeupdate", () => {
        if (!scrubber.dragging) {
            scrubber.value = String(video.currentTime);
        }
        timeLabel.textContent = formatTime(video.currentTime) + " / " + formatTime(video.duration);
    });

    scrubber.addEventListener("mousedown", () => {
        scrubber.dragging = true;
    });

    scrubber.addEventListener("mouseup", () => {
        scrubber.dragging = false;
    });

    scrubber.addEventListener("input", () => {
        video.currentTime = Number(scrubber.value);
    });

    const clickIndicator = document.createElement("div");
    clickIndicator.className = "video-click-indicator";
    clickIndicator.hidden = true;

    const clickIndicatorBadge = document.createElement("span");
    clickIndicatorBadge.className = "video-click-badge";
    clickIndicator.appendChild(clickIndicatorBadge);

    let clickIndicatorTimer = null;

    function showClickIndicator(isPlaying) {
        clickIndicatorBadge.innerHTML = icon(isPlaying ? "play" : "pause");
        clickIndicator.hidden = false;
        void clickIndicator.offsetWidth;
        clickIndicator.classList.add("visible");

        clearTimeout(clickIndicatorTimer);
        clickIndicatorTimer = setTimeout(() => {
            clickIndicator.classList.remove("visible");
            clickIndicatorTimer = setTimeout(() => {
                clickIndicator.hidden = true;
            }, 200);
        }, 1000);
    }

    video.addEventListener("click", () => {
        if (video.paused) {
            video.play().catch(() => {});
            showClickIndicator(true);
        } else {
            video.pause();
            showClickIndicator(false);
        }
    });

    const videoFrame = document.createElement("div");
    videoFrame.className = "video-frame";
    videoFrame.appendChild(video);
    videoFrame.appendChild(clickIndicator);

    wrapper.appendChild(videoFrame);
    wrapper.appendChild(videoToolbar);
    wrapper.appendChild(scrubber);
    wrapper.appendChild(timeLabel);
    wrapper.appendChild(nameEl);

    return wrapper;
}

function addFiles(fileList) {
    const files = Array.from(fileList).filter(isVideoFile);

    files.forEach((file) => {
        const id = crypto.randomUUID();
        const url = URL.createObjectURL(file);
        const item = { id, file, url, name: extractName(file.name) };

        state.items.push(item);
        videoGrid.appendChild(buildItem(item));
    });

    if (files.length > 0) {
        updateToolbarVisibility();
        applySort(state.sort.key);
    }
}

function setRadioValue(panel, name, value) {
    const radio = panel.querySelector('input[name="' + name + '"][value="' + value + '"]');
    if (radio) radio.checked = true;
}

function setSortRadio(key) {
    setRadioValue(sortFilterPanel, "sortRadio", key);
}

function clearAll() {
    state.items.forEach((item) => URL.revokeObjectURL(item.url));
    state.items = [];
    videoGrid.innerHTML = "";
    videoGrid.classList.remove("focus-mode");
    state.sort = { key: "name" };
    state.dimensionFilters.clear();
    state.nameFilters.clear();
    state.sliderIndex = 0;
    setSortRadio("name");
    refreshDimensionOptions();

    updateToolbarVisibility();
    syncMuteToggleBtn();
    saveControlsState();
}

function applySort(key) {
    state.sort = { key };

    const items = Array.from(videoGrid.children);

    items.sort((a, b) => {
        let av, bv;

        if (key === "name") {
            av = a.dataset.name.toLowerCase();
            bv = b.dataset.name.toLowerCase();
        } else {
            av = Number(a.dataset.width) * Number(a.dataset.height);
            bv = Number(b.dataset.width) * Number(b.dataset.height);
        }

        if (av < bv) return -1;
        if (av > bv) return 1;
        return 0;
    });

    items.forEach((item) => videoGrid.appendChild(item));
}

selectBtn.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", (e) => {
    addFiles(e.target.files);
    fileInput.value = "";
});

clearBtn.addEventListener("click", clearAll);

["dragenter", "dragover"].forEach((evt) => {
    dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add("drag-over");
    });
});

["dragleave", "drop"].forEach((evt) => {
    dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove("drag-over");
    });
});

dropzone.addEventListener("drop", (e) => {
    if (e.dataTransfer && e.dataTransfer.files) {
        addFiles(e.dataTransfer.files);
    }
});

let sortFilterCloseTimer = null;

function setSortFilterOpen(open) {
    clearTimeout(sortFilterCloseTimer);

    if (open) {
        sortFilterPanel.hidden = false;
        // Force reflow so the transition runs from the closed state.
        void sortFilterPanel.offsetWidth;
        sortFilterPanel.classList.add("open");
    } else {
        sortFilterPanel.classList.remove("open");
        sortFilterCloseTimer = setTimeout(() => {
            sortFilterPanel.hidden = true;
        }, 220);
    }

    try {
        localStorage.setItem(SORT_FILTER_OPEN_KEY, open ? "1" : "0");
    } catch {
        /* localStorage unavailable */
    }
}

sortFilterToggle.addEventListener("click", () => {
    setSortFilterOpen(sortFilterPanel.hidden);
});

sortFilterCloseBtn.addEventListener("click", () => setSortFilterOpen(false));

document.querySelectorAll(".sort-filter-link").forEach((btn) => {
    btn.addEventListener("click", () => {
        const listEl = document.getElementById(btn.dataset.target);
        const targetSet = listEl === nameCheckboxList ? state.nameFilters : state.dimensionFilters;
        const selectAll = btn.dataset.action === "all";
        listEl.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
            cb.checked = selectAll;
            if (selectAll) {
                targetSet.add(cb.value);
            } else {
                targetSet.delete(cb.value);
            }
        });
        updateSortFilterToggleLabel();
        applyFilters();
    });
});

sortFilterPanel.querySelectorAll('input[name="sortRadio"]').forEach((radio) => {
    radio.addEventListener("change", () => {
        if (!radio.checked) return;
        applySort(radio.value);
        saveControlsState();
    });
});

dimensionCheckboxList.addEventListener("change", (e) => {
    if (e.target.type !== "checkbox") return;
    if (e.target.checked) {
        state.dimensionFilters.add(e.target.value);
    } else {
        state.dimensionFilters.delete(e.target.value);
    }
    updateSortFilterToggleLabel();
    applyFilters();
});

nameCheckboxList.addEventListener("change", (e) => {
    if (e.target.type !== "checkbox") return;
    if (e.target.checked) {
        state.nameFilters.add(e.target.value);
    } else {
        state.nameFilters.delete(e.target.value);
    }
    updateSortFilterToggleLabel();
    applyFilters();
});

function clampInput(input) {
    const min = Number(input.min);
    const max = Number(input.max);
    let value = Number(input.value);
    if (!Number.isFinite(value)) value = min;
    value = Math.min(max, Math.max(min, value));
    input.value = String(value);
    return value;
}

sizeSpinner.querySelectorAll(".spinner-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const step = Number(btn.dataset.step) * Number(sizeInput.step);
        sizeInput.value = String(Number(sizeInput.value) + step);
        sizeInput.dispatchEvent(new Event("change", { bubbles: true }));
    });
});

perRowSpinner.querySelectorAll(".spinner-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const step = Number(btn.dataset.step) * Number(perRowInput.step);
        perRowInput.value = String(Number(perRowInput.value) + step);
        perRowInput.dispatchEvent(new Event("change", { bubbles: true }));
    });
});

sizeInput.addEventListener("change", () => {
    const percent = clampInput(sizeInput);
    state.sizeScale = percent / 100;
    applySizeToAll();
    saveControlsState();
});

perRowInput.addEventListener("change", () => {
    state.perRow = clampInput(perRowInput);
    applyPerRow();
    saveControlsState();
});

refreshBtn.addEventListener("click", () => {
    document.querySelectorAll("#videoGrid video").forEach((video) => {
        video.pause();
        video.currentTime = 0;
        video.playbackRate = state.speed;
        video.play().catch(() => {});
    });
});

muteToggleBtn.addEventListener("click", () => {
    const videos = Array.from(videoGrid.querySelectorAll("video"));
    const allMuted = videos.length > 0 && videos.every((video) => video.muted);
    videos.forEach((video) => {
        video.muted = !allMuted;
    });
});

unfocusAllBtn.addEventListener("click", () => {
    videoGrid
        .querySelectorAll(".video-item.focused")
        .forEach((el) => el.classList.remove("focused"));
    videoGrid.classList.remove("focus-mode");
});

labelsBtn.addEventListener("click", () => {
    state.labelsVisible = !state.labelsVisible;
    videoGrid.classList.toggle("hide-labels", !state.labelsVisible);
    labelsBtn.classList.toggle("active", state.labelsVisible);
    saveControlsState();
});

scrubberBtn.addEventListener("click", () => {
    state.scrubberVisible = !state.scrubberVisible;
    videoGrid.classList.toggle("hide-scrubber", !state.scrubberVisible);
    scrubberBtn.classList.toggle("active", state.scrubberVisible);
    saveControlsState();
});

sliderModeBtn.addEventListener("click", () => {
    if (state.viewMode === "slider") return;
    state.viewMode = "slider";
    state.sliderIndex = 0;
    applyViewMode();
    saveControlsState();
});

gridModeBtn.addEventListener("click", () => {
    if (state.viewMode === "grid") return;
    state.viewMode = "grid";
    applyViewMode();
    saveControlsState();
});

sliderPrevBtn.addEventListener("click", () => {
    slideToIndex(-1);
});

sliderNextBtn.addEventListener("click", () => {
    slideToIndex(1);
});

themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
});

infoToastToggle.addEventListener("click", () => {
    infoToastPanel.hidden = !infoToastPanel.hidden;
});

document.addEventListener("click", (e) => {
    if (infoToastPanel.hidden) return;
    if (e.target === infoToastToggle || infoToastToggle.contains(e.target)) return;
    if (infoToastPanel.contains(e.target)) return;
    infoToastPanel.hidden = true;
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !infoToastPanel.hidden) {
        infoToastPanel.hidden = true;
    }
});

releaseNotesToggle.addEventListener("click", () => {
    releaseNotesPanel.hidden = !releaseNotesPanel.hidden;
});

releaseNotesClose.addEventListener("click", () => {
    releaseNotesPanel.hidden = true;
});

document.addEventListener("click", (e) => {
    if (releaseNotesPanel.hidden) return;
    if (e.target === releaseNotesToggle || releaseNotesToggle.contains(e.target)) return;
    if (releaseNotesPanel.contains(e.target)) return;
    releaseNotesPanel.hidden = true;
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !releaseNotesPanel.hidden) {
        releaseNotesPanel.hidden = true;
    }
});

let notepadCloseTimer = null;

function setNotepadOpen(open) {
    clearTimeout(notepadCloseTimer);
    notepadToggle.classList.toggle("active", open);

    if (open) {
        notepadPanel.hidden = false;
        // Force reflow so the transition runs from the closed state.
        void notepadPanel.offsetWidth;
        notepadPanel.classList.add("open");
    } else {
        notepadPanel.classList.remove("open");
        notepadCloseTimer = setTimeout(() => {
            notepadPanel.hidden = true;
        }, 220);
    }

    try {
        localStorage.setItem(NOTEPAD_OPEN_KEY, open ? "1" : "0");
    } catch {
        /* localStorage unavailable */
    }
}

function saveNotepadContent() {
    try {
        localStorage.setItem(NOTEPAD_CONTENT_KEY, JSON.stringify(notepadEditor.getContents()));
    } catch {
        /* localStorage unavailable */
    }
}

notepadToggle.addEventListener("click", () => {
    setNotepadOpen(notepadPanel.hidden);
});

notepadCloseBtn.addEventListener("click", () => setNotepadOpen(false));

notepadClearBtn.addEventListener("click", () => {
    notepadEditor.setText("");
    saveNotepadContent();
    notepadEditor.focus();
});

// Duration calculator under the Notepad: type or paste timestamps, e.g.
// 00:00:01.725 / 00:00:03.575 → 1.850s. Shows each consecutive pair and, with
// three or more, the span from the first to the last.
const NOTEPAD_STAMP_RE = /\d+:\d{1,2}(?::\d{1,2})?(?:\.\d+)?/g;
const NOTEPAD_DURATION_KEY = "video-preview-notepad-duration";

function renderNotepadDuration() {
    const stamps = (notepadDurationInput.value.match(NOTEPAD_STAMP_RE) || [])
        .map((text) => ({ text, seconds: parseTimestamp(text) }))
        .filter((stamp) => !Number.isNaN(stamp.seconds));
    notepadDurationResult.replaceChildren();
    if (stamps.length < 2) {
        notepadDurationResult.textContent = "Enter two timestamps to see the duration";
        notepadDurationResult.classList.add("empty");
        return;
    }
    notepadDurationResult.classList.remove("empty");

    const addRow = (label, seconds, total) => {
        const row = document.createElement("div");
        row.className = "notepad-duration-row" + (total ? " total" : "");
        const range = document.createElement("span");
        range.className = "notepad-duration-range";
        range.textContent = label;
        const value = document.createElement("span");
        value.className = "notepad-duration-value";
        value.textContent = `${seconds.toFixed(3)}s`;
        value.title = formatClock(seconds);
        row.append(range, value);
        notepadDurationResult.appendChild(row);
    };

    for (let i = 1; i < stamps.length; i++) {
        const a = stamps[i - 1];
        const b = stamps[i];
        addRow(`${a.text} → ${b.text}`, Math.abs(b.seconds - a.seconds), false);
    }
    if (stamps.length > 2) {
        const first = stamps[0];
        const last = stamps[stamps.length - 1];
        addRow("First → last", Math.abs(last.seconds - first.seconds), true);
    }
}

notepadDurationInput.addEventListener("input", () => {
    renderNotepadDuration();
    try {
        localStorage.setItem(NOTEPAD_DURATION_KEY, notepadDurationInput.value);
    } catch {
        /* localStorage unavailable */
    }
});

notepadEditor.on("text-change", (delta, oldDelta, source) => {
    if (source !== "user") return;
    saveNotepadContent();
});

function initNotepad() {
    try {
        const savedContent = localStorage.getItem(NOTEPAD_CONTENT_KEY);
        if (savedContent) {
            notepadEditor.setContents(JSON.parse(savedContent));
        } else {
            const legacyText = localStorage.getItem("video-preview-notepad-text");
            if (legacyText) {
                notepadEditor.setText(legacyText);
                saveNotepadContent();
            }
        }

        notepadDurationInput.value = localStorage.getItem(NOTEPAD_DURATION_KEY) || "";
        if (localStorage.getItem(NOTEPAD_OPEN_KEY) === "1") {
            setNotepadOpen(true);
        }
    } catch {
        /* localStorage unavailable */
    }
}

function initSortFilter() {
    try {
        if (localStorage.getItem(SORT_FILTER_OPEN_KEY) === "1") {
            setSortFilterOpen(true);
        }
    } catch {
        /* localStorage unavailable */
    }
}

document.querySelectorAll(".speed-button").forEach((button) => {
    button.addEventListener("click", () => {
        const speed = Number(button.dataset.speed);
        state.speed = speed;

        document.querySelectorAll(".speed-button").forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");

        document.querySelectorAll("#videoGrid video").forEach((video) => {
            video.pause();
            video.currentTime = 0;
            video.playbackRate = speed;
            video.play().catch(() => {});
        });

        saveControlsState();
    });
});

let playbackToastTimer = null;

function showPlaybackToast(isPlaying) {
    playbackToastIcon.innerHTML = icon(isPlaying ? "play" : "pause");
    playbackToastText.textContent = isPlaying ? "Playing" : "Paused";
    playbackToast.hidden = false;
    // Force reflow so the transition re-triggers on rapid toggles.
    void playbackToast.offsetWidth;
    playbackToast.classList.add("visible");

    clearTimeout(playbackToastTimer);
    playbackToastTimer = setTimeout(() => {
        playbackToast.classList.remove("visible");
        playbackToastTimer = setTimeout(() => {
            playbackToast.hidden = true;
        }, 200);
    }, 1000);
}

function toggleAllPlayback() {
    const scope = videoGrid.classList.contains("focus-mode")
        ? ".video-item.focused video"
        : "video";
    const videos = Array.from(videoGrid.querySelectorAll(scope));
    if (videos.length === 0) return;

    const anyPlaying = videos.some((video) => !video.paused);
    videos.forEach((video) => {
        if (anyPlaying) {
            video.pause();
        } else {
            video.play().catch(() => {});
        }
    });

    showPlaybackToast(!anyPlaying);
}

function scrubTargets() {
    const scope = videoGrid.classList.contains("focus-mode")
        ? ".video-item.focused video"
        : "video";
    return Array.from(videoGrid.querySelectorAll(scope)).filter((video) => video.duration > 0);
}

let globalScrubbing = false;
let resumeAfterScrub = [];

// Keep the floating bar centred over the main panel (between the Sort & Filter
// and Notepad side panels) instead of the whole window. The observer also fires
// while the panels animate open/closed.
const mainPanel = document.querySelector(".panel");

function layoutGlobalBar() {
    const rect = mainPanel.getBoundingClientRect();
    globalScrubberBar.style.left = rect.left + rect.width / 2 + "px";
    globalScrubberBar.style.width = Math.max(320, Math.min(1500, rect.width - 48)) + "px";
}

new ResizeObserver(layoutGlobalBar).observe(mainPanel);
window.addEventListener("resize", layoutGlobalBar);
layoutGlobalBar();

// The global scrubber's track is drawn by CSS (so only the handle can change colour
// when selected); --fill tells it how much of the track to paint as played.
function updateScrubberFill() {
    const pct = (Number(globalScrubber.value) / Number(globalScrubber.max)) * 100;
    globalScrubber.style.setProperty("--fill", pct + "%");
}

function syncGlobalScrubber() {
    const videos = scrubTargets();
    globalScrubberBar.hidden = videos.length === 0;
    if (videos.length === 0 && savedMarkers.length) {
        savedMarkers = [];
        markerColorIndex = 0;
        renderMarkers();
    }
    if (globalScrubbing || videos.length === 0) return;
    const ref = videos.reduce((a, b) => (b.duration > a.duration ? b : a));
    globalScrubber.value = String((ref.currentTime / ref.duration) * 1000);
    updateScrubberFill();
    globalTimeLabel.textContent = formatTime(ref.currentTime) + " / " + formatTime(ref.duration);
}

function refVideo() {
    const videos = scrubTargets();
    return videos.length ? videos.reduce((a, b) => (b.duration > a.duration ? b : a)) : null;
}

// Accepts "12.345", "1:30.5", or "0:01:30.500"; returns seconds or NaN.
function parseTimestamp(text) {
    const parts = text.trim().split(":");
    if (parts.length > 3 || parts.some((p) => !/^\d+(\.\d+)?$/.test(p))) return NaN;
    return parts.reduce((acc, p) => acc * 60 + Number(p), 0);
}

function formatClock(seconds) {
    const ms = Math.round(seconds * 1000);
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = (ms % 60000) / 1000;
    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(h)}:${pad(m)}:${s.toFixed(3).padStart(6, "0")}`;
}

function seekAll(pause) {
    const t = parseTimestamp(globalSeekInput.value);
    if (Number.isNaN(t)) {
        globalSeekInput.classList.add("invalid");
        toast.error("Invalid timestamp", { description: "Try 12.345 or 0:01:30.500" });
        return;
    }
    globalSeekInput.classList.remove("invalid");
    scrubTargets().forEach((video) => {
        if (pause) video.pause();
        video.currentTime = Math.min(t, video.duration);
    });
    syncGlobalPlayPause();
}

// Clicking a timestamp written in the Notepad seeks all videos to it.
function seekAllTo(seconds) {
    scrubTargets().forEach((video) => {
        video.currentTime = Math.min(seconds, video.duration);
    });
    syncGlobalPlayPause();
}

// Finds the timestamp under a mouse position, using the text's on-screen bounds
// so only clicks directly on the timestamp count (not the empty space after it).
function notepadTimestampAt(clientX, clientY) {
    const container = notepadEditor.container.getBoundingClientRect();
    const x = clientX - container.left;
    const y = clientY - container.top;
    const text = notepadEditor.getText();
    for (const match of text.matchAll(NOTEPAD_STAMP_RE)) {
        const seconds = parseTimestamp(match[0]);
        if (Number.isNaN(seconds)) continue;
        const b = notepadEditor.getBounds(match.index, match[0].length);
        if (x >= b.left && x <= b.left + b.width && y >= b.top && y <= b.top + b.height) {
            return seconds;
        }
    }
    return null;
}

let notepadHoverRaf = 0;
notepadEditor.root.addEventListener("mousemove", (e) => {
    if (notepadHoverRaf) return;
    const { clientX, clientY } = e;
    notepadHoverRaf = requestAnimationFrame(() => {
        notepadHoverRaf = 0;
        const hit = notepadTimestampAt(clientX, clientY) !== null;
        notepadEditor.root.classList.toggle("over-timestamp", hit);
    });
});
notepadEditor.root.addEventListener("mouseleave", () => {
    notepadEditor.root.classList.remove("over-timestamp");
});
notepadEditor.root.addEventListener("click", (e) => {
    // A drag-selection isn't a click on the timestamp.
    if (!window.getSelection().isCollapsed) return;
    const seconds = notepadTimestampAt(e.clientX, e.clientY);
    if (seconds !== null) seekAllTo(seconds);
});

globalSeekForm.addEventListener("submit", (e) => {
    e.preventDefault();
    seekAll(false);
});
document.getElementById("globalSeekPauseBtn").addEventListener("click", () => seekAll(true));
globalSeekInput.addEventListener("input", () => globalSeekInput.classList.remove("invalid"));

// Saved timestamps: drawn as labelled ticks on the scrubber and appended to the Notepad.
// Each saved timestamp gets the next colour; the same colour is used in the Notepad.
const MARKER_COLORS = [
    "#f79009",
    "#12b76a",
    "#2e90fa",
    "#7a5af8",
    "#ee46bc",
    "#06aed4",
    "#f04438",
    "#a16207",
];
let savedMarkers = [];
let markerColorIndex = 0;

function renderMarkers() {
    globalMarkers.replaceChildren();
    globalClearMarkersBtn.hidden = savedMarkers.length === 0;
    const ref = refVideo();
    if (!ref) return;
    savedMarkers.forEach(({ time, color }) => {
        if (time > ref.duration) return;
        const stamp = formatClock(time);
        const marker = document.createElement("div");
        marker.className = "global-marker";
        marker.style.setProperty("--marker-color", color);
        // Keep ticks aligned with the range thumb's travel (thumb is ~16px wide).
        marker.style.left = `calc(${time / ref.duration} * (100% - 16px) + 8px)`;

        const tick = document.createElement("button");
        tick.type = "button";
        tick.className = "global-marker-tick";
        tick.title = "Jump to " + stamp;
        tick.setAttribute("aria-label", "Jump to " + stamp);
        tick.addEventListener("click", () => {
            scrubTargets().forEach((video) => {
                video.currentTime = Math.min(time, video.duration);
            });
        });

        const label = document.createElement("span");
        label.className = "global-marker-label";
        const text = document.createElement("span");
        text.textContent = stamp;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "global-marker-remove";
        remove.title = "Remove saved timestamp";
        remove.setAttribute("aria-label", "Remove " + stamp);
        remove.innerHTML = "&times;";
        remove.addEventListener("click", () => removeMarker(time));
        label.append(text, remove);

        marker.append(tick, label);
        globalMarkers.appendChild(marker);
    });
}

// Deletes the first Notepad line that is exactly this stamp; returns whether one was found.
function removeNotepadStampLine(stamp) {
    const lines = notepadEditor.getText().replace(/\n$/, "").split("\n");
    const idx = lines.indexOf(stamp);
    if (idx === -1) return false;
    let offset = lines.slice(0, idx).reduce((n, l) => n + l.length + 1, 0);
    let length = stamp.length;
    if (idx < lines.length - 1) {
        length += 1;
    } else if (idx > 0) {
        offset -= 1;
        length += 1;
    }
    notepadEditor.deleteText(offset, length, "user");
    return true;
}

// Drops the marker and the matching Notepad line (only if it's exactly the stamp).
function removeMarker(time) {
    const stamp = formatClock(time);
    savedMarkers = savedMarkers.filter((m) => formatClock(m.time) !== stamp);
    renderMarkers();
    removeNotepadStampLine(stamp);
    toast("Removed timestamp", { description: stamp });
}

function clearMarkers() {
    const count = savedMarkers.length;
    if (!count) return;
    savedMarkers.forEach(({ time }) => {
        const stamp = formatClock(time);
        // A timestamp saved more than once has one Notepad line per save.
        while (removeNotepadStampLine(stamp));
    });
    savedMarkers = [];
    markerColorIndex = 0;
    renderMarkers();
    toast(count === 1 ? "Cleared 1 timestamp" : `Cleared ${count} timestamps`);
}

function appendToNotepad(text, color) {
    const end = notepadEditor.getLength() - 1;
    const needsBreak = end > 0 && notepadEditor.getText(end - 1, 1) !== "\n";
    if (needsBreak) notepadEditor.insertText(end, "\n", { color: false }, "user");
    notepadEditor.insertText(end + (needsBreak ? 1 : 0), text, { color }, "user");
}

globalClearMarkersBtn.addEventListener("click", clearMarkers);

globalSaveTimeBtn.addEventListener("click", () => {
    const ref = refVideo();
    if (!ref) return;
    const time = ref.currentTime;
    const stamp = formatClock(time);
    let marker = savedMarkers.find((m) => formatClock(m.time) === stamp);
    if (!marker) {
        marker = { time, color: MARKER_COLORS[markerColorIndex++ % MARKER_COLORS.length] };
        savedMarkers.push(marker);
        renderMarkers();
    }
    appendToNotepad(stamp, marker.color);
    if (notepadPanel.hidden) setNotepadOpen(true);
    toast.success("Saved to Notepad", { description: stamp });
});

globalCopyTimeBtn.addEventListener("click", async () => {
    const ref = refVideo();
    if (!ref) return;
    try {
        await navigator.clipboard.writeText(formatClock(ref.currentTime));
        toast.success("Timestamp copied", { description: formatClock(ref.currentTime) });
    } catch {
        toast.error("Couldn't copy to clipboard");
    }
});

// Capture frame: grab the current frame of each video, preview them in a modal,
// and only download once the user confirms.
let capturedFrames = [];

function closeCaptureModal() {
    captureModal.hidden = true;
    captureModalGrid.replaceChildren();
    capturedFrames.forEach((frame) => URL.revokeObjectURL(frame.url));
    capturedFrames = [];
}

function captureFrame(video, index) {
    return new Promise((resolve) => {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext("2d").drawImage(video, 0, 0);
        const name = video.closest(".video-item")?.dataset.name || `video-${index + 1}`;
        const stamp = formatClock(video.currentTime);
        canvas.toBlob((blob) => {
            if (!blob) return resolve(null);
            resolve({
                blob,
                url: URL.createObjectURL(blob),
                name,
                stamp,
                filename: `${name}-${stamp.replace(/:/g, "-")}.png`,
                width: canvas.width,
                height: canvas.height,
            });
        }, "image/png");
    });
}

globalCaptureBtn.addEventListener("click", async () => {
    const videos = scrubTargets().filter((video) => video.videoWidth);
    if (!videos.length) return;
    const frames = (await Promise.all(videos.map(captureFrame))).filter(Boolean);
    if (!frames.length) return;

    closeCaptureModal();
    capturedFrames = frames;
    frames.forEach((frame) => {
        const figure = document.createElement("figure");
        figure.className = "capture-modal-item";
        const img = document.createElement("img");
        img.src = frame.url;
        img.alt = `${frame.name} at ${frame.stamp}`;
        const caption = document.createElement("figcaption");
        caption.textContent = `${frame.name} · ${frame.stamp} · ${frame.width}×${frame.height}`;
        figure.append(img, caption);
        captureModalGrid.appendChild(figure);
    });
    captureModalSave.querySelector("span").textContent =
        frames.length > 1 ? `Save ${frames.length} images` : "Save as image";
    captureModal.hidden = false;
    captureModalSave.focus();
});

captureModalSave.addEventListener("click", () => {
    const count = capturedFrames.length;
    capturedFrames.forEach((frame) => {
        const a = document.createElement("a");
        a.href = frame.url;
        a.download = frame.filename;
        a.click();
    });
    closeCaptureModal();
    toast.success(count > 1 ? `Saved ${count} images` : "Saved image");
});
document.getElementById("captureModalCancel").addEventListener("click", closeCaptureModal);
document.getElementById("captureModalClose").addEventListener("click", closeCaptureModal);
captureModal.querySelector("[data-close]").addEventListener("click", closeCaptureModal);
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !captureModal.hidden) closeCaptureModal();
});

function syncGlobalPlayPause() {
    const playing = scrubTargets().some((video) => !video.paused);
    globalPlayPauseBtn.innerHTML = icon(playing ? "pause" : "play");
    globalPlayPauseBtn.title = playing ? "Pause" : "Play";
    globalPlayPauseBtn.setAttribute("aria-label", globalPlayPauseBtn.title);
}

globalPlayPauseBtn.addEventListener("click", () => {
    toggleAllPlayback();
    syncGlobalPlayPause();
});
videoGrid.addEventListener("play", syncGlobalPlayPause, true);
videoGrid.addEventListener("pause", syncGlobalPlayPause, true);

function endGlobalScrub() {
    if (!globalScrubbing) return;
    globalScrubbing = false;
    cancelAnimationFrame(scrubRaf);
    scrubRaf = 0;
    // Only seek if the handle actually moved; a plain click on it must leave the
    // video exactly where it is (scrubFrac would be stale from an earlier scrub).
    if (scrubMoved) applyScrub(true);
    scrubMoved = false;
    resumeAfterScrub.forEach((video) => video.play().catch(() => {}));
    resumeAfterScrub = [];
}

globalScrubber.addEventListener("pointerdown", () => {
    globalScrubbing = true;
    scrubMoved = false;
    const ref = refVideo();
    if (ref) scrubFrac = ref.currentTime / ref.duration;
    resumeAfterScrub = scrubTargets().filter((video) => !video.paused);
    resumeAfterScrub.forEach((video) => video.pause());
});
let scrubFrac = 0;
let scrubMoved = false;
let scrubRaf = 0;

// Seek only videos that aren't mid-seek, using the latest value; re-run when
// they finish so the picture always catches up to the handle (no seek queue).
function applyScrub(precise) {
    scrubRaf = 0;
    let pending = false;
    // Every video goes to the same time (as shown on the label, from the longest
    // video), not the same percentage of its own length; shorter ones stop at their end.
    const ref = refVideo();
    const target = ref ? scrubFrac * ref.duration : 0;
    scrubTargets().forEach((video) => {
        if (video.seeking && !precise) {
            pending = true;
            return;
        }
        const t = Math.min(target, video.duration);
        if (!precise && typeof video.fastSeek === "function") {
            video.fastSeek(t);
        } else {
            video.currentTime = t;
        }
    });
    if (pending) scheduleScrub();
}

function scheduleScrub() {
    if (!scrubRaf) scrubRaf = requestAnimationFrame(() => applyScrub(false));
}

globalScrubber.addEventListener("input", () => {
    scrubMoved = true;
    scrubFrac = Number(globalScrubber.value) / 1000;
    updateScrubberFill();
    const videos = scrubTargets();
    const ref = videos.reduce((a, b) => (b.duration > a.duration ? b : a), videos[0]);
    if (ref) {
        globalTimeLabel.textContent =
            formatTime(scrubFrac * ref.duration) + " / " + formatTime(ref.duration);
    }
    if (globalScrubbing) {
        scheduleScrub();
    } else {
        applyScrub(true);
    }
});
// ←/→ on the focused scrubber steps in 0.05s increments (0.05 → 0.10 → 0.15…);
// holding repeats the step, releasing stops and resumes what was playing.
let keyStepSeconds = KEY_STEP_DEFAULT;
const KEY_STEP_TOLERANCE_SECONDS = 0.01;
const KEY_REPEAT_DELAY_MS = 300;
const KEY_REPEAT_MS = 100;
let keyScrubDir = 0;
let keyScrubTimer = 0;
// Last position a key press asked for. Videos snap to frames, so re-reading
// currentTime on the next tap would lose steps smaller than a frame.
let lastKeyTarget = null;

function applyStepChoice() {
    const custom = globalStepSelect.value === "custom";
    globalStepCustom.hidden = !custom;
    if (custom) {
        const v = Number(globalStepCustom.value);
        // Ignore empty/invalid input and keep the last good step.
        if (Number.isFinite(v) && v >= 0.001) keyStepSeconds = v;
    } else {
        keyStepSeconds = Number(globalStepSelect.value);
    }
    try {
        localStorage.setItem(KEY_STEP_STORAGE_KEY, globalStepSelect.value);
        localStorage.setItem(KEY_STEP_CUSTOM_STORAGE_KEY, globalStepCustom.value);
    } catch {
        /* localStorage unavailable */
    }
}

try {
    const saved = localStorage.getItem(KEY_STEP_STORAGE_KEY);
    const savedCustom = localStorage.getItem(KEY_STEP_CUSTOM_STORAGE_KEY);
    if (savedCustom) globalStepCustom.value = savedCustom;
    if (saved === "custom" || KEY_STEP_OPTIONS.includes(Number(saved))) {
        globalStepSelect.value = saved;
    } else {
        globalStepSelect.value = String(KEY_STEP_DEFAULT);
    }
} catch {
    globalStepSelect.value = String(KEY_STEP_DEFAULT);
}
applyStepChoice();
globalStepSelect.addEventListener("change", () => {
    applyStepChoice();
    if (globalStepSelect.value === "custom") globalStepCustom.focus();
});
globalStepCustom.addEventListener("input", applyStepChoice);

function stepKeyScrub(dir) {
    const ref = refVideo();
    if (!ref) return;
    const current = scrubFrac * ref.duration;
    // Seeks land on frame boundaries, so a video asked for 2.05 can report 2.0499.
    // Treat a position within the tolerance of a step as being on it, otherwise
    // the next press targets the same step again and never moves forward.
    const tolerance = Math.min(KEY_STEP_TOLERANCE_SECONDS, keyStepSeconds / 2);
    const nearest = Math.round(current / keyStepSeconds);
    const onStep = Math.abs(current - nearest * keyStepSeconds) <= tolerance;
    const ticks = onStep ? nearest : current / keyStepSeconds;
    const next =
        (dir > 0 ? Math.floor(ticks + 1e-6) + 1 : Math.ceil(ticks - 1e-6) - 1) * keyStepSeconds;
    const clamped = Math.min(ref.duration, Math.max(0, next));
    lastKeyTarget = clamped;
    scrubMoved = true;
    scrubFrac = clamped / ref.duration;
    globalScrubber.value = String(scrubFrac * 1000);
    updateScrubberFill();
    globalTimeLabel.textContent = formatTime(clamped) + " / " + formatTime(ref.duration);
    applyScrub(true);
}

function repeatKeyScrub() {
    if (!keyScrubDir) return;
    stepKeyScrub(keyScrubDir);
    keyScrubTimer = setTimeout(repeatKeyScrub, KEY_REPEAT_MS);
}

function stopKeyScrub() {
    if (!keyScrubDir) return;
    keyScrubDir = 0;
    clearTimeout(keyScrubTimer);
    endGlobalScrub();
}

globalScrubber.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const dir = e.key === "ArrowLeft" ? -1 : 1;
    if (keyScrubDir === dir) return;
    if (!globalScrubbing) {
        globalScrubbing = true;
        resumeAfterScrub = scrubTargets().filter((video) => !video.paused);
        resumeAfterScrub.forEach((video) => video.pause());
        const ref = refVideo();
        const wasPlaying = resumeAfterScrub.length > 0;
        const continuing =
            ref &&
            !wasPlaying &&
            lastKeyTarget !== null &&
            Math.abs(ref.currentTime - lastKeyTarget) <= 0.1;
        scrubFrac = ref ? (continuing ? lastKeyTarget : ref.currentTime) / ref.duration : 0;
        // Stepping frame by frame while playback resumes on release would contradict
        // itself, so arrow keys leave the videos paused (unlike mouse scrubbing).
        resumeAfterScrub = [];
    }
    keyScrubDir = dir;
    clearTimeout(keyScrubTimer);
    stepKeyScrub(dir);
    keyScrubTimer = setTimeout(repeatKeyScrub, KEY_REPEAT_DELAY_MS);
});
globalScrubber.addEventListener("keyup", (e) => {
    if (
        (e.key === "ArrowLeft" && keyScrubDir === -1) ||
        (e.key === "ArrowRight" && keyScrubDir === 1)
    ) {
        stopKeyScrub();
    }
});
globalScrubber.addEventListener("blur", stopKeyScrub);
window.addEventListener("pointerup", endGlobalScrub);
window.addEventListener("pointercancel", endGlobalScrub);
videoGrid.addEventListener("timeupdate", syncGlobalScrubber, true);
videoGrid.addEventListener("loadedmetadata", syncGlobalScrubber, true);
videoGrid.addEventListener("loadedmetadata", renderMarkers, true);

document.addEventListener("keydown", (e) => {
    if (e.code !== "Space") return;

    const tag = e.target.tagName;
    if (
        tag === "INPUT" ||
        tag === "SELECT" ||
        tag === "TEXTAREA" ||
        tag === "BUTTON" ||
        e.target.isContentEditable
    ) {
        return;
    }

    e.preventDefault();
    toggleAllPlayback();
});

window.addEventListener("resize", () => {
    updateSliderStageHeight();
    applyPerRow();
});

initTheme();
applyControlsState(loadControlsState());
syncMuteToggleBtn();
initNotepad();
renderNotepadDuration();
initSortFilter();
