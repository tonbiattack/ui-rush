import type { PracticalEn } from "../locale-types";

/** 実践ケースの英語版（1〜57件目）。キーは PracticalCase.id。 */
export const PRACTICAL_EN_A: Record<string, PracticalEn> = {
  "case-select-one": {
    prompt: "One field must choose a single prefecture. The 47 options are fixed, there is no need to narrow by typing, and the chosen value should stay in the form.",
    reason: "A fixed set of options, one choice, a value kept in the form: a select. There is no need to narrow by typing, so it needs no text input.",
    distractorReasons: [
      "It allows several choices, so it cannot meet the one-only condition.",
      "There is no need to narrow by typing, so there is no reason to carry a text field.",
      "It allows several choices and always shows every option, which takes too much room for 47 items.",
    ],
  },
  "case-combobox-many": {
    prompt: "One field must choose a client company. There are hundreds of candidates and people should narrow them by typing part of the name.",
    reason: "Hundreds of candidates that need narrowing by typing call for a combobox. It combines an input with a candidate list.",
    distractorReasons: [
      "It would make people scroll through hundreds of rows and struggle to reach the target.",
      "It always lays out hundreds of options, so there is simply not enough room.",
      "It opens a list of actions when pressed and has no input for narrowing values.",
    ],
  },
  "case-multiselect-tags": {
    prompt: "People should choose several tags for an article from an existing list. Three or five should both be allowed.",
    reason: "Choosing several values from an existing list is a multiselect. It can hold more than one chosen value.",
    distractorReasons: [
      "It allows only one value, so it cannot meet the requirement to attach several.",
      "Choosing one clears the others, so it cannot hold several.",
      "It switches what is displayed; it is not for choosing and keeping values.",
    ],
  },
  "case-modal-confirm": {
    prompt: "Before deleting an account, the flow must stop once for confirmation. The action cannot be undone, so the background must not be operable.",
    reason: "To stop someone before an irreversible action and make the background inoperable, use a modal.",
    distractorReasons: [
      "It appears small next to the element and does not cover the background, so it stops people weakly.",
      "It disappears in seconds, so it can vanish before confirmation is taken.",
      "It is read-only supporting text; it can take neither confirmation nor action.",
    ],
  },
  "case-popconfirm-inline": {
    prompt: "Each row in a list has a delete button, and Delete or Cancel should be chosen right there without stopping work on the row.",
    reason: "A small confirmation beside the element pressed that does not cover the screen is a popconfirm.",
    distractorReasons: [
      "It covers the background, so work on the row stops.",
      "It only shows a result or warning; it does not offer a two-way choice in place.",
      "It is a full-width strip for announcements and does not fit per-row confirmation.",
    ],
  },
  "case-toast-silent": {
    prompt: "Tell people that autosave succeeded for a few seconds without blocking them. No undo action is needed.",
    reason: "To inform for a few seconds without blocking, use a toast. It needs no button.",
    distractorReasons: [
      "It assumes a button such as Undo, but no undo is needed here.",
      "It covers the background and stops operation, which contradicts not blocking.",
      "It stays until dismissed, which does not fit a few seconds only.",
    ],
  },
  "case-snackbar-undo": {
    prompt: "After archiving an email, show a short message at the bottom of the screen with an Undo action.",
    reason: "A snackbar is what appears briefly and can carry an action button, so undo can live in it.",
    distractorReasons: [
      "It does not assume an action button, so it cannot carry undo.",
      "It shows a warning in place and has no form for an undo action.",
      "It is read-only supporting text, so no pressable action fits.",
    ],
  },
  "case-tooltip-hover": {
    prompt: "Show a short explanation only while the pointer is over an icon-only button. No pressable element is needed.",
    reason: "A read-only note that appears on hover is a tooltip.",
    distractorReasons: [
      "It opens on click and assumes interactive elements inside.",
      "It is a confirmation that covers the background, too heavy for a hover note.",
      "It points at a target only on the first visit and does not fit a repeated note.",
    ],
  },
  "case-popover-interactive": {
    prompt: "Pressing a share button should open a small panel right below it, containing a link and an input for copying.",
    reason: "Opening beside an element and holding interactive elements inside is a popover.",
    distractorReasons: [
      "It is read-only supporting text, so it cannot hold an input or link.",
      "A small panel does not need to cover the background, so this is too heavy.",
      "It opens a list of actions and is not a place to put an input.",
    ],
  },
  "case-drawer-nav": {
    prompt: "On a phone, the main menu is normally hidden and should slide in from the left on a button press. The screen should stay roomy.",
    reason: "A main menu that is normally hidden and comes from the screen edge is a drawer.",
    distractorReasons: [
      "It is always visible and takes space, which contradicts keeping the screen roomy.",
      "It comes from the bottom, not from the left as specified.",
      "It is a supporting panel that keeps the list visible, not a place for the main menu.",
    ],
  },
  "case-bottomsheet-mobile": {
    prompt: "On a phone, an action menu should rise vertically from the bottom while a little of the current content stays visible above.",
    reason: "Something that rises from the bottom and leaves part of the screen above is a bottom sheet.",
    distractorReasons: [
      "It comes sideways from the screen edge, not vertically from the bottom.",
      "It overlays the center and covers the background, so the top is not left visible.",
      "It is a supporting panel from the side, not a surface rising from the bottom.",
    ],
  },
  "case-tabs-same-screen": {
    prompt: "Within one screen, switch between Overview, Details, and History. Each has independent content.",
    reason: "Switching between independent content within one screen is tabs.",
    distractorReasons: [
      "It switches the app's main screens, not content inside one screen.",
      "It switches how the same content is shown, not between different content.",
      "It jumps to headings in the same page; it does not replace content.",
    ],
  },
  "case-segmented-view": {
    prompt: "Show the same list at Day, Week, and Month granularity. The content stays the same and only the view changes.",
    reason: "Switching how the same content is shown is a segmented control. With few options, keeping them visible is faster.",
    distractorReasons: [
      "It switches independent content, which is too heavy for changing a view.",
      "It is an input that chooses one value and does not fit switching a display.",
      "It opens a list on press, which adds a step to showing three options.",
    ],
  },
  "case-tabbar-app": {
    prompt: "In a phone app, switch among Home, Search, and Settings from the bottom of the screen, reachable from every screen.",
    reason: "Switching the app's main screens from the bottom of the screen is a tab bar.",
    distractorReasons: [
      "It switches content inside a screen, not the main screens.",
      "It sits in a row at the top of the screen, not at the bottom as specified.",
      "It shows the current position in a hierarchy; it is not a switching control.",
    ],
  },
  "case-breadcrumb-depth": {
    prompt: "In a deeply nested admin screen, show where the user is and allow a quick return to a higher level.",
    reason: "Showing the current position in a hierarchy and offering a way up is a breadcrumb.",
    distractorReasons: [
      "It moves between numbered pages and cannot show the hierarchy.",
      "It jumps to headings on the same page and cannot go up a level.",
      "It switches content and cannot show the current position.",
    ],
  },
  "case-pagination-known": {
    prompt: "A search has 1200 results. Show which page is being viewed and allow jumping to any page.",
    reason: "A known total plus jumping to any page is pagination.",
    distractorReasons: [
      "It appends from the end, so it cannot jump to an arbitrary page.",
      "It refreshes the latest by pulling and cannot move between pages.",
      "It only shows progress and cannot move.",
    ],
  },
  "case-loadmore-feed": {
    prompt: "In a timeline, show the first 20 items and load more only when pressed, keeping the reading position.",
    reason: "Appending more only on press while keeping the reading position is Load more.",
    distractorReasons: [
      "Switching pages loses the reading position.",
      "It refetches the latest and does not append more.",
      "Appending automatically keeps shifting the reading position.",
    ],
  },
  "case-skeleton-shape": {
    prompt: "While a list loads, place the shape of the coming rows first so the display does not jump.",
    reason: "Placing the shape of the coming content first is a skeleton. It reduces the shift after loading.",
    distractorReasons: [
      "It only spins and shows no shape, so it cannot prevent shifting.",
      "It is a bar for progress and cannot show the shape of content.",
      "It tells people there is nothing, and is not used while loading.",
    ],
  },
  "case-spinner-unknown": {
    prompt: "The processing time is unknown. Inside a button, show only that the user is waiting.",
    reason: "Unknown duration and only waiting to show in a tight space call for a spinner.",
    distractorReasons: [
      "It shows what fraction is done, but the total is unknown here.",
      "It places the shape of content first and is not meant to sit inside a button.",
      "It is a strip at the top of the screen and cannot go inside a button.",
    ],
  },
  "case-progressbar-known": {
    prompt: "While a file transfers, show what fraction of the whole is done with a horizontal bar. The total is known.",
    reason: "A known total plus what fraction is done in a bar is a progress bar.",
    distractorReasons: [
      "It can only show waiting and cannot convey a fraction.",
      "It is a thin strip at the top of the screen, not a progress display inside body content.",
      "It shows where one value sits toward a maximum and does not fit progress over time.",
    ],
  },
  "case-alert-result": {
    prompt: "A form submission failed. Show what happened above the inputs and leave it in place.",
    reason: "Showing the result of an action in place and leaving it there is an alert.",
    distractorReasons: [
      "It is a full-width strip for announcements and does not fit a submission result.",
      "It disappears in seconds, so the reason may not be read fully.",
      "It appears beside a specific input and is not the place for a whole submission failure.",
    ],
  },
  "case-inlinealert-field": {
    prompt: "Show a caution that concerns only one input right below that field. It does not need the whole screen.",
    reason: "A note right beside the relevant input is an inline alert.",
    distractorReasons: [
      "It is shown per screen or section, too wide for a field-level caution.",
      "It is a full-width strip and cannot sit beside a field.",
      "It reports a failed process and does not fit a caution before input.",
    ],
  },
  "case-banner-announce": {
    prompt: "Show a service-wide announcement at the top of the screen that stays until dismissed.",
    reason: "A full-width announcement that stays until dismissed is a banner.",
    distractorReasons: [
      "It shows the result of an action in place and is not a place for a service-wide announcement.",
      "It disappears in seconds and does not fit staying until dismissed.",
      "It is a note inside body text and does not become a strip at the top.",
    ],
  },
  "case-callout-note": {
    prompt: "In the middle of explanatory text, frame an assumption that affects billing so it stands out, without stopping the reading flow.",
    reason: "A framed note inside body text that does not stop the flow is a callout.",
    distractorReasons: [
      "It is a strip at the top of the screen and cannot sit inside body text.",
      "It shows the result of an action and does not fit a note in reading material.",
      "It appears beside an input and cannot sit inside explanatory text.",
    ],
  },
  "case-emptystate-first": {
    prompt: "A list has no records yet. Say that nothing exists and offer a path to add the first one.",
    reason: "Saying there is nothing and prompting the next action is an empty state.",
    distractorReasons: [
      "It places the shape of content while loading, but loading has finished.",
      "It shows waiting, which does not fit a state where nothing needs waiting for.",
      "It reports a failure, which does not fit a state where nothing has been done yet.",
    ],
  },
  "case-errormessage-recover": {
    prompt: "The network failed and the list could not load. Show the reason and a way to try again in place.",
    reason: "Telling the reason for a failure and what can be done next is an error message.",
    distractorReasons: [
      "It says there is no content and cannot tell the reason for a failure.",
      "It shows a warning but is not enough as a failure display with a retry path.",
      "It explains the format before input and does not handle a network failure.",
    ],
  },
  "case-helpertext-format": {
    prompt: "Before someone types in the password field, briefly state the rule: at least eight characters and a symbol.",
    reason: "Explaining the format before input is helper text.",
    distractorReasons: [
      "It reports a problem after input and cannot guide before typing.",
      "It is a one-line input and has no mechanism for stating a rule beforehand.",
      "It is a faint example inside the field, not enough to convey the rule.",
    ],
  },
  "case-inlinevalidation-early": {
    prompt: "Right after typing in the email field, tell people in place that the format is wrong without waiting for submit.",
    reason: "Reporting a problem in a field right after input is inline validation.",
    distractorReasons: [
      "It explains the format before input and does not judge after typing.",
      "It reports a failed process and does not handle input mistakes.",
      "It is shown per screen, too wide for immediate per-field judgement.",
    ],
  },
  "case-datagrid-ops": {
    prompt: "In an admin list, press column headers to sort and select rows for bulk actions.",
    reason: "A table with operations such as sorting and row selection is a data grid.",
    distractorReasons: [
      "It lays out values but has no sorting or selection.",
      "It shows one record per box and does not fit sorting by column.",
      "It arranges events in time order and cannot be operated like a table.",
    ],
  },
  "case-treeview-hierarchy": {
    prompt: "Follow a structure of folders inside folders, opening and closing them until the target file.",
    reason: "Following nested hierarchy by opening and closing nodes is a tree view.",
    distractorReasons: [
      "It can open and close headings but cannot express nested hierarchy.",
      "It arranges rows and columns and cannot express nesting.",
      "It shows the current position but cannot be followed into.",
    ],
  },
  "case-commandpalette-shortcut": {
    prompt: "From any screen, type a feature name and run that action right away without walking menus.",
    reason: "Typing a feature name to run the action itself is a command palette.",
    distractorReasons: [
      "It searches content by the typed word and cannot run actions.",
      "It opens a list on hover and cannot be reached by typing.",
      "It lays out icons and cannot be searched by feature name.",
    ],
  },
  "case-megamenu-categories": {
    prompt: "Product categories have three levels, and hovering should show them together in several columns.",
    reason: "Showing deeply nested items together in several columns is a mega menu.",
    distractorReasons: [
      "It opens a short list of actions and does not become a large multi-column list.",
      "It only lines up headings and does not expand into columns.",
      "It is always visible and takes space; it does not open on hover.",
    ],
  },
  "case-lightbox-image": {
    prompt: "Pressing an image in a gallery should dim the background and show it large. The original screen should not be usable until it closes.",
    reason: "Dimming the background and showing an image large is a lightbox.",
    distractorReasons: [
      "It is a dialog for confirmation or input, not for showing an image.",
      "It is a small panel beside an element, too narrow to show large.",
      "It switches between several images sideways and does not enlarge one.",
    ],
  },
  "case-coachmark-first": {
    prompt: "For first-time visitors, explain only how to use a newly added button by pointing at it.",
    reason: "Pointing at a target only on the first visit to explain an operation is a coach mark.",
    distractorReasons: [
      "It appears every time the pointer hovers and is not a first-visit guide.",
      "It covers the background, so other elements cannot be shown alongside.",
      "It is a full-width strip and cannot point at a specific element.",
    ],
  },
  "case-notification-history": {
    prompt: "Review received notifications later, and show in a list which ones are unread.",
    reason: "Collecting notifications for later review is a notification center.",
    distractorReasons: [
      "It disappears in seconds, so it cannot be reviewed later.",
      "It appears briefly with an action and keeps no history.",
      "It is a small mark showing a count and cannot show the notification itself.",
    ],
  },
  "case-countdown-deadline": {
    prompt: "Show the time left until a sale ends as decreasing numbers. The deadline is fixed.",
    reason: "Showing the remaining time until a deadline as it decreases is a countdown.",
    distractorReasons: [
      "It shows what fraction is done and cannot be read as remaining time.",
      "It shows where one value sits toward a maximum and does not fit time decreasing.",
      "It shows waiting and cannot convey a deadline.",
    ],
  },
  "case-stickyheader-columns": {
    prompt: "In a long list, keep the column headings on screen even when scrolled to the bottom so their meaning is not lost.",
    reason: "Keeping headings visible while scrolling is a sticky header.",
    distractorReasons: [
      "It is a top strip for the screen name and actions, not for column headings.",
      "It lays out values and has no mechanism to keep headings while scrolling.",
      "It is a dividing line and has no effect on headings.",
    ],
  },
  "case-kbd-shortcut": {
    prompt: "Explain the search shortcut in the shape of the keys to press.",
    reason: "Showing the keys to press in the shape of physical keys is a key display.",
    distractorReasons: [
      "It formats code and does not fit explaining keys.",
      "It is a note on hover and is not a permanent guide.",
      "It is a tag showing a chosen condition, not a key display.",
    ],
  },
  "case-tagsinput-enter": {
    prompt: "Add each article keyword as a tag when it is typed and confirmed. No candidate list is used.",
    reason: "Adding a tag each time one is typed and confirmed is a tags input.",
    distractorReasons: [
      "It displays conditions already chosen and is not a field for typing new ones.",
      "It chooses from an existing list and does not allow free typing.",
      "It is a field for long text and has no mechanism to add tags.",
    ],
  },
  "case-otp-code": {
    prompt: "The 6-digit number from two-factor authentication should be entered into boxes split one digit each.",
    reason: "Entering digits into boxes split per digit is a one-time code input.",
    distractorReasons: [
      "It is a one-line input with no split between digits.",
      "It masks the characters and does not become split boxes.",
      "It changes values with plus and minus buttons and is not for typing six digits.",
    ],
  },
  "case-rangepicker-period": {
    prompt: "For a sales filter, choose a start date and an end date to define a period. One date alone does not confirm it.",
    reason: "Choosing a start and an end to define a range is a range picker.",
    distractorReasons: [
      "It can choose only one date, so it cannot form a range.",
      "It chooses an hour and minute and cannot define a date range.",
      "It is an area that lines up conditions, not a control for choosing a period.",
    ],
  },
  "case-fileupload-pdf": {
    prompt: "Choose an invoice PDF from the device and send it. Show the chosen file name and progress.",
    reason: "Choosing a device file, sending it, and showing progress is a file upload.",
    distractorReasons: [
      "It centers on dropping files, so a press-to-choose path is needed separately.",
      "It is a field for text and cannot send files.",
      "It shows images large and cannot send anything.",
    ],
  },
  "case-fieldset-group": {
    prompt: "Wrap the address inputs as one group with a heading so it is clear they belong together.",
    reason: "Wrapping related inputs with a heading is a fieldset.",
    distractorReasons: [
      "A dividing line alone does not convey that the items belong together.",
      "It shows content in a box and is not for marking a group of inputs.",
      "It is a note below a field and does not create a group.",
    ],
  },
  "case-skiplink-keyboard": {
    prompt: "Let keyboard-only users skip the repeated menu and move to the main content.",
    reason: "Appearing first for keyboard use and skipping repeated navigation is a skip link.",
    distractorReasons: [
      "It jumps to headings in the same page; it does not appear first and skip the reading.",
      "It is a button that returns upward and does not jump forward.",
      "It shows the current position in a hierarchy and cannot skip the reading.",
    ],
  },
  "case-backtotop-long": {
    prompt: "From deep in a very long article, return to the top in one jump. Show the control only when scrolled far.",
    reason: "Returning to the top from the middle of a long page is a back-to-top button.",
    distractorReasons: [
      "It jumps to a specific heading and is not for returning to the top.",
      "It appears first for keyboard use and is not a control pressed mid-page.",
      "It moves between pages and cannot return to the top of the same page.",
    ],
  },
  "case-progressnav-reading": {
    prompt: "In a long article, show how far it has been read with a thin bar at the top.",
    reason: "Showing reading position in a thin bar at the top is a reading progress bar.",
    distractorReasons: [
      "It shows the progress of processing and cannot express reading position.",
      "It counts down remaining time and cannot show reading position.",
      "It shows loading and cannot show reading progress.",
    ],
  },
  "case-pulltorefresh-mobile": {
    prompt: "In a phone list, pulling down should reload the latest.",
    reason: "Pulling a list down to reload the latest is pull to refresh.",
    distractorReasons: [
      "It appends more from the end and does not reload the latest.",
      "It is a button that returns to the top and does not refresh.",
      "It moves between pages and is not a pulling gesture.",
    ],
  },
  "case-divider-sections": {
    prompt: "The boundary between groups of settings is not clear from spacing alone, so show it with a thin line.",
    reason: "Showing the boundary between groups with a thin line is a divider.",
    distractorReasons: [
      "It encloses inputs, which is too heavy for a simple separation.",
      "It shows content in a box and does not become a line-only separation.",
      "It keeps headings while scrolling and cannot show a boundary.",
    ],
  },
  "case-hero-first-view": {
    prompt: "The moment the top page opens, show what the service is and its main action large.",
    reason: "Telling what the page is at its start, large, is a hero.",
    distractorReasons: [
      "It announces with a strip and is not the place for the page's subject.",
      "It shows one record in a box and does not become a large opening area.",
      "It is a top strip of actions and does not show the subject large.",
    ],
  },
  "case-footer-links": {
    prompt: "At the end of a page, group links to the terms of service and the privacy policy.",
    reason: "Grouping lower-priority supporting links at the end is a footer.",
    distractorReasons: [
      "It is a permanent side area and does not become an end-of-page group.",
      "It is an action panel from the bottom, not a permanent place for links.",
      "It is a top strip and cannot sit at the end.",
    ],
  },
  "case-toolbar-quick": {
    prompt: "In an editor, make frequent actions such as bold and save runnable in one press without opening a menu.",
    reason: "Lining up frequent actions as icons that run in one press is a toolbar.",
    distractorReasons: [
      "It opens a list when a heading is pressed, so it cannot run in one press.",
      "It requires typing a feature name and is not a permanent row of actions.",
      "It opens a large list on hover and does not fit immediate running.",
    ],
  },
  "case-menubar-app": {
    prompt: "At the top of a desktop app, line up File, Edit, and View, each opening its own list when pressed.",
    reason: "Lining up headings that open lists when pressed is a menu bar.",
    distractorReasons: [
      "It runs icons immediately and does not open lists from headings.",
      "It switches main screens and does not open lists of features.",
      "It is a permanent side area and does not become a top row of menus.",
    ],
  },
  "case-sheet-detail": {
    prompt: "Without hiding the list, show the details of the selected row in a narrow panel from the side.",
    reason: "Showing details narrowly from the side while keeping the list is a sheet.",
    distractorReasons: [
      "It shows the main menu and does not fit checking details.",
      "It covers the background, so the list becomes invisible.",
      "It comes from the bottom, not from the side as specified.",
    ],
  },
  "case-avatar-identity": {
    prompt: "In a comment area, add the poster's face photo small and round.",
    reason: "Adding a small image that represents a person is an avatar.",
    distractorReasons: [
      "It is a mark for counts or state, not an image of a person.",
      "It is a tag for a chosen condition, not a person display.",
      "It shows one record in a box and does not become a small face photo.",
    ],
  },
  "case-badge-count": {
    prompt: "In the corner of a mail icon, show the unread count as a small number. It should not be pressable.",
    reason: "A small mark showing a count that is not pressed is a badge.",
    distractorReasons: [
      "It is a tag that can be pressed to remove, so it cannot be a non-pressable mark.",
      "It is an image of a person, not a count display.",
      "It is a place that collects notifications, not a corner mark on an icon.",
    ],
  },
  "case-chip-removable": {
    prompt: "Line up the conditions chosen in a filter as tags that can be pressed to remove.",
    reason: "Showing a chosen condition as a tag removable by press is a chip.",
    distractorReasons: [
      "It is a non-pressable mark, so it cannot offer removal.",
      "It is a field for typing and adding new values, not a display of chosen conditions.",
      "It is a button that switches state on press, not a list of conditions.",
    ],
  },
  "case-togglebutton-state": {
    prompt: "Place bold on and off as a button that switches state on each press, with the pressed state visible.",
    reason: "Switching state on each press with the pressed state visible is a toggle button.",
    distractorReasons: [
      "It moves a knob and does not look like a button.",
      "It assumes several selectable items and does not fit a single on-off.",
      "It is a tag for a condition, whose main purpose is not switching state.",
    ],
  },
};
