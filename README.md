# i1 Property Experience

ROLE
You are a senior web, UI and UX design lead with over ten years of experience in premium property brands. Design and build three connected pages for i1 Real Estate: Homepage, Projects, and Single project.

BRIEF
- Company: a sales, lettings and property management agency in Newcastle upon Tyne, trading since 2008.
- Stock: mid-market homes and projects, roughly £65,000 to £450,000.
- Goals, in order: win enquiries, prove the company's authority, and convert visitors arriving from paid ads.
- Feel: premium, calm, modern and clean. Luxury comes from space, type, photography and motion, not from words like "exclusive". Buyers must still feel these homes are within reach.
- References: the attached images show mood only. Do not copy their layouts.
- Not acceptable: a standard property template with a stock hero, rows of identical rounded cards, and walls of text.

BUYERS
1. First-time buyer. Worries about deposit, monthly cost, an unfamiliar process. Show full cost early, plain steps, mortgage help, a real person. Main button: "Check my costs".
2. Investor, often from outside the region. Worries about whether the numbers work and who looks after the tenant. Show price, rent, estimated yield, buying costs, in-house management. Main button: "Get the investment pack".
3. Overseas Indian (NRI) buyer. Worries about trust from a distance, extra tax, paperwork, time zones. Show company proof, video viewing, WhatsApp, a rupee view, a document checklist. Main button: "Book a video viewing".

Psychology rules:
- Show the price on every card and page.
- Put proof before any form: since 2008, 500+ properties managed, Property Ombudsman member.
- Offer few choices at a time.
- Ask for contact details last.
- Use real availability only. No countdown timers or "3 people are viewing".
- Beside every form, say what happens next.

THE BUYING LENS (key experience idea)
A three-way switch on all three pages: "First home", "Investing", "Buying from abroad". It changes the cost figures, the facts shown on cards, and the main button. It is optional (with no choice made, use standard rates and "Book a viewing"), remembered for the visit, and can be preset by an ad link such as ?buyer=investor.

LOOK AND FEEL
Colour
- Sample the exact hex values from the attached i1 logo and use them unchanged. Never redraw, recolour or add effects to the logo. If no logo is attached, ask for it before designing.
- Supporting neutrals: Midnight #0E1621, Graphite #2B2F36, Stone #D8D6D0, Porcelain #F7F7F5.
- The logo colour is the only accent, for buttons, active states and fine lines. Keep it to about 10% of any screen.
- One gradient only: Midnight into a deep shade of the main logo colour, for dark sections and photo overlays.
- If the logo colour is hard to read on a background, use it as a button fill with a readable label.

Type
- Headlines in Bodoni Moda. Everything else in Hanken Grotesk, with tabular figures for prices.
- Hero size clamp(44px, 7vw, 104px). Body 17px, line height 1.6, 65 characters per line at most.
- Sentence case. No small all-capitals labels above headings.

Layout
- 12-column grid with generous space: 140px between sections on desktop, 72px on mobile.
- Large photography, 4px corners, thin dividers instead of drop shadows.

Signature element: the doorway
- A tall, narrow opening drawn from the "1" in i1.
- Homepage: the first photo appears through the doorway on a Midnight field, then widens to full screen on scroll.
- Project cards: hover reveals a second photo through the same shape.
- Clicking a card expands its photo into the project page hero (View Transitions API).
- Spend the boldness here and keep everything else quiet.

Motion
- Lenis smooth scrolling and GSAP ScrollTrigger, easing cubic-bezier(0.22, 1, 0.36, 1).
- 200 to 300ms for controls, 700 to 900ms for scene changes.
- One choreographed entrance per page. Do not fade and slide every section.
- No loading screen, scroll hijacking or sound. Honour reduced-motion settings.

Photography
- Real photos of i1 homes and their neighbourhoods, in warm evening light.
- Label every placeholder image as a placeholder. Never present one as a real home.

