import type { TermEn } from "../locale-types";

/** 用語の英語版（rating〜inlinealert）。キーは Question.id。 */
export const TERMS_EN_B: Record<string, TermEn> = {
  rating: {
    description: "An input that shows a row of stars and lets people choose a rating, often on a five-point scale.",
    exampleInstruction: "Let people rate product satisfaction on a five-point rating.",
    reversePrompt: "Let people choose a satisfaction rating from five stars.",
    aliases: ["star rating", "five-star rating", "stars"],
  },
  dropzone: {
    description: "An area where files are dropped or tapped to choose them.",
    exampleInstruction: "Make adding documents a dropzone that also accepts drag and drop.",
    reversePrompt: "I want an area where files can be dragged and placed.",
    aliases: ["drop area", "file drop area"],
  },
  table: {
    description: "A table that arranges data in rows and columns with a header for each field, suited to comparison and lists.",
    exampleInstruction: "Show the invoice list in a table and right-align the amount column.",
    reversePrompt: "I want a table with a column per field so several records can be compared.",
    aliases: ["data table", "spreadsheet"],
  },
  card: {
    description: "A bordered element that groups an image, heading, and description together, used in lists.",
    exampleInstruction: "Lay out the article list as cards, pairing a thumbnail with a heading.",
    reversePrompt: "I want to group an image and heading together and arrange them in a list.",
    aliases: ["card UI", "tile"],
  },
  navbar: {
    description: "A horizontal bar fixed at the top of the screen that holds the logo and main links.",
    exampleInstruction: "Put the logo and main menu in the navigation bar at the top.",
    reversePrompt: "I want the logo and main links fixed in a row at the top.",
    aliases: ["header", "global nav"],
  },
  sidebar: {
    description: "A vertical bar fixed to the side of the screen that holds a hierarchical menu or supporting information.",
    exampleInstruction: "In the admin screen, put the hierarchical menu in the left sidebar.",
    reversePrompt: "I want a hierarchical menu fixed vertically at the side of the screen.",
    aliases: ["side nav", "side menu"],
  },
  banner: {
    description: "A full-width announcement at the top of the screen that often stays until dismissed, used for promotion.",
    exampleInstruction: "Announce the free trial in a banner at the top of the screen.",
    reversePrompt: "I want a full-width announcement that stays until dismissed.",
    aliases: ["announcement bar", "notice bar"],
  },
  alert: {
    description: "A message shown in place to report a result or warning, using color and icons for severity.",
    exampleInstruction: "If sending fails, show an alert above the form with the reason.",
    reversePrompt: "I want to show why sending failed right above the form.",
    aliases: ["warning", "notice message"],
  },
  emptystate: {
    description: "A view shown when there are no records that explains the situation and offers the next action.",
    exampleInstruction: "When there are no saved articles, show an empty state with a Write article button.",
    reversePrompt: "When there is no data, I want to guide the user to the next action.",
    aliases: ["empty state", "zero results"],
  },
  spinner: {
    description: "A rotating mark that shows only that work is in progress; it does not show a percentage.",
    exampleInstruction: "When the button is pressed, show a spinner until processing finishes.",
    reversePrompt: "I want to show only that work is in progress with a rotating mark.",
    aliases: ["loading", "loading indicator"],
  },
  togglebutton: {
    description: "A button that switches on and off each time it is pressed and keeps a pressed appearance.",
    exampleInstruction: "Make the bold format a toggle button that applies only while pressed.",
    reversePrompt: "I want a button that switches on and off with each press and keeps its state.",
    aliases: ["pressed button", "button toggle"],
  },
  progressring: {
    description: "A ring whose arc length shows progress; it fits in tight spaces and inside buttons.",
    exampleInstruction: "While uploading, show a progress ring inside the button.",
    reversePrompt: "I want to show progress in a tight space as the length of an arc.",
    aliases: ["circular progress", "progress circle"],
  },
  contextmenu: {
    description: "A menu that opens at the right-click or long-press position, listing actions for that target.",
    exampleInstruction: "When a file is right-clicked, show its actions in a context menu.",
    reversePrompt: "I want to list actions for a target at the position where it is right-clicked.",
    aliases: ["right-click menu", "contextual menu"],
  },
  splitbutton: {
    description: "A button that combines a primary action with a menu of related options, opened by the arrow at its right edge.",
    exampleInstruction: "Make Save a split button so the arrow also offers Save as.",
    reversePrompt: "I want to combine a primary action and its related options in one button.",
    aliases: ["dual button", "menu button"],
  },
  fab: {
    description: "A round button that floats in a corner of the screen, used for the screen's central action.",
    exampleInstruction: "Put a floating button for creating a memo at the bottom right of the list.",
    reversePrompt: "I want a round create button floating at the bottom right of the list screen.",
    aliases: ["FAB", "floating button"],
  },
  richtext: {
    description: "An input area where formatting such as bold and headings is applied as it will appear.",
    exampleInstruction: "Make the article body a rich text editor with bold and headings.",
    reversePrompt: "I want to apply bold and headings to body text as they will appear.",
    aliases: ["WYSIWYG editor", "formatted editor"],
  },
  colorpicker: {
    description: "An input that chooses a color from swatches or a color map, used for themes and similar settings.",
    exampleInstruction: "Let people choose the theme color with a color picker.",
    reversePrompt: "I want to choose the theme color from color samples.",
    aliases: ["color selector", "color chooser"],
  },
  timeline: {
    description: "A view that arranges events vertically in chronological order, connected by dots and lines.",
    exampleInstruction: "Show the order's progress in a timeline in chronological order.",
    reversePrompt: "I want to arrange events chronologically, connected by dots and lines.",
    aliases: ["history view", "chronological list"],
  },
  tabbar: {
    description: "A row of icons fixed at the bottom of the screen that switches the app's main screens.",
    exampleInstruction: "On phones, switch Home, Search, and Settings with the tab bar at the bottom.",
    reversePrompt: "On phones, I want to switch the app's main screens from the bottom of the screen.",
    aliases: ["bottom nav", "bottom tabs"],
  },
  inlineedit: {
    description: "An operation that makes displayed text editable in place, updating it without moving to another screen.",
    exampleInstruction: "Make task names inline editable so a double-click lets people fix them.",
    reversePrompt: "I want to fix text in a list in place without moving to another screen.",
    aliases: ["in-place edit", "double-click edit"],
  },
  treeview: {
    description: "A list for following a parent-child hierarchy by expanding and collapsing nodes, showing nested relations like folders or an org chart.",
    exampleInstruction: "Show the file list as a tree view with folders that open and close.",
    reversePrompt: "I want to follow a structure of folders inside folders by opening and closing them.",
    aliases: ["tree", "hierarchy list"],
  },
  datagrid: {
    description: "A table of rows and columns that supports sorting, selection, and editing, with more operations than a plain table.",
    exampleInstruction: "Make the admin list a data grid that sorts by column.",
    reversePrompt: "I want a list shown as a table, sorted by pressing column headers, with rows that can be selected.",
    aliases: ["grid table", "editable table"],
  },
  barchart: {
    description: "A chart that compares amounts across items by bar length; it is good for size comparisons but poor for continuity over time.",
    exampleInstruction: "Show monthly sales as a bar chart so the biggest month is obvious.",
    reversePrompt: "I want to compare the amounts of items by length.",
    aliases: ["bar graph", "column chart"],
  },
  linechart: {
    description: "A chart that connects values over time with a line, good for reading increases, decreases, and trends.",
    exampleInstruction: "Show daily visits as a line chart to reveal the trend.",
    reversePrompt: "I want to read how a value changed over time from the slope of a line.",
    aliases: ["line graph", "trend chart"],
  },
  donut: {
    description: "A chart that slices a circle to show composition; the open center can hold the total.",
    exampleInstruction: "Show the traffic source breakdown as a donut chart with the total in the center.",
    reversePrompt: "I want to show the share of each part of a whole by dividing a circle.",
    aliases: ["donut graph", "pie chart"],
  },
  gauge: {
    description: "A display that shows where the current value sits relative to its maximum using an arc or needle, used for progress or load.",
    exampleInstruction: "Show storage use as a gauge that changes color as it nears the limit.",
    reversePrompt: "I want to show how far the current value is toward the maximum with a growing arc.",
    aliases: ["meter", "gauge chart"],
  },
  heatmap: {
    description: "A grid filled with shades of color to show values as areas, suited to finding skew in dense data.",
    exampleInstruction: "Show usage by day of week and time of day as a heatmap so busy times are visible.",
    reversePrompt: "I want to compare values for combinations of rows and columns by color intensity.",
    aliases: ["heat map", "heatmap chart"],
  },
  sparkline: {
    description: "A small line chart without axes or labels that adds only a trend inside tight places such as table rows.",
    exampleInstruction: "Add a sparkline to each row of the list so the recent trend is visible.",
    reversePrompt: "I want to add only a small trend line, without labels, inside a table row.",
    aliases: ["mini chart", "micro chart"],
  },
  legend: {
    description: "A key that explains what the colors and lines in a chart mean; it can often be pressed to toggle series.",
    exampleInstruction: "Put a legend below the chart so colors match item names.",
    reversePrompt: "I want a key that shows which item each chart color represents.",
    aliases: ["chart key", "legend display"],
  },
  filterbar: {
    description: "A row of inputs above a list that narrows what is shown by condition and also shows the active filters.",
    exampleInstruction: "Put a filter bar above the list to narrow by status and period.",
    reversePrompt: "I want to specify conditions above a list and reduce the rows shown.",
    aliases: ["filter row", "filters"],
  },
  appbar: {
    description: "A horizontal area fixed at the top of the screen that holds the screen name and main actions and stays while scrolling.",
    exampleInstruction: "Put the back button and screen name in the app bar at the top.",
    reversePrompt: "I want the screen name and back action to stay at the top at all times.",
    aliases: ["top bar", "header bar"],
  },
  footer: {
    description: "An area at the end of a screen or page that groups lower-priority information such as copyright and supporting links.",
    exampleInstruction: "Put terms and privacy policy links in the page footer.",
    reversePrompt: "I want to group supporting links after the body text.",
    aliases: ["page bottom", "footer bar"],
  },
  hero: {
    description: "A large area at the start of a page that combines a heading saying what the page is with the main action.",
    exampleInstruction: "Put the service name and start button large in the top page hero.",
    reversePrompt: "I want to show what the page is and its main action large the moment it opens.",
    aliases: ["hero section", "main visual"],
  },
  divider: {
    description: "A thin line that separates groups of content, making a break explicit where spacing alone is not enough.",
    exampleInstruction: "Put dividers between groups of settings so the breaks are clear.",
    reversePrompt: "I want to show the boundary between groups of items with a thin line.",
    aliases: ["separator", "divider line"],
  },
  stickyheader: {
    description: "A heading that stays at the top of the screen while scrolling, so the meaning of columns is not lost in a long list.",
    exampleInstruction: "Make the heading of the long list a sticky header that stays while scrolling.",
    reversePrompt: "I want the heading to stay on screen even when the long list is scrolled to the bottom.",
    aliases: ["fixed header", "sticky header"],
  },
  codeblock: {
    description: "An area that formats code in a monospaced font, often with copy and line-wrap controls.",
    exampleInstruction: "Show the configuration example in a code block with a copy button.",
    reversePrompt: "I want to show a program example readably while preserving indentation.",
    aliases: ["code display", "code snippet"],
  },
  kbd: {
    description: "A small display of a keyboard key in the shape of the physical key, used to show shortcuts.",
    exampleInstruction: "Add the search shortcut as a key display: Ctrl + K.",
    reversePrompt: "I want to show shortcut keys in the shape of actual keys.",
    aliases: ["keycap", "keyboard key"],
  },
  multiselect: {
    description: "A selection field that lets people choose several values from a list, showing them as chips or comma-separated.",
    exampleInstruction: "Make tag filtering a multiselect so several conditions can be chosen.",
    reversePrompt: "I want to choose any number of values from a list, not just one.",
    aliases: ["multiple select", "multi choice"],
  },
  tagsinput: {
    description: "An input where each confirmed word becomes a chip in a row, holding several words.",
    exampleInstruction: "Make article keywords a tags input where Enter adds a chip.",
    reversePrompt: "I want each typed word, once confirmed, to line up as a chip.",
    aliases: ["tag field", "chip input"],
  },
  otpinput: {
    description: "A field for entering a verification code into separate boxes per digit, moving to the next box as each digit is entered.",
    exampleInstruction: "Make the two-factor code an OTP input with six digits entered one box at a time.",
    reversePrompt: "I want a six-digit number entered into boxes split one digit each.",
    aliases: ["verification code input", "split code input"],
  },
  passwordfield: {
    description: "An input that hides typed characters, often with a control to reveal them.",
    exampleInstruction: "Add a show and hide control to the password field.",
    reversePrompt: "I want to hide typed characters but allow checking them when needed.",
    aliases: ["password input", "masked input"],
  },
  numberinput: {
    description: "An input that accepts only numbers, with step buttons to change the value by one and optional range limits.",
    exampleInstruction: "Make quantity a number input with step buttons and an upper limit.",
    reversePrompt: "I want to enter a number and also raise or lower it by one with buttons.",
    aliases: ["number field", "stepper input"],
  },
  timeselect: {
    description: "An input that chooses a time by hour and minute, often provided separately from the date.",
    exampleInstruction: "Make the booking start time a time select in 15-minute steps.",
    reversePrompt: "I want to choose an hour and minute, not a date.",
    aliases: ["time picker", "time chooser"],
  },
  rangepicker: {
    description: "An input that sets a period by choosing a start and an end; one end alone does not confirm it.",
    exampleInstruction: "Make the sales filter a range picker with start and end dates.",
    reversePrompt: "I want to choose a start and an end to define a range, not a single day.",
    aliases: ["range selector", "date range"],
  },
  fileupload: {
    description: "An input that selects a file from the device and sends it, showing the file name and progress.",
    exampleInstruction: "Make invoices a file upload that accepts only PDFs.",
    reversePrompt: "I want to choose a file on the device and send it.",
    aliases: ["file select", "upload field"],
  },
  fieldset: {
    description: "An area that groups related inputs under a heading to convey what the group means.",
    exampleInstruction: "Wrap the address inputs in a fieldset with a heading.",
    reversePrompt: "I want related input fields grouped together with a heading.",
    aliases: ["input group", "form group"],
  },
  helpertext: {
    description: "A short note below an input that explains what to enter or the expected format before typing.",
    exampleInstruction: "Put the password rules below the field as helper text.",
    reversePrompt: "I want to briefly explain the expected format before people type.",
    aliases: ["hint text", "input hint"],
  },
  inlinevalidation: {
    description: "A mechanism that reports a problem in a field right after input, without waiting for submit, so the place to fix is clear.",
    exampleInstruction: "Validate the email field inline and show an error in red as soon as the format is wrong.",
    reversePrompt: "I want people to notice input mistakes before pressing submit.",
    aliases: ["inline validation", "field error"],
  },
  checkboxgroup: {
    description: "A group of checkboxes for one question, where any number can be selected.",
    exampleInstruction: "Make notification types a checkbox group so several can be chosen.",
    reversePrompt: "I want to let people choose any number of answers that apply to one question.",
    aliases: ["check group", "multi checkbox"],
  },
  popconfirm: {
    description: "A small confirmation that appears next to the element that was operated, without covering the screen, so the flow is rarely interrupted.",
    exampleInstruction: "Make the delete button a popconfirm that offers Delete or Cancel in place.",
    reversePrompt: "I want confirmation before an irreversible action without covering the whole screen.",
    aliases: ["inline confirm", "confirmation popup"],
  },
  lightbox: {
    description: "A view that dims the background and shows an image large; the original screen cannot be used until it closes.",
    exampleInstruction: "Show gallery images in a lightbox that enlarges the pressed image.",
    reversePrompt: "When an image in a list is pressed, I want to dim the background and show it large.",
    aliases: ["image zoom", "image viewer"],
  },
  coachmark: {
    description: "A callout that points at a specific element and explains an operation only on the first visit, narrower than a full-screen tour.",
    exampleInstruction: "On the first visit only, show a coach mark pointing at the new button.",
    reversePrompt: "I want to show first-time visitors how just this part works, by pointing at it.",
    aliases: ["operation guide", "onboarding hint"],
  },
  notification: {
    description: "A place that collects received notifications so they can be reviewed later, keeping history unlike a toast that disappears.",
    exampleInstruction: "Collect notifications in the notification center and mark unread ones.",
    reversePrompt: "I want notifications kept so they can be reviewed later, not just disappear.",
    aliases: ["notification list", "notification panel"],
  },
  sheet: {
    description: "A supporting panel that comes from the edge of the screen, narrower than a drawer, used to check details or make short edits.",
    exampleInstruction: "When a row is pressed, show its details in a sheet while the list stays visible.",
    reversePrompt: "I want to show details of the selected item from the side without hiding the list.",
    aliases: ["side sheet", "detail panel"],
  },
  commandpalette: {
    description: "A search window opened by a shortcut where you type a feature name to run it, reaching an action without walking menus.",
    exampleInstruction: "Let people open the command palette from any screen and search for features.",
    reversePrompt: "I want to type a feature name and run that action without following menus.",
    aliases: ["command search", "quick command"],
  },
  megamenu: {
    description: "A menu that opens a large multi-column list on hover, showing deeply nested items at once.",
    exampleInstruction: "Make the product categories a mega menu that shows the groups together.",
    reversePrompt: "There are many items, so I want them shown in several columns when the pointer is over the entry.",
    aliases: ["large menu", "multi-column menu"],
  },
  menubar: {
    description: "A single row of menu headings; pressing one opens a list of its items.",
    exampleInstruction: "Put a menu bar at the top of the app with File and Edit.",
    reversePrompt: "I want a row of menu headings at the top of the screen.",
    aliases: ["menu row", "horizontal menu"],
  },
  toolbar: {
    description: "A strip of icons for frequently used actions, runnable in one press without opening a menu.",
    exampleInstruction: "Put a toolbar above the editor with bold and save.",
    reversePrompt: "I want frequently used actions runnable in one press without opening a menu.",
    aliases: ["action bar", "icon bar"],
  },
  backtotop: {
    description: "A button that returns to the top of a long page in one jump, often appearing only after scrolling far.",
    exampleInstruction: "On long articles, show a back-to-top button at the bottom right.",
    reversePrompt: "I want to jump back to the top from deep in a long page.",
    aliases: ["to top", "scroll to top"],
  },
  skiplink: {
    description: "A link that appears first for keyboard users and jumps past repeated navigation to the main content.",
    exampleInstruction: "For keyboard users, put a skip link first.",
    reversePrompt: "I want keyboard-only users to bypass the repeated menu and reach the content.",
    aliases: ["skip to content", "skip nav"],
  },
  loadmore: {
    description: "A button at the end of a list that loads the next items when pressed, with a clearer position than automatic loading.",
    exampleInstruction: "Show only the first 20 items and put Load more below.",
    reversePrompt: "I want to load more of a list only when pressed, not automatically.",
    aliases: ["additional load", "load more button"],
  },
  dotindicator: {
    description: "A row of dots that shows which slide is current, used in carousels.",
    exampleInstruction: "Put a dot indicator below the carousel to show which slide it is.",
    reversePrompt: "I want to show which of several slides is being viewed with dots.",
    aliases: ["page dots", "slide indicator"],
  },
  anchorlinks: {
    description: "A list of links that jump to headings on the same page, showing a long document's outline and current position.",
    exampleInstruction: "Put anchor links at the start of the long spec so each section can be jumped to.",
    reversePrompt: "I want a list at the start that jumps to each section of a long document.",
    aliases: ["in-page links", "table of contents"],
  },
  progressnav: {
    description: "A thin bar at the top that shows how far an article has been read, revealing how much remains.",
    exampleInstruction: "Show a reading progress bar at the top of long articles.",
    reversePrompt: "I want a thin bar that shows how far into an article I have read.",
    aliases: ["reading bar", "scroll progress"],
  },
  pulltorefresh: {
    description: "An operation that reloads the latest by pulling a list down, a familiar refresh on phones.",
    exampleInstruction: "Let the phone list refresh by pulling it down.",
    reversePrompt: "On a phone, I want pulling the list down to reload the latest.",
    aliases: ["pull refresh", "pull down to refresh"],
  },
  errormessage: {
    description: "Text that explains why an operation failed and what can be done next; it says how to fix rather than apologizing.",
    exampleInstruction: "If saving fails, show an error message with the reason and a retry.",
    reversePrompt: "When something fails, I want to say what happened and what to do next.",
    aliases: ["error text", "failure message"],
  },
  callout: {
    description: "A block that frames a note worth highlighting in the body with a border and color, used for warnings or shared assumptions.",
    exampleInstruction: "This setting affects billing, so highlight it in a callout.",
    reversePrompt: "I want a note in the body that readers especially should see, framed to stand out.",
    aliases: ["notice block", "callout box"],
  },
  countdown: {
    description: "A display that counts down the time left until a deadline, helping decisions about time-limited actions.",
    exampleInstruction: "Show the time left until the sale ends as a countdown.",
    reversePrompt: "I want to show the time left until a deadline as decreasing numbers.",
    aliases: ["remaining time", "timer display"],
  },
  loadingbar: {
    description: "A thin band at the top of the screen that shows loading without covering the page.",
    exampleInstruction: "Show a loading bar at the top during screen transitions.",
    reversePrompt: "I want to show that loading is in progress without covering the screen.",
    aliases: ["loading line", "progress line"],
  },
  inlinealert: {
    description: "A warning shown next to the relevant place rather than across the screen, keeping it in context.",
    exampleInstruction: "Show a warning for just this field in an inline alert next to it.",
    reversePrompt: "I want a warning that does not need the whole screen shown next to the relevant place.",
    aliases: ["inline notice", "contextual alert"],
  },
  swipeaction: {
    description:
      "A list row that reveals actions when swiped sideways. The row stays in place while you choose an action such as archive or delete.",
    exampleInstruction:
      "Make each row in the mail list reveal an Archive button when swiped left.",
    reversePrompt:
      "I want to swipe a row sideways to reveal the actions for that row.",
    aliases: ["swipe menu", "swipe gesture"],
  },
  swipetodismiss: {
    description:
      "An item that leaves when swiped far enough. Unlike a swipe action, the item itself is dismissed instead of showing buttons.",
    exampleInstruction:
      "Let notification cards swipe away to the right and offer undo.",
    reversePrompt: "I want to swipe a card all the way and remove that item.",
    aliases: ["swipe to delete", "swipe away"],
  },
  autocomplete: {
    description:
      "An input that narrows suggestions as you type and lets you pick one. The list opens under the field and shrinks with each character.",
    exampleInstruction:
      "Make the station field an autocomplete that narrows suggestions as you type.",
    reversePrompt:
      "I want suggestions to appear under the field as I type and fill the field when chosen.",
    aliases: ["type-ahead", "suggestion list"],
  },
  infinitescroll: {
    description:
      "A list that loads more items automatically as the end comes near, appending them without a button press.",
    exampleInstruction:
      "Let the photo list load more automatically with infinite scroll near the bottom.",
    reversePrompt:
      "I want more items to load on their own when the list nears its end.",
    aliases: ["endless scroll", "auto load"],
  },
  longpress: {
    description:
      "Holding an element for a moment opens a menu or enters selection mode. Used on touch devices that have no right click.",
    exampleInstruction:
      "Show save and share options when a photo is long-pressed.",
    reversePrompt: "I want to hold a photo to see save and share options.",
    aliases: ["press and hold", "long tap"],
  },
  hapticfeedback: {
    description:
      "A brief vibration at the moment of an action that confirms the press or its success. Length and pattern distinguish outcomes.",
    exampleInstruction:
      "Give a short haptic feedback when the send button is pressed.",
    reversePrompt:
      "I want the device to confirm an action with a vibration instead of a sound or message.",
    aliases: ["haptics", "vibration feedback"],
  },
  optimisticui: {
    description:
      "A UI that shows the result before the network replies, then rolls back with a retry if the save fails.",
    exampleInstruction:
      "Make the like optimistic so the count rises the moment it is pressed, then save.",
    reversePrompt:
      "I want the screen to update before the server answers and revert if it fails.",
    aliases: ["optimistic update", "instant feedback save"],
  },
  sharedelement: {
    description:
      "A transition where an image from a list moves into the larger image in the detail view, changing position and size to show continuity.",
    exampleInstruction:
      "Make the thumbnail grow into the large image in the detail view with a shared element transition.",
    reversePrompt:
      "I want the list image to move into the detail image so the two screens feel connected.",
    aliases: ["shared element animation", "morph transition"],
  },
  scrollreveal: {
    description:
      "A transition that fades an element in when scrolling brings it into view, so the page reveals its content in reading order.",
    exampleInstruction:
      "Fade each section in with a scroll reveal as it enters the viewport.",
    reversePrompt:
      "I want elements to appear one after another as I scroll down.",
    aliases: ["scroll animation", "reveal on scroll"],
  },
  parallax: {
    description:
      "A depth effect that moves background elements more slowly than foreground elements as the page scrolls. Keep the movement small to avoid motion sickness.",
    exampleInstruction:
      "Move the background image more slowly than the foreground to add parallax depth.",
    reversePrompt:
      "I want the background to move more slowly than the text when I scroll.",
    aliases: ["parallax scrolling", "scroll depth effect"],
  },
  scrollsnap: {
    description:
      "A rule that snaps a horizontal scroll to the nearest card or section when the finger lifts, instead of stopping at an arbitrary offset.",
    exampleInstruction:
      "Use scroll snap on the horizontal card list so each card stops centered.",
    reversePrompt:
      "I want the horizontal scroll to stop exactly on a card, not between cards.",
    aliases: ["snap scrolling", "scroll snapping"],
  },
  dragreorder: {
    description:
      "An operation where you grab an item, move it up or down, and drop it into a new position. The grabbed item is lifted visually while it moves.",
    exampleInstruction:
      "Let me drag list items to reorder them, inserting the item where I drop it.",
    reversePrompt: "I want to grab items and move them into a different order.",
    aliases: ["reorder list", "drag and drop sorting"],
  },
  pressfeedback: {
    description:
      "An immediate reaction when a finger touches a control, such as a slight shrink or a ripple, shown before the action finishes.",
    exampleInstruction:
      "Shrink the button slightly on press so it reacts the moment I touch it.",
    reversePrompt:
      "I want the button to react the instant I touch it, before anything loads.",
    aliases: ["press state", "touch feedback"],
  },
  errorshake: {
    description:
      "A small horizontal shake of the field or form to show that the input is invalid. It draws the eye more than color alone but becomes annoying if repeated.",
    exampleInstruction:
      "Shake the input with an error shake when I submit it empty.",
    reversePrompt:
      "I want the field to shake so I notice that my input is wrong.",
    aliases: ["shake animation", "invalid input shake"],
  },
  edgeswipeback: {
    description:
      "A gesture that goes back to the previous screen when you slide a finger from the left edge of the screen to the right. It is common on iOS and needs less finger travel than a back button.",
    exampleInstruction:
      "Let me swipe from the left edge to go back from the detail screen.",
    reversePrompt:
      "I want to slide my finger from the left edge and return to the previous screen.",
    aliases: ["edge swipe", "swipe back gesture"],
  },};
