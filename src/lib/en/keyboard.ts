import type { TermEn } from "../locale-types";

/** キーボード操作の英語版。キーは Question.id。 */
export const KEYBOARD_EN: Record<string, TermEn> = {
  "key-escape": {
    description: "Closes an open modal or menu. It also cancels input in progress.",
    exampleInstruction: "Make the modal close with Esc.",
    reversePrompt: "I want to close the modal that is open.",
    aliases: ["Escape key", "Esc key"],
  },
  "key-tab": {
    description: "Moves focus to the next interactive element. Used when filling a form in order.",
    exampleInstruction: "Let people move through the input fields in order with Tab.",
    reversePrompt: "I want to move focus from one input field to the next.",
    aliases: ["Tab key"],
  },
  "key-shift-tab": {
    description: "Moves focus to the previous interactive element, the reverse of Tab.",
    exampleInstruction: "Let Shift + Tab move back to the previous input field.",
    reversePrompt: "I want to go back one input field, not forward.",
    aliases: ["Shift Tab"],
  },
  "key-enter": {
    description: "Presses the focused button, submits a form, or confirms a value.",
    exampleInstruction: "Run the search when Enter is pressed in the search field.",
    reversePrompt: "After typing in the search field, I want to run the search right away.",
    aliases: ["Return key", "Return"],
  },
  "key-space": {
    description: "Toggles the focused checkbox or presses the focused button.",
    exampleInstruction: "Let the checkbox also toggle with Space.",
    reversePrompt: "I want to toggle the focused checkbox with the keyboard alone.",
    aliases: ["Spacebar"],
  },
  "key-arrow-ud": {
    description: "Moves the selected item up or down inside a select or list.",
    exampleInstruction: "Let people choose items in the select with the up and down keys.",
    reversePrompt: "I want to move one item at a time up and down through the open options.",
    aliases: ["up and down keys", "arrow keys"],
  },
  "key-arrow-lr": {
    description: "Switches the selection between tabs or segments, left and right.",
    exampleInstruction: "Let people switch tabs with the left and right keys.",
    reversePrompt: "I want to move the selection across a row of tabs, one step sideways.",
    aliases: ["left and right keys", "left right arrows"],
  },
  "key-home": {
    description: "Moves to the start of a list or input field.",
    exampleInstruction: "Let people return to the top of a long list with Home.",
    reversePrompt: "I want to jump back to the very top of a long list.",
    aliases: ["Home key"],
  },
  "key-end": {
    description: "Moves to the end of a list or input field.",
    exampleInstruction: "Let people jump to the end of a long list with End.",
    reversePrompt: "I want to jump to the very bottom of a long list.",
    aliases: ["End key"],
  },
  "key-command-k": {
    description: "Opens the app-wide command search. Use Command on macOS and Control on Windows.",
    exampleInstruction: "Let people open command search with Ctrl + K from anywhere.",
    reversePrompt: "I want to search for a feature and open it from any screen.",
    aliases: ["command palette", "quick search", "Ctrl + K"],
  },
};
