/** 30 December 2026 to the end of 10 January 2027, Nairobi time. */
const FROM = Date.parse("2026-12-30T00:00:00+03:00");
const UNTIL = Date.parse("2027-01-11T00:00:00+03:00");

/** Set once a visitor has been through the surprise, for this visit only. */
export const SEEN = "ny27-seen";
export const ENTER = "ny27:enter";

/** Preview builds, and local ones with SHOW_NEW_YEAR=1, are always in season.
    Read on the server only. */
export const FORCED = process.env.VERCEL_ENV === "preview" || process.env.SHOW_NEW_YEAR === "1";

export const inSeason = (forced: boolean) => forced || (Date.now() >= FROM && Date.now() < UNTIL);

/** Runs before first paint. The surprise stays hidden unless this opens it:
    a fresh visit to the home page, in season. Without JavaScript the site
    simply shows as normal. */
export const NEW_YEAR_GATE = `try{if(location.pathname==='/'&&!location.hash&&(${FORCED}||(Date.now()>=${FROM}&&Date.now()<${UNTIL}))&&!sessionStorage.getItem('${SEEN}'))document.documentElement.dataset.ny='open'}catch(e){}`;
