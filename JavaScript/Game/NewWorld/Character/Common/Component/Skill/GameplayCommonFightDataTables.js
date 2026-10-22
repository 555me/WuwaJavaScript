"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.getGameplayCommonHitEffectDataTable = exports.getGameplayCommonBulletDataTable = exports.getGameplayCommonSkillInfoTable = exports.setGameplayCommonFightDataTables = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
let gameplayCommonFightDataTables = void 0;

function setGameplayCommonFightDataTables(a)
{
    gameplayCommonFightDataTables = a
}

function getGameplayCommonSkillInfoTable(a)
{
    if (a === Protocol_1.Aki.Protocol.kks.zAS) return gameplayCommonFightDataTables?.RoleSkillDataTable
}

function getGameplayCommonBulletDataTable()
{
    return gameplayCommonFightDataTables?.BulletDataTable
}

function getGameplayCommonHitEffectDataTable()
{
    return gameplayCommonFightDataTables?.HitEffectDataTable
}
exports.setGameplayCommonFightDataTables = setGameplayCommonFightDataTables;
exports.getGameplayCommonSkillInfoTable = getGameplayCommonSkillInfoTable;
exports.getGameplayCommonBulletDataTable = getGameplayCommonBulletDataTable;
exports.getGameplayCommonHitEffectDataTable = getGameplayCommonHitEffectDataTable;
//# sourceMappingURL=GameplayCommonFightDataTables.js.map
