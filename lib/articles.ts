import { PROJECT_OFFERS } from "./offers"
import { RESTAURANT_PACKAGES } from "./restaurant-packages"

export const topics = {
  roofing: { label: "Roofing", service: "Roofing website design", path: "/roofing-website-design" },
  hvac: { label: "HVAC", service: "HVAC website design", path: "/hvac-website-design" },
  restaurant: { label: "Restaurants", service: "Restaurant website design", path: "/restaurant-website-design" },
}

export type Article = {
  topic: keyof typeof topics
  slug: string
  title: string
  description: string
  answer: string
  sections: { heading: string; paragraphs: string[]; checklist?: string[]; source?: [string, string] }[]
  faqs: { question: string; answer: string }[]
  takeaway: string
}

export const articleDate = "2026-12-22"
const [site, acquisition] = PROJECT_OFFERS
const [counter, table, group] = RESTAURANT_PACKAGES
const usd = (price: number) => "$" + price.toLocaleString("en-US")

export const articles: Article[] = [
  {
    topic: "roofing",
    slug: "roofing-website-cost",
    title: "How much does a roofing website cost?",
    description: "Compare Ubaid Dev’s roofing website prices, timelines and estimate forms. See when automated follow-up is worth adding and what to ask before signing.",
    answer: `At Ubaid Dev, a roofing website with up to five pages costs ${site.price} USD and takes ${site.time}. A site with local pages, enquiry routing and automated replies costs ${acquisition.price} USD and takes ${acquisition.time}. These are my package prices. The right scope depends on what happens after a homeowner asks for an estimate.`,
    sections: [
      {
        heading: "What can you cover in five pages?",
        paragraphs: [
          "Consider a residential crew that handles leaks and full replacements. A homeowner with water coming through the ceiling wants to know whether the crew can visit. Someone planning a replacement wants to see materials, finished roofs and what the estimate covers. I’d give each job its own page.",
          "That leaves three pages. The homepage establishes the service area and phone number. A gallery pairs local jobs with short descriptions. The estimate page asks for the job type, postal code and contact details. A visitor should also be able to call from either service page.",
          "The base package includes phone links, an enquiry form, basic search setup, tracking and a handover. If one office manager already replies to every message, this may cover the entire job.",
        ],
      },
      {
        heading: "When does the larger package make sense?",
        paragraphs: [
          "Imagine a second crew handles replacements while a repair team takes urgent calls. Both teams receive every form submission. The customer hears from two people on Monday and nobody on Friday because each assumes the other has replied.",
          "In that situation, I’d map the handoff before designing another page. A replacement request goes to the estimator. A repair request goes to the service desk. Each customer receives an acknowledgement with a realistic reply window. The larger package also covers Google Business Profile work, conversion tracking and a review after launch.",
        ],
      },
      {
        heading: "How to compare two roofing website quotes",
        paragraphs: ["Give each supplier the same example job and ask them to show where it appears in the quote. A lower build price can leave you responsible for copy, photography or moving old pages."],
        checklist: [
          "Who writes the service pages and gets permission to use job photos?",
          "Which existing addresses will be preserved or redirected?",
          "Can the office test an estimate request before launch?",
          "Who owns the domain, hosting and analytics accounts?",
          "Which fees recur for hosting, software, edits or support?",
        ],
      },
    ],
    faqs: [
      { question: "Is a roof calculator included?", answer: "The base form collects a request for an estimate. An instant price calculator needs your measurement method, material rates, exclusions and a separate scope." },
      { question: "Can I start with the smaller package and add automation later?", answer: "Yes. Agree on the fields your team will need later and keep a record of which requests go unanswered. That gives you a concrete reason to add routing." },
    ],
    takeaway: "Review your last ten estimate requests. If the same delay keeps happening after the form arrives, include that handoff in your brief.",
  },
  {
    topic: "roofing",
    slug: "roofing-service-area-pages",
    title: "Does a roofer need a page for every town?",
    description: "Decide when a roofing service area deserves a separate page. Use a local project example and a simple test for duplicate town pages.",
    answer: "No. Start with one accurate coverage list and pages for the work you do. Give a town its own page when you can show a relevant job, explain a local service difference or answer a question that helps a homeowner there decide whether to contact you.",
    sections: [
      {
        heading: "Try removing the town name",
        paragraphs: [
          "Open two location pages side by side. Cover the town names, including the ones in headings and captions. Can your estimator still tell which page belongs to which place? If the only remaining difference is a map, one service-area page may serve both towns better.",
          "Google’s spam policies describe a risk called doorway abuse. One example is a group of pages aimed at different cities that all funnel visitors to the same destination. The useful distinction is whether the visitor can make a better decision on the page they found.",
        ],
        source: ["Google Search guidance on doorway abuse", "https://developers.google.com/search/docs/essentials/spam-policies#doorway-abuse"],
      },
      {
        heading: "What would a useful local project look like?",
        paragraphs: [
          "Suppose your crew replaced a flat roof on a terraced home with no rear access. The interesting part for a neighbour may be how the crew moved materials through a narrow frontage and kept the pavement clear. A gallery of finished roofs alone leaves that question unanswered.",
          "With the owner’s permission, pair one photo of the access constraint with a second photo of the completed work. Explain what the crew did, which part of the job needed a site visit and what a homeowner with similar access should mention when asking for an estimate.",
          "If this is your only local example, publish it inside the flat-roof service page first. A dedicated town page becomes useful when you have enough distinct information to organise around that area.",
        ],
      },
      {
        heading: "What should happen to existing town pages?",
        paragraphs: ["Before merging pages, check which ones bring relevant search visits, calls and estimate requests. A low-traffic page that brings suitable commercial enquiries may still be worth keeping."],
        checklist: [
          "Keep a useful page at its existing address and refresh outdated coverage details.",
          "Move unique job examples from overlapping pages into the strongest relevant page.",
          "Redirect retired addresses to the closest matching service or area and update internal links.",
          "Retest the estimate form from the new destination on a phone.",
        ],
      },
    ],
    faqs: [
      { question: "Can I list a town where I have no office?", answer: "Describe it as an area you serve if your crew actually travels there. Keep the distinction between your office address and your coverage clear." },
      { question: "What if a customer wants their roof kept private?", answer: "Ask permission before publishing any part of the job. If permission is unavailable, use a general explanation of your process and leave out the photos and identifying details." },
    ],
    takeaway: "Ask your estimator which question comes up repeatedly in one town. Answer it on the most relevant existing page before creating another URL.",
  },
  {
    topic: "hvac",
    slug: "hvac-website-traffic-no-calls",
    title: "Why does my HVAC website get traffic but few calls?",
    description: "Trace an HVAC repair enquiry from search to dispatch. Separate irrelevant visits, phone taps, unanswered calls and booked service visits.",
    answer: "Check three things in order. Are local customers reaching a repair page? Can they reach a staffed number from that page? Does dispatch turn those calls into visits? A page view, a phone tap, an answered call and a booked job each measure a different step.",
    sections: [
      {
        heading: "Which visits could realistically become calls?",
        paragraphs: [
          "Start with the page that attracts the most visits. A guide about cleaning filters might reach people across the country. A service page for AC repair in your dispatch area serves a different purpose. Combining them into one conversion rate can hide a perfectly useful repair page.",
          "In Search Console, select the repair page and review the searches people used to find it. Separate requests for a technician from parts searches, job applications and do-it-yourself questions. Compare enquiries with the service areas your office actually covers.",
        ],
      },
      {
        heading: "Run a one-handed phone test",
        paragraphs: [
          "Open the repair page directly on a phone. Skip the homepage. Imagine it’s 6 pm and the AC has stopped. Before scrolling, can you tell whether the company serves your area, answers now and works on your type of system?",
          "Tap the number without placing the call. Check the dialler against the dispatch number, including the area code. Repeat on the installation page. A site can display the right number while an old phone link still opens the wrong one.",
        ],
        checklist: [
          "Check the link with the navigation closed and open.",
          "Look for booking widgets or cookie notices covering the call button.",
          "Read the after-hours message and compare it with the voicemail greeting.",
        ],
      },
      {
        heading: "Compare call records with dispatch records",
        paragraphs: [
          "Consider a fictional week with 200 repair-page visits, 18 phone taps, 12 calls identified as website enquiries, nine answered calls and four booked visits. You can’t conclude that six people abandoned a call. Someone can tap twice, dial manually or use a different device.",
          "The office can investigate the three missed calls directly. For the five answered enquiries that didn’t book, record one reason per call. Outside coverage, unavailable parts and a full schedule call for different fixes. If several callers wanted a brand you don’t service, clarify the equipment list on the page.",
          "Change one thing at a time and compare similar periods. A heatwave or a week with fewer technicians can change the numbers independently of your design.",
        ],
      },
    ],
    faqs: [
      { question: "Does a tap on my phone number count as a lead?", answer: "Count it as an expression of interest. Use call records or a staff log to confirm a conversation and the dispatch system to confirm a booked visit." },
      { question: "Can I start without paid call tracking?", answer: "Yes. Have dispatch record the caller’s stated source, service requested and outcome. Keep unknown sources separate. This gives you a useful manual sample while leaving some attribution uncertain." },
    ],
    takeaway: "Pick one repair page and one week of calls. Find the first step where a suitable local customer could lose contact with your team.",
  },
  {
    topic: "hvac",
    slug: "hvac-online-booking",
    title: "Should HVAC customers book online or call dispatch?",
    description: "Choose between a dispatch call, a visit request and a confirmed slot for HVAC emergencies, maintenance and installation quotes.",
    answer: "Use a staffed phone line for urgent breakdowns, a request form for installations that need a review, and confirmed online slots for predictable maintenance visits when the calendar reflects actual technician capacity.",
    sections: [
      {
        heading: "What can the office promise immediately?",
        paragraphs: [
          "A homeowner who clicks “Book now” may plan their day around the time they select. If the technician still needs to approve the job, label the button “Request a visit” and explain when the office will reply. Save “Confirm appointment” for a time the business can honour.",
          "Consider two customers who both choose Tuesday morning. One needs an annual tune-up on a known system. The other wants a quote for replacing two units in different parts of a building. They chose the same time, but the office needs different information before committing.",
        ],
      },
      {
        heading: "Give each type of work its own next step",
        paragraphs: [
          "For an urgent repair, display the number and staffed hours together. If evening calls go to voicemail, say when the next person will review them. A form receipt should never imply that a technician is on the way.",
          "For a tune-up, ask for the area, equipment type and number of units before offering a slot if these affect visit length. Include travel and preparation time in the schedule.",
          "For installations, ask how to reach the customer, where the property is and what they want to change. Let the estimator collect measurements during the review. The W3C’s forms guidance recommends keeping requests for information focused on what the process requires.",
        ],
        source: ["W3C guidance on short, accessible forms", "https://www.w3.org/WAI/tutorials/forms/"],
      },
      {
        heading: "Test a busy day before switching on live booking",
        paragraphs: ["Use test appointments in a staging calendar. Ask the person who handles dispatch to follow each booking through to the final schedule."],
        checklist: [
          "Block a technician’s afternoon and confirm that unavailable slots disappear.",
          "Try a postal code outside your service area before entering contact details.",
          "Check whether two customers can claim the last slot at once.",
          "Reschedule one visit and check both the customer message and the technician calendar.",
          "Disconnect the scheduling tool in a test environment and check that a phone alternative remains visible.",
        ],
      },
    ],
    faqs: [
      { question: "Can my HVAC website use the scheduler I already pay for?", answer: "A public booking link is the simplest option. An embedded calendar or two-way sync depends on your provider, account plan and the scheduling rules the integration can read." },
      { question: "What should a request confirmation say?", answer: "For a team that responds by the next business day, an example is “We received your request for Tuesday morning. Our office will call by the next business day to confirm a time.” Only promise a response window you can meet." },
    ],
    takeaway: "Read each confirmation message to your dispatcher. If the wording promises more than the schedule guarantees, change the wording or change how availability is checked.",
  },
  {
    topic: "restaurant",
    slug: "restaurant-menu-pdf-or-web-page",
    title: "Should a restaurant menu be a PDF or a web page?",
    description: "Compare mobile menus, printable PDFs and ordering links. Learn how to keep prices, meal times and branch details consistent across your restaurant website.",
    answer: "Use a web page as the main restaurant menu and offer a PDF for guests who want to print it. A well-built web menu adjusts to the phone screen, lets guests search for dishes and puts the right booking or ordering link beside the food.",
    sections: [
      {
        heading: "Try finding one dish on your phone",
        paragraphs: [
          "Imagine a guest walking from the station with five minutes to choose lunch. They want to know whether your lunch special is available today, how much it costs and whether they can collect it. A photograph of a two-page menu may force them to zoom, pan and return to the homepage to order.",
          "Put meal times above the lunch section. Keep the dish name, description and price together even when a long name wraps. Add a pickup link for the correct branch. The guest can now make a decision without guessing whether the dinner menu applies at noon.",
        ],
      },
      {
        heading: "Which menu should staff update first?",
        paragraphs: [
          "Choose one place where a manager approves price changes. It might be the POS, the ordering provider or the website. List every other place a guest sees those prices. Work out which copies update automatically and assign someone to check the rest.",
          "For example, a manager changes the price of a lunch bowl before opening. The till and the pickup page agree, but a QR code on the tables still points to last month’s PDF. Printing a QR code for a stable menu address lets you change the content behind that address without replacing every sticker.",
          "Google Business Profile can also display menu information for restaurants. Check the customer-facing listing after a significant menu change and allow for updates to take time.",
        ],
        source: ["Google Business Profile menu editor guidance", "https://support.google.com/business/answer/9455840?hl=en"],
      },
      {
        heading: "Check the menu before the next service",
        paragraphs: ["Ask a colleague who did not build the page to complete this short test. Watch where they have to stop and ask for help."],
        checklist: [
          "Find a dish, its full price and the time it is served without zooming.",
          "Increase the phone’s text size and check that prices still line up with dishes.",
          "Switch branches and check the address before starting a pickup order.",
          "Return from the ordering provider and confirm the menu is easy to find again.",
          "Scan a printed QR code using mobile data and check that it opens the current menu.",
        ],
      },
    ],
    faqs: [
      { question: "When does a PDF still make sense?", answer: "A printable catering package, group menu or event proposal can work well as a PDF. Give the document a date and show the key terms on the web page too." },
      { question: "Do I need a custom menu editor?", answer: "Only if your current tools make updates difficult. Check whether your ordering provider can display the approved menu on your site before paying for another system." },
    ],
    takeaway: "Pick a dish whose price changed recently. Compare the till, website, printed menu, Google listing and checkout. The first mismatch tells you where the update process needs attention.",
  },
  {
    topic: "restaurant",
    slug: "custom-vs-subscription-restaurant-pos",
    title: "Custom or subscription restaurant POS? Compare costs",
    description: "Compare three years of restaurant POS costs, including hardware, support and processing. Use a worked example and a kitchen test before choosing a system.",
    answer: "Choose a subscription POS when it handles your menu, payments and kitchen workflow at a predictable cost. Consider a custom build when a specific gap keeps costing staff time or causing order mistakes. Compare both options over the same period with the same number of locations and terminals.",
    sections: [
      {
        heading: "Run one difficult order through both systems",
        paragraphs: [
          "Use a real service scenario before looking at a feature list. A table orders two pizzas with different toppings. One guest changes their order after the ticket reaches the kitchen. The group then splits the bill and pays partly in cash.",
          "Ask the provider to show what the cook sees after the change, whether the original ticket stays visible and how the manager reconciles both payments. Watch for steps where staff have to retype an order or walk a correction to the kitchen.",
          "If both systems pass, compare costs. If only one passes, decide whether the missing step can be handled by an existing setting or add-on before commissioning software.",
        ],
      },
      {
        heading: "What belongs in a three-year comparison?",
        paragraphs: [
          "Add setup, hardware, migration and training to 36 months of software, hosting and support. Then add transaction costs at your expected sales volume. Compare like-for-like support hours, replacement hardware and the cost of leaving the provider.",
          `Ubaid Dev’s one-time development prices are ${usd(counter.price)} USD for ${counter.name}, ${usd(table.price)} for ${table.name} and from ${usd(group.price)} for ${group.name}. Hardware, hosting and payment processing are separate. The optional care plan is $149 per month.`,
          `Here is an illustrative comparison for one location. Assume a subscription quote of $500 upfront plus $180 per month. Over 36 months that totals $6,980. A ${usd(table.price)} custom build with the optional $149 monthly plan totals ${usd(table.price + 149 * 36)} before hosting. The subscription is ${usd(table.price + 149 * 36 - 6980)} lower on those line items. The subscription figures are hypothetical. Both calculations exclude equipment, migration and processing.`,
          "Now vary one assumption. At $50,000 in monthly card sales, a difference of 0.2 percentage points in processing fees amounts to $100 a month, or $3,600 over three years. Check actual processor quotes before drawing a conclusion.",
        ],
      },
      {
        heading: "Who takes responsibility during a rush?",
        paragraphs: ["Ask for written answers before signing. Owning the code alone won’t put a failed terminal back into service."],
        checklist: [
          "Who answers a support request on Saturday evening?",
          "What can staff do if the connection drops?",
          "Can a manager export orders, menus and reports in a usable format?",
          "What changes in the quote when a second branch opens?",
        ],
      },
    ],
    faqs: [
      { question: "Can I keep my POS and replace only the website?", answer: "Yes. If the existing system handles service well, link the website to its ordering page. Automatic kitchen tickets require a compatible integration." },
      { question: "Does a custom POS eliminate monthly costs?", answer: "No. Budget for hosting, maintenance, backups and payment processing. Agree on who handles updates and support if you decline a care plan." },
    ],
    takeaway: "Bring a difficult ticket and one month of software and processing charges to the demo. They give both vendors the same problem to solve and the same costs to explain.",
  },
]

export function articlePath(article: Article) {
  return `/articles/${article.slug}`
}

export function topicArticles(path: string) {
  return articles.filter(article => topics[article.topic].path === path)
}
