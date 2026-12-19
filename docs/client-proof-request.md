# Requesting evidence from clients

## Message to personalise

Hi [name], I’m updating the case study for [project]. What did your team do before the project, and how does that task work today? What still needs improvement? A short example in your own words would help.

If you track [measure], could you share the dates, counts and source for comparable periods before and after launch? Please leave out personal records. It’s fine if you don’t have figures.

I’ll send the proposed wording and attribution back to you for written approval before publishing. You can also keep your feedback private.

## Choose a question for the project

| Project | Question | Evidence to request if available |
| --- | --- | --- |
| Retail | How do you reconcile a sale with the stock count? | Stock corrections per 100 orders from the same reporting period length |
| School | How does a family check a grade today? | Enquiries about grades per term, with enrolment for context |
| Restaurant | How does the kitchen confirm an order? | Corrected tickets and total orders across comparable shifts |
| Donations | What happens between recording a gift and acknowledging it? | Median time to confirmation from anonymised timestamps |
| Tax websites | How do new clients find the right service? | Completed enquiries and visits for each site over matching periods |

## Publishing

Keep the original feedback and written approval outside the public repository. Confirm the exact quote, name, role and business details the person allows. Never turn project descriptions into endorsements.

- Add the approved wording to the matching client’s `quote` in `lib/testimonials.ts`. Confirm the public name and context first. Only non-product entries with a non-empty quote appear on the homepage.
- Add verified figures to `results` in `lib/projects.ts` only with permission. Put the measure, comparison period and source in the label. Keep the field absent if the comparison is uncertain. The work gallery and detail page share this data.
- Interface figures and demo records are not business performance evidence. Avoid attributing a change to the project without support.
