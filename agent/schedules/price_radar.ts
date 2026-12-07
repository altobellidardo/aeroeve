import { defineSchedule } from "eve/schedules";

export default defineSchedule({
  cron: "0 */6 * * *",
  timezone: "UTC",
  content:
    "Run the scheduled AeroEve Flight Price Radar sweep: check default tracked routes (EZE->MAD, MAD->NRT, EZE->GIG) using search_flights, identify any route that is currently a 'steal' or 'good' deal (>10% below 14-day average), and summarize the top deal alert.",
});
