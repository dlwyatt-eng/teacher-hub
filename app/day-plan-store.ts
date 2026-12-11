import december11 from '../content/day-plans/day-2026-12-11.json';
import december10 from '../content/day-plans/day-2026-12-10.json';
import december04 from '../content/day-plans/day-2026-12-04.json';
import december03 from '../content/day-plans/day-2026-12-03.json';
import november18 from '../content/day-plans/day-2026-11-18.json';
import november17 from '../content/day-plans/day-2026-11-17.json';
import november16 from '../content/day-plans/day-2026-11-16.json';
import november09 from '../content/day-plans/day-2026-11-09.json';
import november10 from '../content/day-plans/day-2026-11-10.json';
import november12 from '../content/day-plans/day-2026-11-12.json';
import november13 from '../content/day-plans/day-2026-11-13.json';
import november03 from '../content/day-plans/day-2026-11-03.json';
import november02 from '../content/day-plans/day-2026-11-02.json';
import october30 from '../content/day-plans/day-2026-10-30.json';
import october29 from '../content/day-plans/day-2026-10-29.json';
import october28 from '../content/day-plans/day-2026-10-28.json';
import october27 from '../content/day-plans/day-2026-10-27.json';
import october26 from '../content/day-plans/day-2026-10-26.json';
import october22 from '../content/day-plans/day-2026-10-22.json';
import october21 from '../content/day-plans/day-2026-10-21.json';
import october20 from '../content/day-plans/day-2026-10-20.json';
import october19 from '../content/day-plans/day-2026-10-19.json';
import october05 from '../content/day-plans/day-2026-10-05.json';
import october06 from '../content/day-plans/day-2026-10-06.json';
import october07 from '../content/day-plans/day-2026-10-07.json';
import october08 from '../content/day-plans/day-2026-10-08.json';
import october09 from '../content/day-plans/day-2026-10-09.json';
import october13 from '../content/day-plans/day-2026-10-13.json';
import october14 from '../content/day-plans/day-2026-10-14.json';
import october15 from '../content/day-plans/day-2026-10-15.json';
import october16 from '../content/day-plans/day-2026-10-16.json';
import octoberFriday from '../content/day-plans/day-2026-10-02.json';
import octoberThursday from '../content/day-plans/day-2026-10-01.json';
import septemberTuesday from '../content/day-plans/day-2026-09-29.json';
import septemberMonday from '../content/day-plans/day-2026-09-28.json';
import thursdayDay from '../content/day-plans/day-2026-09-24.json';
import wednesdayDay from '../content/day-plans/day-2026-09-23.json';
import tuesdayDay from '../content/day-plans/day-2026-09-22.json';
import mondayDay from '../content/day-plans/day-2026-09-21.json';
import thirdDay from '../content/day-plans/day-2026-09-18.json';
import secondDay from '../content/day-plans/second-full-day.json';
import flexibleFirstDay from '../content/day-plans/first-full-day-flexible.json';
import firstDay from '../content/day-plans/first-full-day.json';
import {parseDayPlan,readDayRevisions,type DayPlan} from './day-plan-storage';
export * from './day-plan-storage';
export const publishedDayPlans:DayPlan[]=[thursdayDay,octoberFriday,octoberThursday,septemberTuesday,septemberMonday,wednesdayDay,tuesdayDay,mondayDay,thirdDay,secondDay,flexibleFirstDay,firstDay,october05,october06,october07,october08,october09,october13,october14,october15,october16,october19,october20,october21,october22,october26,october27,october28,october29,october30,november02,november03,november09,november10,november12,november13,november16,november17,november18,december03,december04,december10,december11].map(plan=>{const clean=parseDayPlan(plan);if(!clean)throw new Error('Invalid published day plan');return clean;});
// Explicit teacher-approved active plan. Advance this only after approval, never to the latest tentative draft.
export const DEFAULT_DAY_PLAN_ID=october19.id;
export function listDayPlans():DayPlan[]{
 const plans=new Map(publishedDayPlans.map(p=>[p.id,p]));
 // Reading must not break the published classroom when browser storage is blocked or damaged.
 // Writes still use strict readDayRevisions and cannot overwrite an unreadable archive.
 try { for(const r of readDayRevisions())plans.set(r.plan.id,r.plan); } catch { /* Keep published plans available. */ }
 return [...plans.values()].sort((a,b)=>b.date.localeCompare(a.date));
}
export function dayPlanForDate(date:string):DayPlan|undefined{const matches=listDayPlans().filter(p=>p.date===date);return matches.find(p=>!p.id.startsWith("week-day-"))??matches[0];}