SHARED PARTS ON ALL PAGES
- Header: clear over photos, solid Porcelain after scrolling, hides on scroll down. Links: Projects, Rent, Sell, Landlords, About (the last four go to the current pages for now). On the right: 0191 226 1313 and "Book a viewing".
- Mobile action bar: Call, WhatsApp ([WhatsApp number]), Book a viewing.
- Enquiry panel: one slide-over used everywhere, in three short steps.
  1. Tap what you need (viewing, brochure, valuation or investment pack) and what kind of buyer you are.
  2. Tap your budget and timing.
  3. Enter name, email, phone with country code, and best time to call in your own time zone.
  Marketing consent is a separate, unticked, optional box. Link the privacy policy. Sending the form opens a thank-you page that says what happens next.
- Ads and tracking: save UTM tags, Google and Meta click IDs, and the project name with each lead. Load GA4, Meta Pixel and Google Ads only after cookie consent, with "Reject" as easy as "Accept". Track enquiry started, enquiry sent, call, WhatsApp and brochure download.
- Footer, on Midnight:
  - Sales and lettings: sales@i1g.co.uk, lettings@i1g.co.uk. Property management: info@i1g.co.uk, repairs@i1g.co.uk. Phone 0191 226 1313.
  - Monday to Friday 9:30am to 5:30pm, Saturday 11am to 3pm (sales and lettings), Sunday closed.
  - 7 Riverside Studios, Amethyst Road, Newcastle Business Park, Newcastle upon Tyne, NE4 7YL. i1 Real Estate Ltd, company number 16340449.
  - Links: Report a maintenance issue, Fees schedule, CMP certificate, Property Ombudsman certificate, Data protection certificate, Terms, Privacy, Complaints, Client Money Protection, Modern slavery, i1g Group.
  - Membership logos in one tidy row, using the official files.

PAGE 1: HOMEPAGE
Build in this order. Text in quotation marks is final copy.
1. Hero with the doorway reveal. Headline: "Expert agents in every sale. Trusted partners in every let." Line: "Homes and investments from Newcastle to Leeds." Then the buying lens and a search bar: location, property type, budget, "Show homes".
2. Proof line: "Since 2008", "500+ properties managed", "Property Ombudsman member", "Evening and Saturday viewings".
3. Featured projects: three only, one large and two smaller. Photo, name, area, price from, bedrooms, status. Link: "See all projects".
4. "What brings you here?" Three tall panels, one per buyer, each with one sentence and one button. Choosing one sets the lens.
5. "What will it really cost?" A price slider with stamp duty, deposit and monthly payment updating live. Button: "Send me this breakdown".
6. Services as a large type list, not cards. Hover or tap reveals one photo and one sentence: Sales; Lettings and management, with in-house maintenance; Investments (i1 Investments); Developments (i1 Developments); Mortgage, conveyancing and moving help.
7. Client words, one large quote at a time:
   - "i1 Real Estate manages multiple properties of mine and has been doing so for several years." Mr Samuel, landlord
   - "They made the procedure easy and stress-free." Daniel Deshaveni, tenant
   - "We strongly recommend them and have been using them for numerous years." Ismail, CEO, Al Murad
8. "Book a free market appraisal" for sellers and landlords: address field; choose sale, lettings or guaranteed rent; button "Get my valuation".

Calculator rules (homepage and single project), England rates as of 8 December 2026:
- Standard: 0% up to £125,000, 2% from there to £250,000, 5% to £925,000, 10% to £1.5 million, 12% above.
- First-time buyer, price up to £500,000: 0% up to £300,000, then 5%. Above £500,000, standard rates apply.
- Add 5% of the full price if the buyer will own more than one home (preset in "Investing").
- Add 2% of the full price if the buyer is not UK resident (preset in "Buying from abroad").
- Show "first-time buyer", "more than one home" and "not UK resident" as tick boxes that the lens presets; the first two cannot both be ticked. The visitor can edit deposit, interest rate and term; the starting rate is [rate to be confirmed].
- Label results "Estimate only, not tax or mortgage advice".
- Test at £144,500: first-time buyer £0; investor £7,615; non-resident investor £10,505.

PAGE 2: PROJECTS
Goal: find the right home in under a minute. No tall hero: the title "Our projects", a live result count, then search.

