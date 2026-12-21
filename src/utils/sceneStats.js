import scenesData from '../data/scenes.json';
import claimsData from '../data/claims.json';

export function getSceneStats() {
  const all = scenesData.scenes;
  const claims = claimsData.claims || {};
  const doneAll = all.filter((s) => s.status === 'done');
  const doneReg = doneAll.filter((s) => !s.supplement);
  const supplements = doneAll.filter((s) => s.supplement);
  const open = all.filter((s) => s.status === 'open');
  const claimed = open.filter((s) => claims[s.id]);
  const doneTotal = doneAll.length;
  const doneRegCount = doneReg.length;
  const suppCount = supplements.length;
  const openCount = open.length;
  const claimedCount = claimed.length;
  const openLeft = openCount - claimedCount;
  const totalReg = doneRegCount + openCount;
  const totalAll = all.length;
  const pctReg = totalReg > 0 ? Math.round((doneRegCount / totalReg) * 100) : 0;
  const done3d = doneAll.filter((s) => s.model3d).length;
  const complete = openCount === 0;

  return {
    doneTotal,
    doneReg: doneRegCount,
    suppCount,
    openCount,
    claimedCount,
    openLeft,
    totalReg,
    totalAll,
    pctReg,
    done3d,
    complete,
  };
}
