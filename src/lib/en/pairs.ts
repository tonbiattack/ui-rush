/**
 * 呼び分けのコツの英語版。
 * キーは `CONFUSABLE_PAIRS` の `a` と `b` を `|` でつないだもの。
 * 日本語は `src/lib/questions.ts` を正本とし、ここには英語だけを置く。
 */
export const PAIRS_EN: Record<string, string> = {
  "toast|snackbar":
    "A toast is a short, one-way notice with no action button. A snackbar appears at the bottom of the screen and can include a button such as Undo.",
  "dropdown|select":
    "A dropdown opens a menu of actions when pressed, and choosing one runs it immediately. A select is a form field that holds one chosen value.",
  "popover|tooltip":
    "A tooltip appears on hover and only adds a short explanation. A popover opens on click and can contain interactive elements such as buttons or inputs.",
  "bottomsheet|drawer":
    "A drawer slides in horizontally from the left or right edge. A bottom sheet slides up vertically from the bottom of the screen.",
  "progressbar|slider":
    "A slider is an input: you drag the handle to set a value. A progress bar only shows how far a task has progressed and cannot be operated.",
  "combobox|select":
    "A combobox lets you type into a field to narrow the options. A select only lets you pick from a list, with no typing.",
  "tabs|tabbar":
    "Tabs switch the content shown within the same screen. A tab bar is fixed at the bottom and switches between the app's main screens.",
  "badge|chip":
    "A badge is a small mark that shows a count or status and is not pressed. A chip represents an applied filter or tag and can be pressed to remove it.",
  "alert|banner":
    "An alert reports a result or warning in place. A banner is a full-width announcement that usually stays until dismissed.",
  "progressbar|progressring":
    "A progress bar shows progress as a horizontal bar. A progress ring uses an arc and fits into tight spaces or inside a button.",
  "spinner|progressbar":
    "A spinner only shows that something is loading. A progress bar shows how much of the task is complete.",
  "combobox|dropdown":
    "A combobox is a field you type into to narrow options and choose a value. A dropdown opens a list of actions and runs the chosen one immediately.",
  "modal|popover":
    "A modal covers the background and blocks interaction until it is closed. A popover opens next to an element and closes when you press outside it.",
  "tabs|segmentedcontrol":
    "Tabs switch between separate pieces of content. A segmented control switches how the same content is shown, or which condition applies.",
  "drawer|sheet":
    "A drawer brings out the main menu from an edge. A sheet is a narrow side panel that shows details while the list stays visible.",
  "toast|notification":
    "A toast disappears after a few seconds and cannot be reviewed. A notification center keeps notifications so you can check them later.",
  "alert|inlinealert":
    "An alert is shown for a screen or section as a whole. An inline alert appears right next to the field it relates to.",
  "banner|callout":
    "A banner is a full-width strip that stays until dismissed. A callout is a boxed note placed inside the body text.",
  "tooltip|coachmark":
    "A tooltip appears every time you hover and gives a short explanation. A coach mark points at a target only on the first visit to guide an action.",
  "popconfirm|modal":
    "A popconfirm appears small next to the element that was pressed and does not cover the screen. A modal covers the background and blocks interaction until closed.",
  "select|multiselect":
    "A select chooses exactly one value. A multiselect lets you choose several values at once.",
  "checkbox|radio":
    "Checkboxes allow several selections and can be unchecked. Radio buttons allow only one selection, and choosing another clears the first.",
  "textfield|textarea":
    "A text field is a single line of input. A text area spans multiple lines for longer text.",
  "datepicker|rangepicker":
    "A date picker chooses one date. A range picker chooses a start and an end to define a period.",
  "spinner|loadingbar":
    "A spinner turns in place to show that the app is waiting. A loading bar is a thin strip at the top of the screen that does not cover content.",
  "skeleton|spinner":
    "A skeleton places the shape of the content that is about to arrive. A spinner shows no shape and only indicates waiting.",
  "pagination|loadmore":
    "Pagination lets you choose a page number and jump to it. Load more appends the next items from the end of the list.",
  "breadcrumb|anchorlinks":
    "A breadcrumb shows where you are in the hierarchy and links back up. Anchor links jump to headings within the same page.",
  "navbar|appbar":
    "A navigation bar lists the main destinations. An app bar is the top strip that holds the screen title and back or action controls.",
  "sidebar|drawer":
    "A sidebar is always visible and takes up part of the screen. A drawer is hidden most of the time and appears only when opened.",
  "table|datagrid":
    "A table displays values in rows and columns. A data grid adds operations such as sorting, selection, and editing.",
  "barchart|linechart":
    "A bar chart compares amounts across items. A line chart shows how a value changes over time.",
  "donut|gauge":
    "A donut chart shows the share of each part within a whole. A gauge shows how far one value has reached toward its maximum.",
  "heatmap|barchart":
    "A heatmap shows combinations of two axes through color intensity. A bar chart shows the amount on one axis through length.",
  "sparkline|linechart":
    "A sparkline is a small trend line with no axes or labels. A line chart has axes and labels so values can be read.",
  "chip|tagsinput":
    "A chip displays a selected condition and is pressed to remove it. A tags input is a field where you type to add a new tag.",
  "helpertext|inlinevalidation":
    "Helper text explains the expected format before you type. Inline validation reports a problem after you type.",
  "errormessage|inlinevalidation":
    "An error message reports that an operation failed. Inline validation reports a problem with the input in place.",
  "commandpalette|searchfield":
    "A command palette runs an action by typing its name. A search field finds content by the words you type.",
  "megamenu|dropdown":
    "A mega menu shows a large multi-column list at once. A dropdown opens a short list of actions.",
  "toolbar|menubar":
    "A toolbar runs an action with one press on an icon. A menu bar opens a list when you press a heading.",
  "lightbox|modal":
    "A lightbox displays an image at a larger size. A modal is a dialog for confirmation or input.",
  "countdown|progressbar":
    "A countdown reduces the remaining time as a number. A progress bar shows progress as the length of a bar.",
  "hero|banner":
    "A hero is the large area at the top of a page that says what the page is about. A banner announces something in a strip.",
  "stickyheader|appbar":
    "A sticky header keeps a list's heading in view while you scroll. An app bar is the top strip that holds the screen title and actions.",
  "autocomplete|combobox":
    "Autocomplete is the behaviour of completing input with suggestions as you type. A combo box is the input field itself that lets you choose one value from the options.",
  "infinitescroll|loadmore":
    "Infinite scroll loads more automatically as the end comes near. Load more loads only when the user presses the button.",
  "swipeaction|swipetodismiss":
    "A swipe action reveals buttons for that row when swiped. Swipe to dismiss removes the item itself when swiped far enough.",
  "longpress|contextmenu":
    "A long press is the gesture of holding a finger on an element. A context menu is the menu that appears as the result of a right click or long press.",
  "scrollreveal|parallax":
    "Scroll reveal fades an element in when it enters the viewport. Parallax moves background and foreground at different speeds to create depth while scrolling.",
  "scrollsnap|carousel":
    "Scroll snap is the rule that makes a scroll stop on a card boundary. A carousel is the component that arranges cards side by side and often adds arrows or dots.",
  "edgeswipeback|swipetodismiss":
    "Edge swipe back starts at the left edge and returns to the previous screen. Swipe to dismiss swipes an item itself to remove or close it.",
  "pressfeedback|hapticfeedback":
    "Press feedback is a visual reaction on touch, such as a shrink or ripple. Haptic feedback is a vibration through the device.",};