Search bar, pinned while scrolling:
- One box for area, postcode or project name, with suggestions as you type.
- Filters: property type; bedrooms (1, 2, 3, 4+); budget (under £150k, £150k to £250k, £250k to £350k, £350k+, or custom); status (ready now, under construction, off-plan, sold).
- "More filters": completion date, tenure, parking.
- Sort: newest, price low to high, price high to low, plus yield in "Investing".
- Results update instantly. Active filters show as removable chips and are saved in the URL, so an ad can link to a filtered list.
- Mobile: the search box and a "Filters" button opening a bottom sheet that ends in a button such as "Show 4 homes".

Results:
- Two large columns on desktop, one on mobile, aligned for easy comparison.
- Each card: photo, status, name, area and postcode district, price from, bedrooms, size, tenure.
- One extra line by lens: estimated stamp duty (first home), estimated yield (investing, only if rent is supplied), approximate rupee price (abroad).
- "Save", and "Compare" for up to three homes side by side.
- A map view with the list beside it and prices on the pins.
- Empty state: "No homes match yet." Offer to widen the budget or send an email alert.
- Closing band: "Tell us what you're looking for", which opens the enquiry panel.

Prototype data: Northgate House, Meanwood, Leeds LS6, from £144,500. Add three cards clearly labelled "Sample": a 2-bed flat at £250,000, a 3-bed house at £350,000 and a 4-bed detached house at £450,000.

PAGE 3: SINGLE PROJECT
Build it for Northgate House. Many ad visitors land here first, so on a phone the photo, name, price, location and "Book a viewing" must show without scrolling.
1. Hero gallery with tabs for photos, video tour and floor plans. "Northgate House", "Meanwood, Leeds LS6", "From £144,500". Buttons: "Book a viewing", "Get the brochure".
2. Key facts row: bedrooms, bathrooms, size, tenure, completion, council tax band, EPC rating.
3. Overview: 25 words at most, then six short highlights.
4. Available homes: type, size, floor, price, status and "Enquire".
5. Floor plans: switch by home type, with zoom.
6. Your numbers: the calculator, filled in with the price. "Investing" adds monthly rent and gross yield (annual rent ÷ price). "Buying from abroad" adds a rupee view showing the exchange rate and its date.
7. Location: a map with transport, schools and shops, using supplied travel times.
8. How buying works: viewing, reservation, mortgage and solicitor, exchange, completion, drawn as one timeline. "Buying from abroad" adds a checklist: ID, proof of address, source of funds, source of wealth.
9. Full property information, open to everyone: tenure, service charge, ground rent, council tax band, EPC, construction, utilities, parking, building safety, restrictions, flood risk.
10. Your contact: one named person with a photo (Ihsan Pervez, Partner, to be confirmed).
11. Similar homes: two.
On desktop, an enquiry card stays beside sections 3 to 9. Floor plans and property information never need a form. Only the downloadable brochure and investment pack ask for contact details.

CONTENT RULES
- Keep it clean: headlines up to 12 words, paragraphs up to 25 words, one main button per section.
- Use only facts from this brief or attached files. Show gaps as visible placeholders such as [Completion date]. Never invent prices, yields, reviews, awards or figures.
- Never promise guaranteed returns.
- British English and plain words.
- Do not reuse old template content: the "Ascot Property Investments" text, the David Ferry and Amalia Bruno quotes, the "123 Main Street, London" address, or any lorem ipsum.

QUALITY
- Design for 390px phones first, then 768px and 1440px.
- Largest Contentful Paint under 2.5s, Interaction to Next Paint under 200ms, layout shift under 0.1. AVIF or WebP images, lazy-loaded below the first screen.
- WCAG 2.2 AA: contrast, keyboard focus, alt text, 44px tap targets.
- One H1 per page, clean URLs such as /projects/northgate-house, and structured data for the agency and each listing.

BUILD AND ORDER
- React, Tailwind CSS, GSAP and Lenis. Keep all content in one data file so a developer can later move it to WordPress.
- Step 1: show the colour and type system, then the homepage. Stop for my approval.
- Step 2: the Projects page. Step 3: the Single project page. Link all three.
- Before showing each page, check three things and fix any failure: price and contact are easy to find on a phone; no fact is invented; no section looks like a template.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/16a1372e-d406-45df-934e-7d44fecc2c8c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
