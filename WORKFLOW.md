# AI Workflow Comparison

## Feature

I implemented a Settings page with user input validation.

## Round One (Vague Prompt)

The first implementation was created using a simple AI prompt requesting a React settings form. The generated result included only three input fields (Name, Email, and Password) with a Save button. The form worked visually but had no validation, accessibility improvements, loading state, or reusable structure. There were no tests or verification steps, so manual review was required to identify missing functionality.

## Round Two (Structured Workflow)

For the second implementation, I used a structured AI workflow. The prompt included detailed requirements such as validation rules, accessibility constraints, loading state, password confirmation, reusable code, and verification.

The final implementation used React Hook Form with Zod validation, included a Confirm Password field, disabled the Save button until the form became valid, displayed validation messages, added a loading state during submission, and improved accessibility using labels and `aria-invalid` attributes.

## AI Mistake I Caught

During implementation, the AI initially generated an incorrect Zod email validation (`z.email()`). While reviewing the generated code, I identified the mistake and corrected it to `z.string().email()`. This verification step ensured the validation worked correctly.

## Comparison

Compared to the first implementation, the structured workflow produced cleaner, more maintainable, and more reliable code. The additional planning and verification reduced manual debugging and improved accessibility, validation, and user experience.