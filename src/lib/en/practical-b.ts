import type { PracticalEn } from "../locale-types";

/** 実践ケースの英語版（58〜113件目）。キーは PracticalCase.id。 */
export const PRACTICAL_EN_B: Record<string, PracticalEn> = {
  "case-toggleswitch-setting": {
    prompt: "In a settings screen, place autosave on and off in a form where the switch is obvious at a glance.",
    reason: "Placing a setting's on and off so the change is obvious is a toggle switch.",
    distractorReasons: [
      "It is a button that shows pressed state, so on and off are hard to read.",
      "It assumes several selectable items and does not fit a single setting.",
      "It chooses one of several and is not an on-off switch.",
    ],
  },
  "case-slider-range": {
    prompt: "Set the volume intuitively by moving a knob. The value ranges from 0 to 100.",
    reason: "Moving a knob to set a value is a slider.",
    distractorReasons: [
      "It only shows progress and cannot be operated.",
      "It is a field for typing a number, not a knob to drag.",
      "It only shows a value and cannot be operated.",
    ],
  },
  "case-numberinput-step": {
    prompt: "Change the quantity one at a time with plus and minus buttons, while also allowing direct typing.",
    reason: "Combining step buttons with direct entry is a number input.",
    distractorReasons: [
      "It moves a knob and does not fit changing the value by exactly one.",
      "It accepts letters too, so it cannot be limited to numbers.",
      "It shows the position in a procedure, not a quantity field.",
    ],
  },
  "case-stepper-flow": {
    prompt: "An application has four steps. Show which step is current and allow moving forward and back.",
    reason: "Showing the current step and allowing movement between steps is a stepper.",
    distractorReasons: [
      "It moves between pages and cannot show the procedure's steps.",
      "It only shows progress and cannot move between steps.",
      "It switches content and cannot show the current step.",
    ],
  },
  "case-timeline-history": {
    prompt: "Arrange an order's history vertically in time order, showing what happened when.",
    reason: "Arranging events in time order is a timeline.",
    distractorReasons: [
      "It arranges rows and columns and does not express a time flow.",
      "It shows the current step and does not fit listing past events.",
      "It shows one record in a box and does not form a time-ordered sequence.",
    ],
  },
  "case-carousel-slides": {
    prompt: "On the top page, switch between several announcement images sideways and show which one is displayed.",
    reason: "Switching several images sideways is a carousel.",
    distractorReasons: [
      "It switches content and is not a sideways image display.",
      "It shows one image large and does not switch between several.",
      "It arranges items in time order, not sideways switching.",
    ],
  },
  "case-dotindicator-position": {
    prompt: "Of five images in a row, show which one is being viewed with dots. Movement is by arrows.",
    reason: "Showing the current position with a row of dots is a dot indicator.",
    distractorReasons: [
      "It moves by choosing page numbers, not by showing position with dots.",
      "It is a bar for progress and cannot show which image.",
      "It shows steps in a procedure and does not fit image positions.",
    ],
  },
  "case-filterbar-conditions": {
    prompt: "Above a list, specify status and period conditions to reduce the rows shown, and show the active conditions.",
    reason: "Specifying conditions above a list to narrow it is a filter bar.",
    distractorReasons: [
      "It searches by typed words and does not combine several conditions.",
      "It lines up actions and is not for specifying filter conditions.",
      "It runs a feature by typing and does not narrow a list.",
    ],
  },
  "case-searchfield-query": {
    prompt: "Search articles by a word in the title, with results narrowing as the user types.",
    reason: "Searching content by typed words is a search field.",
    distractorReasons: [
      "It is a field for choosing one value and is not for searching content.",
      "It runs features and is not article search.",
      "It is an area for combining conditions, not primarily word search.",
    ],
  },
  "case-inlineedit-rename": {
    prompt: "Fix a task name in a list on the spot without moving to another screen. Start editing with a double-click.",
    reason: "Editing displayed text on the spot is inline edit.",
    distractorReasons: [
      "It is a field that is always editable and does not switch between display and edit.",
      "It overlays another screen, which contradicts fixing it on the spot.",
      "It is for writing formatted long text and is heavy for renaming.",
    ],
  },
  "case-richtext-format": {
    prompt: "Write an article body with bold and headings, checking the formatting as it will appear.",
    reason: "Writing with bold and headings as they appear is a rich text editor.",
    distractorReasons: [
      "It is a text-only field and cannot add formatting.",
      "It formats code and does not fit writing body text.",
      "It is a one-line input and cannot handle headings or bold.",
    ],
  },
  "case-codeblock-copy": {
    prompt: "Show a configuration file example preserving indentation, with a way to copy it.",
    reason: "Showing code with indentation preserved and a copy control is a code block.",
    distractorReasons: [
      "It is for formatted writing and does not preserve indentation for display.",
      "It is an input field, not a display for reading.",
      "It shows the shape of keys, not code.",
    ],
  },
  "case-colorpicker-value": {
    prompt: "Choose the theme color from swatches and confirm the value of the chosen color.",
    reason: "Choosing a color from swatches and deciding its value is a color picker.",
    distractorReasons: [
      "It sets numbers with a knob and is not a way to choose a color.",
      "It is a text field and cannot show color swatches.",
      "It chooses from a list and does not show the color itself.",
    ],
  },
  "case-dropzone-drag": {
    prompt: "Accept images dropped by dragging into a fixed area of the screen.",
    reason: "Dropping into a fixed area is a dropzone.",
    distractorReasons: [
      "It centers on pressing to choose and has no drop area.",
      "It is a text field and cannot accept files.",
      "It shows content in a box and is not a receiving area.",
    ],
  },
  "case-rating-stars": {
    prompt: "Let people choose product satisfaction on a five-point star scale.",
    reason: "Choosing five levels with stars is a rating.",
    distractorReasons: [
      "It moves a continuous value and does not fit choosing levels.",
      "It shows progress and cannot take a rating as input.",
      "It is a mark for counts or state and cannot take a rating.",
    ],
  },
  "case-passwordfield-mask": {
    prompt: "Enter a login password masked, with a control to check what was typed.",
    reason: "Entering masked text with a way to switch the display is a password field.",
    distractorReasons: [
      "Input stays visible, so it cannot be masked.",
      "It splits per digit and does not fit a string of arbitrary length.",
      "It searches by typed words and is not used for secret input.",
    ],
  },
  "case-timeselect-hour": {
    prompt: "For a booking start, choose the hour and minute in 15-minute steps. The date is chosen in another field.",
    reason: "Choosing an hour and minute is a time select.",
    distractorReasons: [
      "It chooses a date and cannot decide a time.",
      "It chooses a period and does not fit a single time.",
      "It moves a continuous value and does not fit 15-minute steps.",
    ],
  },
  "case-checkboxgroup-multi": {
    prompt: "For notification types, let people choose any that apply. The four options should stay visible.",
    reason: "Letting people choose several answers to one question with options always visible is a checkbox group.",
    distractorReasons: [
      "It allows only one, so it cannot meet the several condition.",
      "It opens a list on press, which contradicts keeping options visible.",
      "It chooses from a list and does not keep four options laid out.",
    ],
  },
  "case-radio-exclusive": {
    prompt: "Choose exactly one of three shipping methods. Choosing again clears the previous choice.",
    reason: "Choosing one of three, where a new choice clears the old, is a radio button.",
    distractorReasons: [
      "It allows several, so it cannot meet the one-only condition.",
      "It is a group that allows several and does not fit exclusive choice.",
      "It is an on-off switch, not a choice of one among three.",
    ],
  },
  "case-textarea-long": {
    prompt: "Let people write an inquiry body across several lines. No formatting is needed.",
    reason: "Writing a long multi-line text without formatting is a textarea.",
    distractorReasons: [
      "It is a one-line input, too narrow for a long text.",
      "It assumes formatting, which is not needed here.",
      "It shows code and does not fit free-form writing.",
    ],
  },
  "case-accordion-long-settings": {
    prompt: "Settings run long vertically. Line up only the headings and open the content of a pressed item alone.",
    reason: "Lining up headings and opening only the pressed item is an accordion.",
    distractorReasons: [
      "It switches content and does not line up several headings at once.",
      "It encloses inputs and cannot open and close.",
      "It covers the background, so other items cannot be shown at the same time.",
    ],
  },
  "case-pagination-vs-loadmore": {
    prompt: "In an internal document list, open a target page number directly and also show the total count.",
    reason: "Specifying a page number to open directly while showing the total is pagination.",
    distractorReasons: [
      "It appends from the end, so it cannot open by number.",
      "It switches images sideways and is not page movement in a list.",
      "It switches content and cannot move between pages.",
    ],
  },
  "case-bottomsheet-vs-drawer": {
    prompt: "On a phone, keep a little of the map visible above while store details rise from the bottom.",
    reason: "Rising from the bottom while leaving the top visible is a bottom sheet.",
    distractorReasons: [
      "It comes sideways from the screen edge, not rising from the bottom.",
      "It is a supporting panel from the side, not from the bottom as specified.",
      "It is a small panel beside an element and does not come from the bottom of the screen.",
    ],
  },
  "case-megamenu-vs-dropdown": {
    prompt: "Hovering one header item should show nearly 20 categories together in several columns.",
    reason: "Showing nearly 20 categories together in several columns is a mega menu.",
    distractorReasons: [
      "It opens a short list of actions and does not show 20 items in columns.",
      "It lines up icons and is not a category list display.",
      "It switches main screens and is not a category list.",
    ],
  },
  "case-notification-vs-toast": {
    prompt: "Check notifications received while the app was closed later from a list.",
    reason: "Keeping notifications so they can be checked later from a list is a notification center.",
    distractorReasons: [
      "It disappears in seconds, so it cannot be checked later.",
      "It announces with a strip and keeps no notification history.",
      "It shows a warning in place and cannot be checked as history.",
    ],
  },
  "case-skeleton-vs-spinner": {
    prompt: "While a card list loads, place the card shapes first to reduce jumping after loading.",
    reason: "Placing the shape of coming content first is a skeleton.",
    distractorReasons: [
      "It only spins and shows no shape, so it cannot reduce jumping.",
      "It tells there is no content and is not used while loading.",
      "It is a progress bar and cannot show the shape of content.",
    ],
  },
  "case-loadingbar-vs-spinner": {
    prompt: "While switching screens, show loading only with a thin strip at the top, without covering the screen.",
    reason: "Showing loading with a thin top strip without covering the screen is a loading bar.",
    distractorReasons: [
      "It spins in place and does not become a top strip.",
      "It shows progress in body content and does not fit a screen transition cue.",
      "It places content shapes first and is not used for whole-screen transitions.",
    ],
  },
  "case-inlinealert-vs-alert": {
    prompt: "Show a caution about the phone number field only, small and right below it.",
    reason: "Showing a caution right beside a specific field is an inline alert.",
    distractorReasons: [
      "It is shown per screen or section, too wide for a field.",
      "It is a top strip and cannot sit beside a field.",
      "It is a note in body text and does not fit an input caution.",
    ],
  },
  "case-callout-vs-banner": {
    prompt: "In the middle of a procedure document, frame the assumption that this operation cannot be undone so it stands out within the reading flow.",
    reason: "Placing a framed note within the body flow is a callout.",
    distractorReasons: [
      "It is a top strip and cannot sit inside body text.",
      "It shows the result of an action and does not fit a procedure note.",
      "It appears beside an input and cannot sit in body text.",
    ],
  },
  "case-emptystate-vs-errormessage": {
    prompt: "A new user has created no projects yet. Show a display on the project list that prompts creating the first one.",
    reason: "Prompting the next action when nothing exists yet is an empty state.",
    distractorReasons: [
      "It reports a failure, which does not fit a state where nothing has been done.",
      "It places content shapes while loading, but loading has finished.",
      "It shows waiting, which is not needed here.",
    ],
  },
  "case-errormessage-vs-emptystate": {
    prompt: "Loading the list timed out. Show the reason and a path to load it again.",
    reason: "Telling the reason for a failure and what can be done next is an error message.",
    distractorReasons: [
      "It says there is no content and cannot tell the reason for a failure.",
      "It shows input cautions and does not handle a network failure.",
      "It explains the format before input and is not a failure display.",
    ],
  },
  "case-helpertext-vs-inlinevalidation": {
    prompt: "Before input, state the rule for the phone number field: 11 digits without hyphens.",
    reason: "Explaining the format before input is helper text.",
    distractorReasons: [
      "It reports a problem after input and cannot guide beforehand.",
      "It is a one-line input and has no mechanism to state a rule before typing.",
      "It is a faint example in the field, not enough to convey the rule.",
    ],
  },
  "case-inlinevalidation-vs-helpertext": {
    prompt: "In the credit card number field, when someone tries to move on with too few digits, tell them right there.",
    reason: "Reporting a field problem right after input is inline validation.",
    distractorReasons: [
      "It explains the format before input and does not judge after typing.",
      "It reports a failed process and does not handle input mistakes.",
      "It is shown per screen, too wide for immediate per-field judgement.",
    ],
  },
  "case-datagrid-vs-table": {
    prompt: "In a stock list, press a column to sort and select several rows for bulk update.",
    reason: "Operations such as sorting and selecting several rows call for a data grid.",
    distractorReasons: [
      "It lays out values but has no sorting or selection.",
      "It arranges items in time order and cannot be operated like a table.",
      "It shows one record per box and does not fit bulk operations.",
    ],
  },
  "case-treeview-vs-accordion": {
    prompt: "Follow a nesting like an org chart, with departments, sections under them, and owners under those, opening and closing as you go.",
    reason: "Following nested hierarchy by opening and closing nodes is a tree view.",
    distractorReasons: [
      "It can open and close headings but cannot express nested hierarchy.",
      "It shows the current position but cannot be followed into.",
      "It arranges rows and columns and cannot express nesting.",
    ],
  },
  "case-commandpalette-vs-searchfield": {
    prompt: "While working, open it with a shortcut, type Export, and run that feature right away.",
    reason: "Typing a feature name to run an action is a command palette.",
    distractorReasons: [
      "It searches content by the typed word and cannot run actions.",
      "It specifies conditions to narrow a list, not run features.",
      "It opens a list on hover and cannot be reached by typing.",
    ],
  },
  "case-lightbox-vs-modal": {
    prompt: "Pressing a product image should dim the background and show it large across the screen.",
    reason: "Dimming the background to show an image large is a lightbox.",
    distractorReasons: [
      "It is a dialog for confirmation or input, not for showing images.",
      "It switches between several images and does not enlarge one.",
      "It is a small panel beside an element and does not fill the screen.",
    ],
  },
  "case-coachmark-vs-tooltip": {
    prompt: "On the first login, point at the new feature button and explain once that people can start from there.",
    reason: "Pointing at a target only on the first visit is a coach mark.",
    distractorReasons: [
      "It appears every time the pointer hovers and is not a first-visit guide.",
      "It covers the background, so other elements cannot be shown alongside.",
      "It is a note in body text and cannot point at a specific element.",
    ],
  },
  "case-countdown-vs-progressbar": {
    prompt: "Show the time left until a bid closes as decreasing numbers. The deadline is fixed.",
    reason: "Showing remaining time to a deadline as it decreases is a countdown.",
    distractorReasons: [
      "It shows what fraction is done and cannot be read as remaining time.",
      "It shows where one value sits toward a maximum and does not fit time decreasing.",
      "It shows loading and cannot convey a deadline.",
    ],
  },
  "case-stickyheader-vs-appbar": {
    prompt: "In a long invoice list, keep the column headings visible even when scrolled to the bottom.",
    reason: "Keeping column headings visible while scrolling is a sticky header.",
    distractorReasons: [
      "It is a strip for the screen name and actions, not for column headings.",
      "It lays out values and has no mechanism to keep headings.",
      "It is a dividing line and has no effect on headings.",
    ],
  },
  "case-kbd-vs-codeblock": {
    prompt: "Add the save shortcut beside the screen in the shape of the keys to press.",
    reason: "Showing the keys to press in the shape of physical keys is a key display.",
    distractorReasons: [
      "It formats code and does not fit explaining keys.",
      "It is a note on hover and is not a permanent guide.",
      "It is a tag showing a chosen condition, not a key display.",
    ],
  },
  "case-tagsinput-vs-multiselect": {
    prompt: "Add free keywords as tags each time one is typed and confirmed. There is no candidate list.",
    reason: "Adding a tag each time one is typed and confirmed is a tags input.",
    distractorReasons: [
      "It chooses from an existing list and does not allow free typing.",
      "It displays conditions already chosen and is not a field for typing.",
      "It is a field for long text and has no mechanism to add tags.",
    ],
  },
  "case-otpinput-vs-textfield": {
    prompt: "The 6-digit code sent by SMS should be entered into boxes split one digit each.",
    reason: "Entering digits into boxes split per digit is a one-time code input.",
    distractorReasons: [
      "It is a one-line input with no split between digits.",
      "It masks characters and does not become split boxes.",
      "It changes values with plus and minus buttons and is not for typing six digits.",
    ],
  },
  "case-rangepicker-vs-datepicker": {
    prompt: "Specify a report's target with a start date and an end date. One date alone does not confirm it.",
    reason: "Choosing a start and an end to define a range is a range picker.",
    distractorReasons: [
      "It can choose only one date, so it cannot form a range.",
      "It chooses an hour and minute and cannot define a date range.",
      "It is an area that lines up conditions, not a control for choosing a period.",
    ],
  },
  "case-fileupload-vs-dropzone": {
    prompt: "On a phone, press to choose a device file and send it. Dragging is not available.",
    reason: "A press-to-choose path is a file upload.",
    distractorReasons: [
      "It centers on dragging and is hard to use on a phone.",
      "It is a text field and cannot send files.",
      "It shows images large and cannot send anything.",
    ],
  },
  "case-fieldset-vs-divider": {
    prompt: "Wrap the payment information inputs as one group with a heading.",
    reason: "Wrapping related inputs with a heading is a fieldset.",
    distractorReasons: [
      "A dividing line alone does not convey that the items belong together.",
      "It shows content in a box and is not for marking a group of inputs.",
      "It is a note below a field and does not create a group.",
    ],
  },
  "case-skiplink-vs-anchorlinks": {
    prompt: "With a screen reader, move to the main content without hearing the 30 menu items every time.",
    reason: "Appearing first for keyboard use and skipping repeated navigation is a skip link.",
    distractorReasons: [
      "It jumps to headings in the same page; it does not appear first and skip the reading.",
      "It is a button that returns upward and does not jump forward.",
      "It shows the current position in a hierarchy and cannot skip the reading.",
    ],
  },
  "case-backtotop-vs-anchorlinks": {
    prompt: "From the end of a long article, return to the top in one jump. Show the control only when scrolled far.",
    reason: "Returning to the top from the middle of a long page is a back-to-top button.",
    distractorReasons: [
      "It jumps to a specific heading and is not for returning to the top.",
      "It appears first for keyboard use and is not a control pressed at the end.",
      "It moves between pages and cannot return to the top of the same page.",
    ],
  },
  "case-progressnav-vs-progressbar": {
    prompt: "In a long read, show how far it has been read with a thin bar at the top.",
    reason: "Showing reading position in a thin bar at the top is a reading progress bar.",
    distractorReasons: [
      "It shows the progress of processing and cannot express reading position.",
      "It counts down remaining time and cannot show reading position.",
      "It shows loading and cannot show reading progress.",
    ],
  },
  "case-pulltorefresh-vs-loadmore": {
    prompt: "In a phone inbox, pulling down should reload the latest mail.",
    reason: "Pulling a list down to reload the latest is pull to refresh.",
    distractorReasons: [
      "It appends more from the end and does not reload the latest.",
      "It is a button that returns to the top and does not refresh.",
      "It moves between pages and is not a pulling gesture.",
    ],
  },
  "case-hero-vs-banner": {
    prompt: "The moment a service introduction page opens, show what the service is and its start button large.",
    reason: "Telling what the page is at its start, large, is a hero.",
    distractorReasons: [
      "It announces with a strip and is not the place for the page's subject.",
      "It shows one record in a box and does not become a large opening area.",
      "It is a top strip of actions and does not show the subject large.",
    ],
  },
  "case-footer-vs-sidebar": {
    prompt: "At the end of a page, group links to company information and the terms of service.",
    reason: "Grouping lower-priority supporting links at the end is a footer.",
    distractorReasons: [
      "It is a permanent side area and does not become an end-of-page group.",
      "It is an action panel from the bottom, not a permanent place for links.",
      "It is a top strip and cannot sit at the end.",
    ],
  },
  "case-toolbar-vs-menubar": {
    prompt: "In image editing, make crop and rotate runnable in one press without opening a menu.",
    reason: "Lining up frequent actions as icons that run in one press is a toolbar.",
    distractorReasons: [
      "It opens a list when a heading is pressed, so it cannot run in one press.",
      "It requires typing a feature name and is not a permanent row of actions.",
      "It opens a large list on hover and does not fit immediate running.",
    ],
  },
  "case-menubar-vs-toolbar": {
    prompt: "At the top of a desktop app, line up File and Edit, each opening its own list when pressed.",
    reason: "Lining up headings that open lists when pressed is a menu bar.",
    distractorReasons: [
      "It runs icons immediately and does not open lists from headings.",
      "It switches main screens and does not open lists of features.",
      "It is a permanent side area and does not become a top row of menus.",
    ],
  },
  "case-badge-vs-chip": {
    prompt: "In the corner of an inbox icon, show the unread count as a small number. It should not be pressable.",
    reason: "A small mark showing a count that is not pressed is a badge.",
    distractorReasons: [
      "It is a tag that can be pressed to remove, so it cannot be a non-pressable mark.",
      "It is an image of a person, not a count display.",
      "It is a place that collects notifications, not a corner mark on an icon.",
    ],
  },
  "case-chip-vs-badge": {
    prompt: "Line up the conditions chosen in a search filter as tags that can be pressed to remove.",
    reason: "Showing a chosen condition as a tag removable by press is a chip.",
    distractorReasons: [
      "It is a non-pressable mark, so it cannot offer removal.",
      "It is a field for typing and adding new values, not a display of chosen conditions.",
      "It is a button that switches state on press, not a list of conditions.",
    ],
  },
};
