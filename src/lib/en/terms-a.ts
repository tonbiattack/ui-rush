import type { TermEn } from "../locale-types";

/** 用語の英語版（accordion〜datepicker）。キーは Question.id。 */
export const TERMS_EN_A: Record<string, TermEn> = {
  accordion: {
    description:
      "A collapsible list where pressing a heading opens or closes its content, so only the sections you need stay open.",
    exampleInstruction:
      "Put the advanced options on the settings screen in an accordion so they stay collapsed.",
    reversePrompt:
      "The list of items is long, so show only the headings and open the content of the one that is pressed.",
    aliases: ["Collapsible panel", "Expandable section"],
  },
  modal: {
    description:
      "A dialog layered over the screen that blocks interaction with the page behind it until it is closed. Used for confirmation and input.",
    exampleInstruction: "Show a modal confirmation dialog before deleting.",
    reversePrompt:
      "Ask for confirmation once before deleting, and prevent interaction with the background.",
    aliases: ["Dialog", "Modal dialog"],
  },
  drawer: {
    description:
      "A panel that slides in from the edge of the screen and opens and closes like a drawer. Often used for menus.",
    exampleInstruction:
      "On phones, let people open the menu from a drawer on the left.",
    reversePrompt:
      "On phones, keep the menu hidden and slide it in from the side when a button is pressed.",
    aliases: ["Side drawer", "Slide-out menu"],
  },
  toast: {
    description:
      "A small notification that floats briefly in a corner of the screen. It does not block interaction and reports results such as a successful save.",
    exampleInstruction:
      "After saving, show a toast in the top right that says Saved.",
    reversePrompt:
      "Report that the save succeeded for a few seconds without blocking interaction.",
    aliases: ["Toast notification"],
  },
  snackbar: {
    description:
      "A notification that appears at the bottom of the screen and can include an action button such as Undo.",
    exampleInstruction:
      "After deleting, show a snackbar at the bottom with Undo.",
    reversePrompt:
      "After deleting, tell the user at the bottom of the screen with an Undo button.",
    aliases: ["Action notification", "Snack bar"],
  },
  tooltip: {
    description:
      "A short explanation that appears next to a target on hover or focus. It does not contain interactive elements.",
    exampleInstruction: "Add a tooltip to this icon that says Copy.",
    reversePrompt:
      "Explain what an icon means only while the pointer is over it, in a few words.",
    aliases: ["Hint", "Hover tip"],
  },
  popover: {
    description:
      "A small panel that opens near a button and can hold interactive content such as menus or settings.",
    exampleInstruction:
      "When the gear button is pressed, open the display settings in a popover.",
    reversePrompt:
      "Show a small settings panel with checkboxes right next to the gear button.",
    aliases: ["Popup panel"],
  },
  tabs: {
    description:
      "A navigation control that switches the content shown in the same screen by selecting one of a row of headings.",
    exampleInstruction:
      "Let people switch between Overview, Specs, and History with tabs on this page.",
    reversePrompt:
      "In the same screen, switch between overview, specs, and history.",
    aliases: ["Tab switcher", "Tabbed navigation"],
  },
  carousel: {
    description:
      "A display that slides horizontally to show several images or cards in order. The name comes from a carousel.",
    exampleInstruction:
      "Let people swipe through three images at the top in a carousel.",
    reversePrompt:
      "Let people swipe horizontally through three images in order.",
    aliases: ["Slideshow", "Image slider"],
  },
  bottomsheet: {
    description:
      "A panel that rises from the bottom of the screen. Often used on phones to present choices or details.",
    exampleInstruction:
      "On phones, show the choices for adding a photo in a bottom sheet.",
    reversePrompt: "On phones, show the choices rising from the bottom of the screen.",
    aliases: ["Bottom sheet dialog"],
  },
  dropdown: {
    description:
      "A menu that opens below a button. Choosing an item runs that action.",
    exampleInstruction:
      "Show Edit, Duplicate, and Delete in a dropdown menu on each row.",
    reversePrompt:
      "On each row of a list, open a menu with edit, duplicate, and delete when pressed.",
    aliases: ["Dropdown menu"],
  },
  select: {
    description:
      "A form field that chooses one value from a list of options. The chosen value stays in the field.",
    exampleInstruction:
      "Let people choose the notification frequency from a select: daily, weekly, or monthly.",
    reversePrompt:
      "Let people choose one of three options and keep the chosen value in the form.",
    aliases: ["Select box", "Dropdown field"],
  },
  checkbox: {
    description:
      "A square box that can be checked. Several can be selected at the same time.",
    exampleInstruction:
      "Let people choose notification channels with checkboxes, selecting several.",
    reversePrompt: "Let people select several notification channels at the same time.",
    aliases: ["Check box"],
  },
  radio: {
    description:
      "A round option in a group where only one can be chosen. Choosing one clears the others.",
    exampleInstruction:
      "Let people choose exactly one shipping method with radio buttons.",
    reversePrompt: "Let people choose exactly one shipping method.",
    aliases: ["Radio button", "Radio group"],
  },
  toggleswitch: {
    description:
      "A switch with a handle that moves left and right to turn something on or off. Used to enable settings.",
    exampleInstruction: "Use a toggle switch for turning autosave on and off.",
    reversePrompt: "Let people turn autosave on and off with a moving handle.",
    aliases: ["Switch", "On/off switch"],
  },
  slider: {
    description:
      "An input where you drag a handle to set a continuous value such as volume or brightness.",
    exampleInstruction:
      "Use a slider for volume, adjustable from 0 to 100.",
    reversePrompt:
      "Let people adjust the volume continuously between 0 and 100.",
    aliases: ["Range slider"],
  },
  progressbar: {
    description:
      "A display that shows how far a task has progressed through the length or color of a horizontal bar, so people can estimate completion.",
    exampleInstruction:
      "While uploading, show progress with a progress bar.",
    reversePrompt: "Show upload progress as the length of a horizontal bar.",
    aliases: ["Progress indicator"],
  },
  skeleton: {
    description:
      "A gray placeholder that previews the shape of content while it loads, shortening the perceived wait.",
    exampleInstruction:
      "Show a skeleton while the list loads to avoid flicker.",
    reversePrompt:
      "While content loads, preview its final shape with gray blocks.",
    aliases: ["Skeleton screen", "Placeholder"],
  },
  breadcrumb: {
    description:
      "A trail of links such as Home > Products > Details that shows the current hierarchy and lets people go back up.",
    exampleInstruction:
      "Show a breadcrumb at the top of the detail page so people can go back up the hierarchy.",
    reversePrompt:
      "Show where the current page sits in the hierarchy at the top so people can go back up.",
    aliases: ["Breadcrumb trail"],
  },
  pagination: {
    description:
      "A set of links for moving between pages of content using page numbers or previous and next buttons.",
    exampleInstruction:
      "Add pagination below the search results so people can move between pages.",
    reversePrompt:
      "Split the search results into groups of ten and let people move to the previous and next page.",
    aliases: ["Pager", "Page navigation"],
  },
  combobox: {
    description:
      "An input that narrows a list of options as you type and lets you choose from the list. Suited to long option lists.",
    exampleInstruction:
      "There are many departments, so use a combobox that lets people narrow the list.",
    reversePrompt:
      "There are 200 options, so let people type to narrow the list before choosing.",
    aliases: ["Filterable select", "Typeahead select"],
  },
  stepper: {
    description:
      "An input with minus and plus buttons next to a number that increase or decrease a quantity by one.",
    exampleInstruction:
      "Use a stepper for ticket quantity so people can add one at a time.",
    reversePrompt: "Increase and decrease the quantity by one with minus and plus.",
    aliases: ["Number stepper", "Increment control"],
  },
  chip: {
    description:
      "A small element that represents an applied filter or tag. Pressing the × removes it.",
    exampleInstruction:
      "Show the active filters as chips that can be removed with ×.",
    reversePrompt:
      "Show the chosen filters as small items that can be pressed to remove them.",
    aliases: ["Tag chip", "Filter chip"],
  },
  badge: {
    description:
      "A small mark that shows an unread count or status, placed over an icon or heading.",
    exampleInstruction: "Show the unread count as a badge on the bell icon.",
    reversePrompt:
      "Overlay a small unread count on the bell icon.",
    aliases: ["Notification badge", "Count badge"],
  },
  avatar: {
    description:
      "A round image or initials that represents a user, showing who wrote something.",
    exampleInstruction: "Show an avatar to the left of each comment.",
    reversePrompt:
      "Next to a comment, show the person's photo or initials in a circle.",
    aliases: ["Profile image", "User icon"],
  },
  segmentedcontrol: {
    description:
      "A row of buttons where one is selected to switch the view. Similar to tabs, but only one option can be selected at a time.",
    exampleInstruction:
      "Switch between list and grid views with a segmented control.",
    reversePrompt:
      "Switch between list and grid views with a row of buttons.",
    aliases: ["Segmented button", "View switcher"],
  },
  textfield: {
    description:
      "A single-line text input, used for names, email addresses, and similar values.",
    exampleInstruction: "Let people enter their name in a text field.",
    reversePrompt: "I need a field for entering a name on one line.",
    aliases: ["Input field", "Text box"],
  },
  textarea: {
    description:
      "A multi-line text input. Unlike a text field, it allows line breaks.",
    exampleInstruction:
      "Let people write their inquiry over multiple lines in a text area.",
    reversePrompt:
      "Let people write an inquiry over several lines with line breaks.",
    aliases: ["Multi-line input"],
  },
  searchfield: {
    description:
      "A text input with a magnifier icon that narrows a list as you type.",
    exampleInstruction:
      "Put a search field in the header so the list narrows in place.",
    reversePrompt:
      "I need a field with a magnifier icon that narrows a list as you type.",
    aliases: ["Search box", "Search bar"],
  },
  datepicker: {
    description:
      "An input that chooses a date from a calendar, preventing inconsistent manual formats.",
    exampleInstruction:
      "Let people choose the reservation date from a calendar with a date picker.",
    reversePrompt: "Let people choose the reservation date from a calendar.",
    aliases: ["Calendar input", "Date selector"],
  },
};
