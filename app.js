/* ==========================================================================
   Solo Desk Kit — storefront app (vanilla JS, no dependencies)

   - Reads products.json and links.json when served over http(s), so the owner
     can edit either file without touching code.
   - Falls back to copies embedded below (between the fallback markers) when
     the page is opened straight from disk via file://, where browsers block
     fetch(). Run "node build-embed.mjs" after editing the JSON while using
     file://, or use verify.mjs to check that the copies still match.
   - Checkout: links.json holds { links: { "<slug>": { "checkoutUrl": "" } } }.
     An empty checkoutUrl never renders a Buy button. Instead the detail view
     shows a "Checkout link not configured yet" state (see checkoutStateFor).
   ========================================================================== */
(function () {
  'use strict';

  /* fallback:start — generated from products.json + links.json by build-embed.mjs */
  const FALLBACK_PRODUCTS = {
    "store": {
      "name": "Sheet Stack",
      "tagline": "Excel trackers with live formulas and charts",
      "currency": "USD",
      "currencySymbol": "$",
      "priceNote": "One-time payment · USD"
    },
    "categories": [
      {
        "id": "spreadsheets",
        "label": "Spreadsheets"
      }
    ],
    "products": [
      {
        "slug": "freelance-income-tax-tracker",
        "title": "Freelance Income & Tax Tracker",
        "subtitle": "Income, invoices, expenses and quarterly tax set-aside in one Excel workbook.",
        "price": 12,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 50397,
        "cover": "covers/freelance-income-tax-tracker.svg",
        "coverAlt": "Freelance Income & Tax Tracker cover — Excel workbook, $12",
        "accent": "#0f766e",
        "accentSoft": "#e2f3ef",
        "facts": [
          "7 sheets",
          "1,033 live formulas",
          "1,000 income rows",
          "2 charts"
        ],
        "description": [
          "Freelance income arrives in lumps, and tax bills do not wait. This workbook keeps the whole year in view: what you have been paid, what clients still owe you, which costs are deductible, and how much to set aside for each quarter's estimated tax.",
          "Add rows to the Income, Invoices and Expenses sheets and the Dashboard recalculates. The Quarterly Tax Set-aside sheet applies your chosen rate to each quarter's taxable profit and shows whether you are funded or still saving. Example data is included so you can see how every formula behaves before you swap in your own numbers."
        ],
        "bestFor": "Freelancers, contractors and solo consultants who invoice clients and pay their own estimated taxes.",
        "includes": [
          "Dashboard with income, expenses, net profit, margin, invoice status and tax progress at a glance",
          "Income sheet with 1,000 formula-ready rows: date, client, invoice #, category, method, amount and notes",
          "Invoices sheet where balance, days late and status calculate themselves from today's date",
          "Expenses sheet with deductible and receipt flags, so only deductible costs reach the tax plan",
          "Quarterly Tax Set-aside sheet with Q1–Q4 targets, amounts saved and still-to-save gaps",
          "Reporting-year selector that refreshes the Dashboard, charts and quarterly targets",
          "Instructions sheet, dropdown lists, data validation and print-ready layouts"
        ],
        "deliverables": [
          "../catalog/freelance-income-tax-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Year-at-a-glance figures, a month-by-month cash flow table and two charts. Change the reporting year and it all refreshes."
          },
          {
            "name": "Income",
            "detail": "One row per payment received: date, client, invoice #, income category, payment method, amount and notes."
          },
          {
            "name": "Invoices",
            "detail": "Every invoice with amount, paid to date, balance, days late and status, refreshed from today's date."
          },
          {
            "name": "Expenses",
            "detail": "Every business cost with deductible? and receipt? flags, so the tax plan counts only what qualifies."
          },
          {
            "name": "Quarterly Tax Set-aside",
            "detail": "Q1–Q4 income, deductible expenses, taxable profit, set-aside target, saved so far and still to save."
          },
          {
            "name": "Instructions",
            "detail": "How to set your reporting year and set-aside rate, and how to add data without breaking a formula."
          },
          {
            "name": "Lists",
            "detail": "The hidden sheet behind the dropdowns. Edit the categories, payment methods and options to fit your business."
          }
        ],
        "fileSize": "49 KB"
      },
      {
        "slug": "home-inventory-tracker",
        "title": "Home Inventory & Warranty Tracker",
        "subtitle": "A room-by-room record of what you own, what it is worth and which warranties expire next.",
        "price": 9,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 41702,
        "cover": "covers/home-inventory-tracker.svg",
        "coverAlt": "Home Inventory & Warranty Tracker cover — Excel workbook, $9",
        "accent": "#9a3412",
        "accentSoft": "#fcece1",
        "facts": [
          "5 sheets",
          "500 item rows",
          "Warranty alerts",
          "2 charts"
        ],
        "description": [
          "Most people only think about a home inventory after a break-in, a flood or a claim. This workbook makes building one painless: list each item once, and it works out what the item is worth now, when its warranty ends and whether it is still covered.",
          "The Dashboard and Value Summary sheets roll everything up by room and by category, giving you a clean record for insurance, a move, or a household that simply owns more than it can remember. 26 example items show how the value and warranty columns behave before you replace them with your own."
        ],
        "bestFor": "Homeowners and renters who want an insurance-ready record of their belongings and an early warning before warranties lapse.",
        "includes": [
          "Inventory sheet with 500 item rows: room, category, purchase date and price, current value, warranty length, serial or model number, receipt flag and notes",
          "Warranty end date and status calculated from purchase date and warranty months, refreshed daily",
          "Dashboard with items tracked, total purchase cost, current value, value retained and a warranty watch list",
          "Value Summary with totals and share of value by room and by category",
          "Example data, dropdown lists and data validation that keep rooms and categories consistent",
          "Instructions sheet and print-ready layouts"
        ],
        "deliverables": [
          "../catalog/home-inventory-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Items tracked, purchase cost, current value, value retained, a warranty watch list and two charts."
          },
          {
            "name": "Inventory",
            "detail": "One row per item: item ID, room, category, purchase date and price, current value, warranty months, warranty end and status, serial or model number, receipt flag and notes."
          },
          {
            "name": "Value Summary",
            "detail": "Purchase cost, current value and share of value by room, by category and across both — a clear snapshot for insurance records."
          },
          {
            "name": "Instructions",
            "detail": "How warranty dates and statuses are calculated, and how to keep the list tidy as it grows."
          },
          {
            "name": "Lists",
            "detail": "The dropdown options for rooms, categories and purchase settings. Edit them to match your home."
          }
        ],
        "fileSize": "41 KB"
      },
      {
        "slug": "client-project-tracker",
        "title": "Client Project & Invoice Tracker",
        "subtitle": "Projects, time, invoices and clients in one workbook that shows what you are owed.",
        "price": 9,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 73950,
        "cover": "covers/client-project-tracker.svg",
        "coverAlt": "Client Project & Invoice Tracker cover — Excel workbook, $9",
        "accent": "#1d4ed8",
        "accentSoft": "#e6ecfb",
        "facts": [
          "7 sheets",
          "3,277 live formulas",
          "Time log to invoice",
          "2 charts"
        ],
        "description": [
          "Running client work from memory gets expensive: hours go unbilled, invoices slip, and it is hard to say which project actually pays. This workbook connects the dots. Log each work session in Time Log, and the Projects sheet shows hours logged, billable value, what has been invoiced and what is still to invoice.",
          "The Invoices sheet tracks every payment against its due date, flags overdue balances and feeds the Dashboard, where open projects, unbilled work and invoice status sit in one view. The Clients sheet keeps your client directory and default rates, and project rows pull client names straight from that list. Example data covers 5 clients, 8 projects, 36 time entries and 6 invoices."
        ],
        "bestFor": "Freelancers, designers, developers and small studios juggling several client projects with a mix of hourly and fixed-fee billing.",
        "includes": [
          "Projects sheet with billing type, rate or fee, estimated and logged hours, billable value, invoiced and to-invoice columns",
          "Time Log that turns work sessions into billable hours for each project",
          "Invoices sheet where balance, days late and status calculate themselves from today's date",
          "Clients sheet with your client directory, default rates and active-client count",
          "Dashboard with open projects, billable hours and value, unbilled work, invoice status and deadline days",
          "Example data for 5 clients, 8 projects, 36 time entries and 6 invoices",
          "Instructions sheet, dropdown lists, data validation and print-ready layouts"
        ],
        "deliverables": [
          "../catalog/client-project-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Open projects, billable hours and value, unbilled work, invoice status, deadlines and two charts."
          },
          {
            "name": "Projects",
            "detail": "Every engagement: project, client, status, billing type, rate or fee, estimated and logged hours, billable value, invoiced, to invoice, start date and deadline."
          },
          {
            "name": "Time Log",
            "detail": "One row per work session: date, project, task, hours, billable? and the billable hours that feed project values."
          },
          {
            "name": "Invoices",
            "detail": "Invoice #, project, client, issue and due dates, amount, paid to date, balance, days late and status."
          },
          {
            "name": "Clients",
            "detail": "Your client directory and default rates; project rows pull client names from here."
          },
          {
            "name": "Instructions",
            "detail": "How to set up clients, projects and billing types, and how the calculations flow between sheets."
          },
          {
            "name": "Lists",
            "detail": "Dropdown options for statuses, billing types and other fields."
          }
        ],
        "fileSize": "72 KB"
      },
      {
        "slug": "paycheck-budget-tracker",
        "title": "Biweekly Paycheck Budget & Sinking Funds Tracker",
        "subtitle": "A paycheck-by-paycheck Excel budget that gives every bill a job on Check A or Check B and keeps sinking funds on track.",
        "price": 10,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 44788,
        "cover": "covers/paycheck-budget-tracker.svg",
        "coverAlt": "Biweekly Paycheck Budget & Sinking Funds Tracker cover — Excel workbook, $10",
        "accent": "#65521b",
        "accentSoft": "#f5eeda",
        "facts": [
          "8 sheets",
          "490 live formulas",
          "6 sinking funds",
          "Check A / Check B plan"
        ],
        "description": [
          "A paycheck-by-paycheck budget for people paid every two weeks (or twice a month) who want to stop guessing. Give every check a job before it lands: assign each bill to Check A or Check B, set a monthly amount aside for sinking funds, log what you actually spend and see what is left on one dashboard.",
          "It ships with a sample spanning Dec 2026–Mar 2027 so every card, chart and check is alive on first open — in January 2027 income is $6,375, bills $2,311, spending $1,030.34, savings $1,165 and left to spend $1,868.66. Recalculated in Microsoft Excel with zero error cells across default, changed-controls and cleared-inputs scenarios."
        ],
        "bestFor": "Anyone budgeting around a biweekly or twice-monthly paycheck — individuals, couples and households — who wants to see what each check has to cover before payday, without a bank connection or account.",
        "includes": [
          "Dashboard — six live cards (income, bills, spent, savings, left to spend, sinking funds saved), a Check A / Check B plan, a bill checklist, top spending categories and two charts",
          "Paychecks — up to 40 checks with automatic deductions, net pay, extra-to-savings and bills-covered totals",
          "Bills — a recurring monthly plan for up to 40 bills, each tagged to Check A or Check B, with paid/open tracking and per-check totals",
          "Sinking Funds — six funds with target, monthly set-aside, saved, remaining, progress and status",
          "Spending Log — 200 rows with category drop-downs, payment method and monthly filtering",
          "Monthly Summary — twelve months for any year you type, with income, bills, spending, savings, left over, savings rate and status",
          "Instructions — a plain-language setup guide and a quick start, plus a hidden Lists sheet driving every drop-down"
        ],
        "deliverables": [
          "../products-v2/paycheck-budget-tracker/paycheck-budget-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Six live cards (income, bills, spent, savings, left to spend, sinking funds saved), the Check A / Check B plan, a bill checklist, top spending categories and two charts. Pick the budget month from a drop-down."
          },
          {
            "name": "Paychecks",
            "detail": "Up to 40 checks with automatic deductions, net pay, extra-to-savings and bills-covered totals."
          },
          {
            "name": "Bills",
            "detail": "A recurring monthly plan for up to 40 bills, each tagged to Check A or Check B, with paid/open tracking and per-check totals."
          },
          {
            "name": "Sinking Funds",
            "detail": "Six funds with target, monthly set-aside, saved, remaining, progress and status."
          },
          {
            "name": "Spending Log",
            "detail": "200 rows with category drop-downs, payment method and monthly filtering."
          },
          {
            "name": "Monthly Summary",
            "detail": "Twelve months for any year you type, with income, bills, spending, savings, left over, savings rate and status."
          },
          {
            "name": "Instructions",
            "detail": "A plain-language setup guide and a quick start."
          },
          {
            "name": "Lists",
            "detail": "The hidden sheet holding every drop-down option."
          }
        ],
        "fileSize": "44 KB"
      },
      {
        "slug": "job-application-tracker",
        "title": "Job Application Tracker",
        "subtitle": "One Excel dashboard to track every application, interview, recruiter and offer — and see which follow-ups are overdue or due today.",
        "price": 7,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 46417,
        "cover": "covers/job-application-tracker.svg",
        "coverAlt": "Job Application Tracker cover — Excel workbook, $7",
        "accent": "#3a4f9e",
        "accentSoft": "#e5e9f8",
        "facts": [
          "8 sheets",
          "397 live formulas",
          "Tracks 200 roles",
          "Overdue follow-up flags"
        ],
        "description": [
          "Stop hunting through inboxes and browser tabs to remember which role needs a follow-up. This job search tracker keeps every application, interview round, recruiter and offer on one dashboard, and flags follow-ups that are overdue or due today for active roles.",
          "It arrives with a realistic 24-role sample search (Oct–Dec 2026) so every card, table and chart is alive on first open: 21 applications sent, 13 responses (62% response rate), 9 interview rounds, 1 offer, 6 follow-ups due and 3 of 10 weekly goals met. Recalculated in Microsoft Excel with zero error cells across default, changed-inputs and cleared-inputs scenarios."
        ],
        "bestFor": "Active job seekers applying to more than a handful of roles — career switchers, new graduates and anyone running a structured search who wants to remember who to follow up with and when.",
        "includes": [
          "Dashboard — six live cards (applications sent, responses, interview rounds, offers, response rate, follow-ups due), a pipeline-by-status table, a follow-ups-due-now snapshot, an insight strip and two charts (funnel and source breakdown)",
          "Applications — up to 200 roles with company, role, location, source, dates, salary range, contact, status, next action and notes, with status pills and automatic overdue/amber highlighting on active roles",
          "Interviews — up to 40 rounds with date and time, interviewer, type, prep notes, outcome and whether a thank-you was sent",
          "Recruiter Contacts — up to 30 people with contact details, last contact, follow-up date and a calculated status: Overdue, Due today, Scheduled or No date set",
          "Offers — compare up to 10 offers on base, bonus, benefits, decision date and status, with Total Cash Compensation calculated for you",
          "Weekly Goals — a 10-week view starting from any Monday you type, counting applications and interview rounds automatically from the other sheets",
          "Instructions — a five-minute start guide, sheet guide, formula explanations and a status cheat sheet, plus a hidden Lists sheet for every drop-down"
        ],
        "deliverables": [
          "../products-v2/job-application-tracker/job-application-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Six live cards (applications sent, responses, interview rounds, offers, response rate, follow-ups due), a pipeline-by-status table, a follow-ups-due-now snapshot sorted overdue first, an insight strip and two charts."
          },
          {
            "name": "Applications",
            "detail": "Up to 200 roles with company, role, location, source, date applied, salary range, contact, status, next action, next action date, follow-up date, days since applied and notes."
          },
          {
            "name": "Interviews",
            "detail": "Up to 40 rounds with date and time, interviewer, type, prep notes, outcome and whether a thank-you was sent."
          },
          {
            "name": "Recruiter Contacts",
            "detail": "Up to 30 people with contact details, last contact, follow-up date and a calculated status: Overdue, Due today, Scheduled or No date set."
          },
          {
            "name": "Offers",
            "detail": "Compare up to 10 offers on base, bonus, benefits, decision date and status; Total Cash Compensation is calculated for you."
          },
          {
            "name": "Weekly Goals",
            "detail": "A 10-week view starting from any Monday you type; applications and interview rounds are counted automatically from the other sheets."
          },
          {
            "name": "Instructions",
            "detail": "A five-minute start guide, sheet guide, formula explanations and a status cheat sheet."
          },
          {
            "name": "Lists",
            "detail": "The hidden sheet holding every drop-down option."
          }
        ],
        "fileSize": "45 KB"
      },
      {
        "slug": "short-term-rental-host-tracker",
        "title": "Short-Term Rental Host Income & Expense Tracker",
        "subtitle": "An Excel workbook for Airbnb, Vrbo and direct-booking hosts: a reservations ledger, expense log, cleaning and mileage tracker, monthly and per-property profit and loss, and a tax set-aside estimate — all formula-driven.",
        "price": 12,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx) — 8 sheets, no macros",
        "bytes": 136176,
        "cover": "covers/short-term-rental-host-tracker.svg",
        "coverAlt": "Short-Term Rental Host Income & Expense Tracker cover — Excel workbook, 8 sheets, $12",
        "accent": "#1f5f8b",
        "accentSoft": "#d9ebf6",
        "facts": [
          "8 sheets",
          "400-stay reservations log",
          "Per-property P&L",
          "2 charts"
        ],
        "description": [
          "Most host spreadsheets make you choose between a booking calendar and a bookkeeping file. This one is both: log each stay, expense and turnover once and the Monthly Summary, Annual Summary, occupancy metrics and Dashboard follow from those entries. It ships with a full year of clearly labelled sample data — 4 fictional properties, 192 stays, 83 expense lines and 100 turnovers — so every total, margin, chart and flag can be seen working before you type a real number.",
          "The Reservations sheet holds 400 formatted rows with automatic nights, gross total and net payout; Expenses and Turnovers hold 300 rows each with dropdowns for property, category and type; the Properties sheet holds your tracking year, up to 10 properties, monthly mortgage or rent allocation and four tax set-aside rates. The Dashboard shows ten headline cards, a per-property table and two real charts. Standard Excel functions only, no macros or add-ins — and a planning estimate, not tax advice."
        ],
        "bestFor": "Airbnb, Vrbo and Booking.com hosts with 1 to 10 properties who want an honest per-property profit picture, a clean deductible expense log and a rough tax set-aside without paying for a property-management suite.",
        "includes": [
          "Dashboard — ten key-number cards (gross revenue, expenses, net income, margin, nights, occupancy, ADR, RevPAR, tax set-aside, net after set-aside), a per-property table with TOTAL row and two charts",
          "Monthly Summary — 12 months plus TOTAL: income by platform (Airbnb, Vrbo, Booking.com, Direct, Other), cleaning fees collected, platform fees, mortgage/rent allocation and nine expense categories",
          "Reservations — 400 formatted rows with property and platform dropdowns, automatic nights, gross total, platform fees and net payout",
          "Expenses — 300 rows with category dropdown (Utilities, Supplies, Cleaning, Maintenance, Property taxes, Insurance, Software & marketing, HOA & licensing, Other) and payee notes",
          "Turnovers — 300 rows for cleaning time, cost, tip, round-trip miles, automatic mileage value at your rate, and stay nights covered",
          "Annual Summary — annual P&L and operating metrics per property (occupancy, ADR, RevPAR, average length of stay, share of portfolio net) plus a month-by-property grid",
          "Properties settings sheet — tracking year, up to 10 properties, monthly mortgage or rent entered once, tax set-aside rates and mileage rate",
          "Instructions sheet with a colour legend, sheet map and calculation notes; sample data for all 12 months of 2026 (fictional, clearly labelled)"
        ],
        "deliverables": [
          "../products-v2/short-term-rental-host-tracker/short-term-rental-host-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Ten key-number cards, a per-property table with a TOTAL row and two charts."
          },
          {
            "name": "Monthly Summary",
            "detail": "12 months plus TOTAL — income by platform, cleaning fees, nine expense categories, net income and margin."
          },
          {
            "name": "Reservations",
            "detail": "400 rows: property, platform, guest, check-in/out, nights, gross rent, cleaning fee, platform fees, net payout."
          },
          {
            "name": "Expenses",
            "detail": "300 rows: date, property, category, payee and amount — a deductible expense log."
          },
          {
            "name": "Turnovers",
            "detail": "300 rows: cleaning type, minutes, cost, tip, mileage value and stay nights covered."
          },
          {
            "name": "Annual Summary",
            "detail": "Annual P&L by property, operating metrics (occupancy, ADR, RevPAR) and a month-by-property net income grid."
          },
          {
            "name": "Properties",
            "detail": "Tracking year, up to 10 properties, mortgage/rent allocation, tax set-aside rates and mileage rate."
          },
          {
            "name": "Instructions",
            "detail": "Step-by-step guide, colour legend, sheet map and calculation logic."
          }
        ],
        "fileSize": "133 KB"
      },
      {
        "slug": "teacher-gradebook-tracker",
        "title": "Teacher Gradebook & Attendance Tracker",
        "subtitle": "An Excel gradebook for teachers: 30 students, 12 assignments, weighted categories and automatic letter grades, a monthly attendance grid, a missing-work tracker, parent-contact log and a one-page term dashboard with charts.",
        "price": 10,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx) — 7 sheets, no macros",
        "bytes": 71290,
        "cover": "covers/teacher-gradebook-tracker.svg",
        "coverAlt": "Teacher Gradebook & Attendance Tracker cover — Excel workbook, 7 sheets, $10",
        "accent": "#3b3a7a",
        "accentSoft": "#e3e1fb",
        "facts": [
          "7 sheets",
          "30 students × 12 assignments",
          "Monthly attendance grid",
          "2 charts"
        ],
        "description": [
          "Gradebooks live in a dozen places: a paper mark book, a printed attendance roll, sticky notes about missing homework, and an inbox of parent emails. This workbook puts them on one linked set of sheets. Enter names once on the roster, type scores and attendance marks into the white and gold cells, and the term percentage, letter grade, class averages, missing-work flags and dashboard all follow from those entries.",
          "It arrives with a complete fictional sample class — 30 invented students, 12 assignments worth 525 points, a term of scores with 11 deliberate blanks, a month of attendance, 14 missing-work rows and 12 parent-contact entries — so every total, letter grade, flag and chart can be seen working before you type a real name. Grades weights are editable and re-balance if a category is empty; attendance is a one-month calendar grid (P / A / L / E dropdowns) with per-student rates; Missing Work and Parent Contacts are 50-row logs with dropdowns and overdue flags; the Dashboard shows ten key-number cards, a grade distribution, an assignment table and two real charts. Standard Excel functions only — and it is one workbook for one class, not a school-wide system."
        ],
        "bestFor": "Secondary teachers who grade by points and weighted categories, homeroom or advisory teachers who need one class list with contacts, seat numbers and a monthly attendance sheet, tutors and homeschool co-ops teaching up to 30 students, and anyone moving off paper mark books who wants a familiar grid that does its own totals.",
        "includes": [
          "Dashboard — ten headline cards (class average, highest and lowest term %, passing rate, watch list, attendance rate, absences, missing not submitted, contacts logged, assignments), grade distribution A–F, category averages vs targets, a 12-row assignment table with flags and two charts",
          "Grades — 30 students × 12 assignments with automatic earned and possible totals, four category percentages, weighted term %, letter grade, per-assignment class average / high / low, editable weights with a 100% check and an editable F/D/C/B/A scale",
          "Attendance — a one-month calendar grid: pick any month in one cell, 31 day columns, weekday codes, greyed weekends, P/A/L/E dropdowns, absences per day and per-student present / absent / late / excused and rate",
          "Missing Work — five count cards and a 50-row log: student and assignment dropdowns, assigned / due / submitted dates, automatic days late, OVERDUE flag and status",
          "Roster & Seating — 30 student rows (ID, name, period, guardian, contact, notes, seat number) plus a seating chart for seats 1–30 that rearranges itself and flags duplicate seats",
          "Parent Contacts — five count cards and a 50-row log of emails, calls, texts and meetings with follow-up needed, follow-up date and Done?, plus amber/red overdue flags",
          "Instructions — a one-page guide: five-minute set-up, colour legend, what each sheet feeds, the rules built into the formulas and notes on starting a fresh term",
          "Sample data — 30 fictional students (example.com emails, 555-01xx numbers), 12 assignments, 349 scores, 660 attendance marks, 14 missing-work rows and 12 parent-contact rows, clearly labelled"
        ],
        "deliverables": [
          "../products-v2/teacher-gradebook-tracker/teacher-gradebook-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Ten key-number cards, grade distribution A–F, category averages vs targets, assignment table with RETEACH / WATCH / ON TRACK / STRENGTH flags and two charts."
          },
          {
            "name": "Grades",
            "detail": "30 students × 12 assignments: scores, category percentages, weighted term %, letter grade, class average / high / low, editable weights and letter scale."
          },
          {
            "name": "Attendance",
            "detail": "One-month calendar grid with a month cell, 31 days, weekday codes, P/A/L/E dropdowns and per-student and class attendance rates."
          },
          {
            "name": "Missing Work",
            "detail": "50-row log with dropdowns, days late, OVERDUE flag and five status count cards."
          },
          {
            "name": "Roster & Seating",
            "detail": "30 student rows with guardian, contact and seat number, plus a self-arranging seating chart for seats 1–30."
          },
          {
            "name": "Parent Contacts",
            "detail": "50-row log of emails, calls, texts and meetings with follow-up dates, Done? and overdue flags."
          },
          {
            "name": "Instructions",
            "detail": "Five-minute set-up, colour legend, sheet map, formula rules and notes on reusing the workbook for a new class."
          },
          {
            "name": "Sample data",
            "detail": "30 fictional students, 12 assignments (525 points), 349 scores, 660 attendance marks, 14 missing-work and 12 parent-contact rows."
          }
        ],
        "fileSize": "70 KB"
      },
      {
        "slug": "wedding-budget-tracker",
        "title": "Wedding Budget & Vendor Tracker",
        "subtitle": "Budget, vendors, payments, guests and gifts in one formula-driven Excel workbook with a dashboard that updates itself.",
        "price": 12,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 67216,
        "cover": "covers/wedding-budget-tracker.svg",
        "coverAlt": "Wedding Budget & Vendor Tracker cover — Excel workbook, $12",
        "accent": "#8c3b58",
        "accentSoft": "#f7e3e8",
        "facts": [
          "8 sheets",
          "1,249 live formulas",
          "100 payment rows",
          "Auto over-budget flags"
        ],
        "description": [
          "Most wedding spreadsheets are a budget table with a guest list bolted on. This one works like a small system: you log each payment once on the Payment Schedule, and the Budget totals, vendor balances, upcoming-payments list and Dashboard all follow from it.",
          "It arrives with a complete fictional sample wedding so you can see every flag, card and chart working before you replace anything with your own plans: 16 budget categories with estimated versus actual, vendor quotes and balances, a 100-row payment schedule with days-until counts, a 100-row guest list linked to gifts, and a thank-you tracker. Recalculated in Excel with zero error cells."
        ],
        "bestFor": "Couples (or planners) who want one calm Excel workbook for the whole wedding budget, vendor payments and guest list — without a subscription app.",
        "includes": [
          "Dashboard with budget, spent/committed, remaining and % paid cards, the next six unpaid instalments, an over-budget count and a planned-versus-actual chart",
          "Budget sheet with 16 editable categories: estimated, actual/committed, paid to date, remaining, still to pay, % used and a status flag",
          "Vendors sheet: 30 rows with contact, quote, deposit paid, balance, next due date and booking status",
          "Payment Schedule: 100 rows where balance, days until and status calculate automatically, with vendors pulled from your Vendors list",
          "Guest List: 100 rows with RSVP, meal, table, +1 and invitation-sent dropdowns, plus an automatic gift-received flag",
          "Gifts: 100 rows with value, received date, automatic follow-up date and thank-you status",
          "Hidden Lists sheet driving every dropdown, an Instructions sheet and print-ready layouts"
        ],
        "deliverables": [
          "../products-v2/wedding-budget-tracker/wedding-budget-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Budget, spent/committed, remaining and % paid; still to pay, due in the next 60 days, over-budget categories and guests confirmed; the next six unpaid instalments; a category table and a planned-versus-actual chart."
          },
          {
            "name": "Budget",
            "detail": "16 editable categories with Estimated Budget, Actual/Committed, Paid to Date, Remaining, Still to Pay, % Used, a Status flag and Notes, plus a TOTAL row and over-budget count."
          },
          {
            "name": "Vendors",
            "detail": "30 formatted rows: vendor, category dropdown, contact, quote, deposit/paid to date, balance, next due date, booking status and notes."
          },
          {
            "name": "Payment Schedule",
            "detail": "100 formatted rows: due date, vendor and category dropdowns, amount due, amount paid, and automatic balance, days until and status."
          },
          {
            "name": "Guest List",
            "detail": "100 formatted rows: guest, party, RSVP, meal, table, +1 and invitation-sent dropdowns, with an automatic gift-received flag."
          },
          {
            "name": "Gifts",
            "detail": "100 formatted rows: from, relationship, gift, value, received date, thank-you status and date sent, with an automatic follow-up date."
          },
          {
            "name": "Instructions",
            "detail": "A five-step getting-started guide, a sheet-by-sheet map and the calculation logic behind each sheet."
          },
          {
            "name": "Lists",
            "detail": "The hidden sheet behind the dropdowns: 16 categories, vendor statuses, RSVP options, meal choices, tables and Yes/No."
          }
        ],
        "fileSize": "66 KB"
      },
      {
        "slug": "etsy-seller-finance-tracker",
        "title": "Etsy Seller Finance & Order Tracker",
        "subtitle": "Log each Etsy order once and see real revenue, estimated fees, shipping, materials, net profit and margin — plus a fee and pricing calculator.",
        "price": 12,
        "category": "spreadsheets",
        "format": "Excel workbook",
        "formatLong": "Excel workbook (.xlsx)",
        "bytes": 66871,
        "cover": "covers/etsy-seller-finance-tracker.svg",
        "coverAlt": "Etsy Seller Finance & Order Tracker cover — Excel workbook, $12",
        "accent": "#c2410c",
        "accentSoft": "#fde8d7",
        "facts": [
          "8 sheets",
          "1,048 live formulas",
          "Fee & pricing calculator",
          "Monthly profit chart"
        ],
        "description": [
          "Your Etsy shop stats show sales. This workbook shows what you keep. It is built for small handmade, vintage and digital shops that want real profit per order and per product without paying for another monthly app.",
          "Enter each order once — item, quantity, gross sales, shipping collected, shipping cost and materials cost — and the workbook calculates the four fee lines, total fees, net profit and margin, then rolls everything up into a monthly dashboard, a product margin table and a quarterly tax set-aside. A separate Fee & Pricing Calculator tests any sale price. Fee, mileage and set-aside rates are editable estimates you should confirm against current Etsy and tax rates. Recalculated in Excel with zero error cells."
        ],
        "bestFor": "Etsy shop owners and handmade sellers who want to know their true profit per order and per product, and what to set aside for taxes.",
        "includes": [
          "Dashboard with revenue, Etsy fees, net profit and margin cards, five insight lines, a 12-month table and a monthly column chart",
          "Orders sheet with 100 rows: fee lines, total Etsy fees, net profit and margin calculate automatically as you type",
          "Fee & Pricing Calculator: a single-sale profit tester, five editable fee assumptions and a five-price ladder",
          "Expenses sheet with 30 operating-expense rows and a 30-row mileage log",
          "Tax Set-aside sheet with quarterly orders, revenue, fees, order costs, operating expenses, mileage, estimated pre-tax profit and set-aside",
          "Products sheet: 20 rows with gross margin, estimated Etsy fees and net profit per unit",
          "Hidden Lists sheet driving the dropdowns, an Instructions sheet and print-ready layouts"
        ],
        "deliverables": [
          "../products-v2/etsy-seller-finance-tracker/etsy-seller-finance-tracker.xlsx"
        ],
        "contentsLabel": "The sheets",
        "contents": [
          {
            "name": "Dashboard",
            "detail": "Reporting-year input, revenue/fees/net profit/margin cards, five insight lines, a 12-month table and a monthly column chart."
          },
          {
            "name": "Orders",
            "detail": "100 formatted rows: sale date, item, quantity, gross sales, shipping collected and cost, materials cost, offsite-ad flag and status — with four fee lines, total fees, net profit and margin calculated automatically."
          },
          {
            "name": "Fee & Pricing Calculator",
            "detail": "A single-sale profit tester (price, quantity, shipping, materials, offsite ad), five editable fee assumptions and a five-price ladder with break-even price."
          },
          {
            "name": "Expenses",
            "detail": "30 operating-expense rows with category dropdown and payment method, plus a 30-row mileage log with an editable mileage rate."
          },
          {
            "name": "Tax Set-aside",
            "detail": "Quarterly table of orders, revenue, Etsy fees, order costs, operating expenses, mileage deduction, estimated pre-tax profit and set-aside."
          },
          {
            "name": "Products",
            "detail": "20 formatted rows: product, SKU, status, list price, materials cost per unit, gross margin, estimated fees and net profit per unit."
          },
          {
            "name": "Instructions",
            "detail": "A five-step getting-started guide, a sheet-by-sheet map, the fee formulas and scope notes."
          },
          {
            "name": "Lists",
            "detail": "The hidden sheet behind the dropdowns: expense categories, order status, product status, payment methods and Yes/No."
          }
        ],
        "fileSize": "65 KB"
      }
    ]
  };
  const FALLBACK_LINKS = {
    "note": "Each product's checkout URL (Stripe-hosted payment link). Checkout is live: after payment Stripe shows the download link and ZIP password on its confirmation page and in the receipt email. Opened over http(s), the site reads this file directly; build-embed.mjs copies it into app.js for file:// use.",
    "links": {
      "freelance-income-tax-tracker": {
        "checkoutUrl": "https://buy.stripe.com/5kQfZi73j4R7eRSgMw3ZK02"
      },
      "home-inventory-tracker": {
        "checkoutUrl": "https://buy.stripe.com/7sYaEY3R74R739absc3ZK03"
      },
      "client-project-tracker": {
        "checkoutUrl": "https://buy.stripe.com/fZu14o9brbfvcJKao83ZK04"
      },
      "paycheck-budget-tracker": {
        "checkoutUrl": "https://buy.stripe.com/bJecN64VberH4debsc3ZK0e"
      },
      "job-application-tracker": {
        "checkoutUrl": "https://buy.stripe.com/aFa8wQdrH5Vb4de8g03ZK0f"
      },
      "short-term-rental-host-tracker": {
        "checkoutUrl": "https://buy.stripe.com/dRm6oIfzP2IZaBCbsc3ZK0m"
      },
      "teacher-gradebook-tracker": {
        "checkoutUrl": "https://buy.stripe.com/8x25kEafv6Zf9xydAk3ZK0p"
      },
      "wedding-budget-tracker": {
        "checkoutUrl": "https://buy.stripe.com/aFa4gA5Zfcjz8tufIs3ZK10"
      },
      "etsy-seller-finance-tracker": {
        "checkoutUrl": "https://buy.stripe.com/8x23cw3R70ARbFG3ZK3ZK11"
      }
    }
  };
  /* fallback:end */

  var EMBEDDED_FALLBACK = true;

  var ICON = {
    arrowRight: '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M3.5 10h12m0 0-4.6-4.6M15.5 10l-4.6 4.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowLeft: '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M16.5 10h-12m0 0 4.6-4.6M4.5 10l4.6 4.6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3 8.4 6.4 11.6 13 4.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><path d="M3.5 3.5l9 9m0-9-9 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    warn: '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false"><path d="M8 2.1 14.4 13.2H1.6L8 2.1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 6.3v3.3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="11.2" r=".95" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false"><rect x="3" y="7" width="10" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  var state = {
    store: { name: 'Solo Desk Kit', currency: 'USD', currencySymbol: '$' },
    categories: [],
    products: [],
    bySlug: {},
    linksDoc: null,
    filter: 'all',
    sources: { products: 'embedded', links: 'embedded' },
    activeSlug: null
  };

  var els = {};

  /* ------------------------------ Small helpers ----------------------------- */

  function escapeHTML(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeColor(value, fallback) {
    return (typeof value === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(value.trim())) ? value.trim() : fallback;
  }

  function price(amount) {
    var symbol = (state.store && state.store.currencySymbol) || '$';
    var n = Number(amount);
    if (!isFinite(n)) return symbol + '0';
    var text = Math.abs(n % 1) < 0.005 ? n.toFixed(0) : n.toFixed(2);
    return (n < 0 ? '-' : '') + symbol + text;
  }

  function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function isValidProductsDoc(doc) {
    if (!isObject(doc) || !Array.isArray(doc.products) || doc.products.length === 0) return false;
    if (!isObject(doc.store) || !Array.isArray(doc.categories)) return false;
    return doc.products.every(function (p) {
      return isObject(p) && typeof p.slug === 'string' && p.slug.length > 0 && typeof p.title === 'string' &&
        typeof p.price === 'number' && Array.isArray(p.includes) && Array.isArray(p.deliverables);
    });
  }

  function isValidLinksDoc(doc) {
    return isObject(doc) && isObject(doc.links);
  }

  function categoryLabel(id) {
    for (var i = 0; i < state.categories.length; i++) {
      if (state.categories[i].id === id) return state.categories[i].label;
    }
    return id;
  }

  /* ------------------------------- Data loading ----------------------------- */

  async function loadData() {
    var productsDoc = FALLBACK_PRODUCTS;
    var linksDoc = FALLBACK_LINKS;
    var sources = { products: 'embedded copy', links: 'embedded copy' };

    // Over http(s) the JSON files are the source of truth, so edits go live on reload.
    // Over file:// browsers refuse fetch() for local files, so the embedded copies are used.
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        var pRes = await fetch('products.json', { cache: 'no-store' });
        if (pRes.ok) {
          var pJson = await pRes.json();
          if (isValidProductsDoc(pJson)) { productsDoc = pJson; sources.products = 'products.json'; }
          else console.warn('[storefront] products.json has an unexpected shape — using the embedded copy.');
        }
      } catch (err) {
        console.warn('[storefront] Could not read products.json — using the embedded copy.', err);
      }
      try {
        var lRes = await fetch('links.json', { cache: 'no-store' });
        if (lRes.ok) {
          var lJson = await lRes.json();
          if (isValidLinksDoc(lJson)) { linksDoc = lJson; sources.links = 'links.json'; }
          else console.warn('[storefront] links.json has an unexpected shape — using the embedded copy.');
        }
      } catch (err) {
        console.warn('[storefront] Could not read links.json — using the embedded copy.', err);
      }
    }
    return { productsDoc: productsDoc, linksDoc: linksDoc, sources: sources };
  }

  function applyData(data) {
    var doc = data.productsDoc;
    state.store = Object.assign({ name: 'Solo Desk Kit', currency: 'USD', currencySymbol: '$' }, doc.store);
    state.categories = Array.isArray(doc.categories) ? doc.categories : [];
    state.products = doc.products.slice();
    state.bySlug = {};
    state.products.forEach(function (p) { state.bySlug[p.slug] = p; });
    state.linksDoc = data.linksDoc;
    state.sources = data.sources;
  }

  /* -------------------------------- Checkout -------------------------------- */

  // Returns { configured, href, reason }. Only absolute http(s) URLs are ever used as an href.
  function checkoutStateFor(slug) {
    var doc = state.linksDoc;
    var links = (doc && doc.links) || {};
    var entry = links[slug];
    var raw = '';
    if (isObject(entry) && typeof entry.checkoutUrl === 'string') raw = entry.checkoutUrl.trim();
    else if (typeof entry === 'string') raw = entry.trim();

    if (!raw) return { configured: false, href: '', reason: 'empty' };

    var href = '';
    if (/^https?:\/\//i.test(raw)) {
      try {
        var parsed = new URL(raw);
        if (parsed.protocol === 'https:' || parsed.protocol === 'http:') href = parsed.href;
      } catch (err) { href = ''; }
    }
    if (!href) {
      console.warn('[storefront] checkoutUrl for "' + slug + '" is not an http(s) URL — showing the not-configured state instead.');
      return { configured: false, href: '', reason: 'invalid' };
    }
    return { configured: true, href: href, reason: 'ok' };
  }

  /* --------------------------------- Render --------------------------------- */

  function renderFilters() {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    var chips = [{ id: 'all', label: 'All products', count: singles.length }];
    state.categories.forEach(function (cat) {
      if (cat.id === 'bundle') return;
      var count = singles.filter(function (p) { return p.category === cat.id; }).length;
      if (count > 0) chips.push({ id: cat.id, label: cat.label, count: count });
    });
    els.filters.innerHTML = chips.map(function (chip) {
      return '<button type="button" class="chip" data-filter="' + escapeHTML(chip.id) + '" aria-pressed="' + (chip.id === state.filter ? 'true' : 'false') + '">' +
        escapeHTML(chip.label) + ' <span class="chip__count" aria-hidden="true">' + chip.count + '</span></button>';
    }).join('');
  }

  function cardHTML(p) {
    var accent = safeColor(p.accent, '#141714');
    var soft = safeColor(p.accentSoft, '#ece8de');
    var href = '#product/' + encodeURIComponent(p.slug);
    return '<article class="card" data-slug="' + escapeHTML(p.slug) + '" data-category="' + escapeHTML(p.category) + '" style="--accent:' + accent + ';--accent-soft:' + soft + '">' +
      '<div class="card__media" data-fallback="' + escapeHTML(p.title) + '">' +
        '<img src="' + escapeHTML(p.cover) + '" alt="' + escapeHTML(p.coverAlt || (p.title + ' cover')) + '" width="1280" height="720" loading="lazy" decoding="async">' +
        '<span class="card__tag">' + escapeHTML(categoryLabel(p.category)) + '</span>' +
      '</div>' +
      '<div class="card__body">' +
        '<h3 class="card__title">' + escapeHTML(p.title) + '</h3>' +
        '<p class="card__sub">' + escapeHTML(p.subtitle) + '</p>' +
        '<div class="card__foot">' +
          '<div>' +
            '<p class="card__price">' + escapeHTML(price(p.price)) + ' <small>' + escapeHTML(state.store.currency) + '</small></p>' +
            '<span class="card__format">' + escapeHTML(p.format) + '</span>' +
          '</div>' +
          '<span class="card__go" aria-hidden="true">View ' + ICON.arrowRight + '</span>' +
        '</div>' +
      '</div>' +
      '<a class="card__hit" href="' + href + '" aria-label="View details for ' + escapeHTML(p.title) + ', ' + escapeHTML(price(p.price)) + '"></a>' +
    '</article>';
  }

  function renderGrid() {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    if (singles.length === 0) {
      els.grid.innerHTML = '';
      els['grid-fallback'].hidden = false;
      els['grid-fallback'].textContent = 'No products found. Add products to products.json to see them here.';
      return;
    }
    els['grid-fallback'].hidden = true;
    els.grid.innerHTML = singles.map(cardHTML).join('');
  }

  function applyFilter(filterId, announce) {
    var singles = state.products.filter(function (p) { return !p.isBundle; });
    var known = filterId === 'all' || singles.some(function (p) { return p.category === filterId; });
    state.filter = known ? filterId : 'all';

    Array.prototype.forEach.call(els.filters.querySelectorAll('.chip'), function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-filter') === state.filter ? 'true' : 'false');
    });

    var shown = 0;
    Array.prototype.forEach.call(els.grid.querySelectorAll('.card'), function (card) {
      var match = state.filter === 'all' || card.getAttribute('data-category') === state.filter;
      card.hidden = !match;
      if (match) shown++;
    });

    var text;
    if (state.filter === 'all') text = 'Showing all ' + shown + ' products';
    else text = 'Showing ' + shown + ' of ' + singles.length + ' products in ' + categoryLabel(state.filter);
    els.results.innerHTML = '<strong>' + escapeHTML(text) + '</strong>';
    if (announce) els.results.setAttribute('data-announce', String(Date.now()));
  }

  function renderBundle() {
    var bundle = state.products.filter(function (p) { return p.isBundle; })[0];
    if (!bundle || !Array.isArray(bundle.includesSlugs)) { els['bundle-list'].innerHTML = ''; return; }
    els['bundle-list'].innerHTML = bundle.includesSlugs.map(function (slug) {
      var p = state.bySlug[slug];
      if (!p) return '';
      return '<li class="bundle__item"><a href="#product/' + encodeURIComponent(p.slug) + '">' + ICON.check +
        '<span class="bundle__item-name">' + escapeHTML(p.title) + '</span>' +
        '<span class="bundle__item-price">' + escapeHTML(price(p.price)) + '</span></a></li>';
    }).join('');
  }

  function renderFooter() {
    var list = els['footer-products'] && els['footer-products'].querySelector('ul');
    if (!list) return;
    list.innerHTML = state.products.map(function (p) {
      return '<li><a href="#product/' + encodeURIComponent(p.slug) + '">' + escapeHTML(p.title) +
        ' <span class="footer__price">' + escapeHTML(price(p.price)) + '</span></a></li>';
    }).join('');
  }

  function pendingStateHTML() {
    return '<div class="checkout-pending" role="status" data-checkout-state="pending">' +
      '<span class="checkout-pending__icon" aria-hidden="true">' + ICON.warn + '</span>' +
      '<div><strong>Checkout link not configured yet</strong>' +
      '<span>This product is not available to purchase yet, so no payment can be taken. Please check back soon.</span></div>' +
    '</div>';
  }

  function buyAreaHTML(p, checkout) {
    if (checkout.configured) {
      return '<a class="btn btn--dark btn--lg btn--block" data-buy data-slug="' + escapeHTML(p.slug) + '" href="' + escapeHTML(checkout.href) + '" target="_blank" rel="noopener noreferrer">Buy now — ' + escapeHTML(price(p.price)) + ' ' + ICON.arrowRight + '</a>';
    }
    return pendingStateHTML();
  }

  function modalHTML(p) {
    var isBundle = !!p.isBundle;
    var checkout = checkoutStateFor(p.slug);
    var accent = safeColor(p.accent, '#141714');
    var soft = safeColor(p.accentSoft, '#ece8de');
    var wasPrice = (typeof p.compareAt === 'number' && p.compareAt > p.price) ? p.compareAt : null;
    var save = wasPrice ? wasPrice - p.price : 0;
    var savePct = wasPrice ? Math.round((save / wasPrice) * 100) : 0;
    var bundle = state.products.filter(function (x) { return x.isBundle; })[0];

    var html = '';

    html += '<div class="modal__bar">' +
      '<p class="modal__crumb">Solo Desk Kit <span aria-hidden="true">/</span> <span>' + escapeHTML(isBundle ? 'Bundle' : categoryLabel(p.category)) + '</span></p>' +
      '<button type="button" class="modal__close" data-close aria-label="Close product details">' + ICON.close + '<span>Close</span><kbd>Esc</kbd></button>' +
    '</div>';

    html += '<div class="modal__grid">';

    /* ---------- Left column: cover, file facts, deliverables, contents ---------- */
    html += '<div class="modal__aside">';
    html += '<figure class="modal__cover" data-fallback="' + escapeHTML(p.title) + '"><img src="' + escapeHTML(p.cover) + '" alt="' + escapeHTML(p.coverAlt || (p.title + ' cover')) + '" width="1280" height="720" decoding="async"></figure>';

    html += '<section aria-labelledby="modal-files-title">' +
      '<h3 class="modal__block-title" id="modal-files-title">File details</h3>' +
      '<dl class="filefacts">' +
        '<div><dt>Format</dt><dd>' + escapeHTML(p.formatLong || p.format) + '</dd></div>' +
        '<div><dt>File size</dt><dd>' + escapeHTML(p.fileSize || '') + '</dd></div>' +
        '<div><dt>' + (isBundle ? 'Files in bundle' : 'Deliverable') + '</dt><dd>' + p.deliverables.length + (p.deliverables.length === 1 ? ' file' : ' files') + '</dd></div>' +
        '<div><dt>Delivery</dt><dd>Digital download</dd></div>' +
      '</dl>' +
    '</section>';

    html += '<section aria-labelledby="modal-paths-title">' +
      '<h3 class="modal__block-title" id="modal-paths-title">' + (isBundle ? 'Deliverable paths (all 7 files)' : 'Deliverable path') + '</h3>' +
      '<ul class="pathlist">' + p.deliverables.map(function (path, index) {
        var badge = p.deliverables.length > 1 ? '<span class="pathlist__badge" aria-hidden="true">' + (index + 1) + '</span>' : '';
        return '<li>' + badge + '<code>' + escapeHTML(path) + '</code></li>';
      }).join('') + '</ul>' +
      '<p class="pathnote">File location relative to the storefront folder (' + escapeHTML(state.store.name) + '/).</p>' +
    '</section>';

    if (p.contentsLabel && Array.isArray(p.contents) && p.contents.length > 0) {
      html += '<section aria-labelledby="modal-contents-title">' +
        '<h3 class="modal__block-title" id="modal-contents-title">' + escapeHTML(p.contentsLabel) + '</h3>' +
        '<ul class="contentslist">' + p.contents.map(function (item) {
          return '<li><strong>' + escapeHTML(item.name) + '</strong><span>' + escapeHTML(item.detail) + '</span></li>';
        }).join('') + '</ul>' +
      '</section>';
    }
    html += '</div>';

    /* ---------- Right column: title, description, included, buy box ---------- */
    html += '<div class="modal__main">';

    html += '<div class="modal__kicker">' +
      (p.badge ? '<span class="pill pill--amber">' + escapeHTML(p.badge) + '</span>' : '') +
      '<span class="pill pill--accent">' + escapeHTML(isBundle ? 'All 7 products' : categoryLabel(p.category)) + '</span>' +
      '<span class="pill">' + escapeHTML(p.format) + '</span>' +
    '</div>';

    html += '<h2 class="modal__title" id="modal-title">' + escapeHTML(p.title) + '</h2>';
    html += '<p class="modal__lede">' + escapeHTML(p.subtitle) + '</p>';

    html += '<div class="modal__desc">' + (p.description || []).map(function (para) { return '<p>' + escapeHTML(para) + '</p>'; }).join('') + '</div>';

    if (Array.isArray(p.facts) && p.facts.length > 0) {
      html += '<ul class="factrow" aria-label="At a glance">' + p.facts.map(function (fact) { return '<li class="fact">' + escapeHTML(fact) + '</li>'; }).join('') + '</ul>';
    }

    if (p.bestFor) {
      html += '<p class="bestfor"><strong>Who it is for</strong>' + escapeHTML(p.bestFor) + '</p>';
    }

    html += '<section class="modal__section" aria-labelledby="modal-includes-title">' +
      '<h3 class="modal__h3" id="modal-includes-title">What is included</h3>' +
      '<ul class="checklist">' + (p.includes || []).map(function (item) { return '<li>' + escapeHTML(item) + '</li>'; }).join('') + '</ul>' +
    '</section>';

    if (isBundle && Array.isArray(p.includesSlugs) && p.includesSlugs.length > 0) {
      html += '<section class="modal__section" aria-labelledby="modal-routine-title">' +
        '<h3 class="modal__h3" id="modal-routine-title">Open any product in the bundle</h3>' +
        '<div class="routine">' + p.includesSlugs.map(function (slug) {
          var item = state.bySlug[slug];
          if (!item) return '';
          return '<a href="#product/' + encodeURIComponent(item.slug) + '" data-switch-product="' + escapeHTML(item.slug) + '">' +
            '<img src="' + escapeHTML(item.cover) + '" alt="" width="1280" height="720" loading="lazy" decoding="async">' +
            '<span><b>' + escapeHTML(item.title) + '</b><small>' + escapeHTML(item.format) + ' · ' + escapeHTML(price(item.price)) + '</small></span></a>';
        }).join('') + '</div>' +
      '</section>';
    }

    if (p.licenseNote) {
      html += '<p class="bestfor"><strong>Licence</strong>' + escapeHTML(p.licenseNote.replace(/^Licence:\s*/i, '')) + '</p>';
    }

    /* Buy box */
    html += '<div class="buybox" data-buybox data-slug="' + escapeHTML(p.slug) + '">';
    html += '<div class="buybox__row">' +
      '<p class="buybox__price"><strong>' + escapeHTML(price(p.price)) + '</strong>' +
        (wasPrice ? '<span class="was">Separately <s>' + escapeHTML(price(wasPrice)) + '</s></span>' : '') +
      '</p>' +
      (wasPrice ? '<span class="buybox__save">Save ' + escapeHTML(price(save)) + ' · ' + savePct + '%</span>' : '') +
    '</div>';
    html += '<div data-buy-area>' + buyAreaHTML(p, checkout) + '</div>';
    if (checkout.configured) {
      html += '<p class="buybox__note">Checkout opens in a new tab and is handled by the payment provider. One-time payment in ' + escapeHTML(state.store.currency) + '.</p>' +
        '<ul class="buybox__trust" role="list"><li>Instant digital download</li><li>One-time payment</li><li>No subscription</li></ul>';
    } else {
      html += '<p class="buybox__note">One-time payment in ' + escapeHTML(state.store.currency) + ' when available. No subscription.</p>';
    }
    if (!isBundle && bundle) {
      html += '<p class="buybox__link" style="margin-top:14px">Or get this and the other six products in the ' +
        '<button type="button" class="buybox__inline-link" data-open-bundle="' + escapeHTML(bundle.slug) + '">Everything Bundle — ' + escapeHTML(price(bundle.price)) + '</button>.</p>';
    }
    html += '</div>';

    html += '</div>'; /* /modal__main */
    html += '</div>'; /* /modal__grid */
    return html;
  }

  function renderModal(slug) {
    var p = state.bySlug[slug];
    if (!p) return false;
    state.activeSlug = slug;
    els['modal-panel'].innerHTML = modalHTML(p);
    els['modal-panel'].setAttribute('style', '--accent:' + safeColor(p.accent, '#141714') + ';--accent-soft:' + safeColor(p.accentSoft, '#ece8de'));
    els.dialog.setAttribute('aria-label', p.title + ' — product details');
    return true;
  }

  /* --------------------------- Modal open / close --------------------------- */

  function slugFromHash(hash) {
    var match = /^#product\/([^/?#]+)\/?$/.exec(hash || '');
    if (!match) return null;
    var slug = match[1];
    try { slug = decodeURIComponent(slug); } catch (err) { /* keep raw */ }
    return Object.prototype.hasOwnProperty.call(state.bySlug, slug) ? slug : null;
  }

  function writeHash(hash) {
    try {
      history.pushState(null, '', hash);
    } catch (err) {
      location.hash = hash; /* older file:// environments */
    }
  }

  function clearHash() {
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (err) {
      location.hash = '';
    }
  }

  function openProduct(slug, options) {
    options = options || {};
    var p = state.bySlug[slug];
    if (!p || !els.dialog) return;

    var wasOpen = els.dialog.open;
    if (!renderModal(slug)) return;

    if (!els.dialog.open) {
      if (typeof els.dialog.showModal === 'function') els.dialog.showModal();
      else els.dialog.setAttribute('open', '');
      document.documentElement.classList.add('modal-open');
    }
    if (options.pushHistory !== false) writeHash('#product/' + encodeURIComponent(slug));

    if (wasOpen) {
      var closeBtn = els.dialog.querySelector('[data-close]');
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
    els.dialog.scrollTop = 0;
  }

  function closeModal() {
    if (!els.dialog.open) return;
    if (typeof els.dialog.close === 'function') els.dialog.close();
    else { els.dialog.removeAttribute('open'); onDialogClosed(); }
  }

  function onDialogClosed() {
    state.activeSlug = null;
    document.documentElement.classList.remove('modal-open');
    if (slugFromHash(location.hash) !== null) clearHash();
  }

  function routeFromHash() {
    var slug = slugFromHash(location.hash);
    if (slug) {
      if (!els.dialog.open || state.activeSlug !== slug) openProduct(slug, { pushHistory: false });
    } else if (els.dialog.open) {
      closeModal();
    }
  }

  /* ------------------------------ Event wiring ------------------------------ */

  /* ---------- Cover image fallback: keeps cards tidy if a cover file fails to load ---------- */
  function markCoverMissing(img) {
    if (!img || img.tagName !== 'IMG' || img.getAttribute('data-missing') === 'true') return;
    if (!img.closest('.card__media, .modal__cover, .bundle__cover, .hero__shot')) return;
    img.setAttribute('data-missing', 'true');
    img.style.display = 'none';
    var holder = img.parentElement;
    if (holder && holder.matches('.card__media, .modal__cover, .bundle__cover')) {
      holder.classList.add('is-missing');
      if (!holder.getAttribute('data-fallback')) holder.setAttribute('data-fallback', img.getAttribute('alt') || 'Cover image');
    }
  }

  function scanBrokenCovers() {
    Array.prototype.forEach.call(document.images, function (img) {
      if (img.getAttribute('loading') === 'lazy') return;
      if (img.complete && img.naturalWidth === 0 && (img.getAttribute('src') || '').length > 0) markCoverMissing(img);
    });
  }

  document.addEventListener('error', function (ev) { markCoverMissing(ev.target); }, true);

  function wireEvents() {
    // Category filter chips (rendered by renderFilters, so delegate on the container).
    els.filters.addEventListener('click', function (event) {
      var chip = event.target.closest ? event.target.closest('.chip') : null;
      if (!chip) return;
      applyFilter(chip.getAttribute('data-filter'), true);
    });

    // Header shadow once the page scrolls.
    var onScroll = function () {
      els.header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Modal: close button, bundle shortcut, clicking the backdrop, native cancel (Esc).
    els.dialog.addEventListener('click', function (event) {
      var target = event.target;
      if (target.closest && target.closest('[data-close]')) { closeModal(); return; }
      var bundleBtn = target.closest ? target.closest('[data-open-bundle]') : null;
      if (bundleBtn) { openProduct(bundleBtn.getAttribute('data-open-bundle')); return; }
      if (target === els.dialog) closeModal(); // backdrop click (content sits inside .modal__panel)
    });
    els.dialog.addEventListener('close', onDialogClosed);
    els.dialog.addEventListener('cancel', function () {
      // Native Esc handling closes the dialog; the 'close' event then clears the hash.
    });

    // Back / forward buttons and in-page #product/<slug> links.
    window.addEventListener('hashchange', routeFromHash);
    window.addEventListener('popstate', routeFromHash);
  }

  /* ---------------------------------- Boot ---------------------------------- */

  async function init() {
    els.header = document.getElementById('site-header');
    els.filters = document.getElementById('filters');
    els.results = document.getElementById('results');
    els.grid = document.getElementById('product-grid');
    els['grid-fallback'] = document.getElementById('grid-fallback');
    els['bundle-list'] = document.getElementById('bundle-list');
    els['footer-products'] = document.getElementById('footer-products');
    els.dialog = document.getElementById('product-dialog');
    els['modal-panel'] = document.getElementById('modal-panel');

    if (!els.grid || !els.filters || !els.results || !els.dialog) return;

    wireEvents();
    scanBrokenCovers();

    var data = await loadData();
    applyData(data);
    EMBEDDED_FALLBACK = data.sources.products === 'embedded copy' && data.sources.links === 'embedded copy';

    renderFilters();
    renderGrid();
    applyFilter('all', false);
    renderBundle();
    renderFooter();
    routeFromHash();

    document.documentElement.setAttribute('data-store-ready', 'true');
    document.documentElement.setAttribute('data-products-source', data.sources.products);
    document.documentElement.setAttribute('data-links-source', data.sources.links);

    // Small read-only handle for debugging and automated checks.
    window.__storefront = {
      get sources() { return Object.assign({}, state.sources); },
      get products() { return state.products; },
      get filter() { return state.filter; },
      get activeSlug() { return state.activeSlug; },
      checkoutStateFor: checkoutStateFor,
      openProduct: openProduct,
      closeModal: closeModal
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
