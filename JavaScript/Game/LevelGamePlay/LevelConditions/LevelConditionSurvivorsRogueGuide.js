"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionOnSurvivorsRogueWeaponDetailTabViewShow = exports.LevelConditionCheckSurvivorRogueHasWeaponBond = exports.LevelConditionCheckSurvivorRogueTalentCanUnlock = exports.LevelConditionOnSurvivorsRoguePopViewRefresh = exports.LevelConditionOnSurvivorsRogueComboBuffShow = exports.LevelConditionOnSurvivorsRogueEndlessToggleShow = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionOnSurvivorsRogueEndlessToggleShow extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, o, ...r)
    {

        var [r] = r;
        return r
    }
}
exports.LevelConditionOnSurvivorsRogueEndlessToggleShow = LevelConditionOnSurvivorsRogueEndlessToggleShow;
class LevelConditionOnSurvivorsRogueComboBuffShow extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, o, ...r)
    {

        var [r] = r;
        return r
    }
}
exports.LevelConditionOnSurvivorsRogueComboBuffShow = LevelConditionOnSurvivorsRogueComboBuffShow;
class LevelConditionOnSurvivorsRoguePopViewRefresh extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, o, ...r)
    {

        var [r] = r;
        n = Number(e.LimitParams.get("Type"));
        e = Number(e.LimitParams.get("LevelId"));
        s = ModelManager_1.ModelManager.SurvivorsRogueModel.CurLevelId;
        return r === n && (!e || e === s)
    }
}
exports.LevelConditionOnSurvivorsRoguePopViewRefresh = LevelConditionOnSurvivorsRoguePopViewRefresh;
class LevelConditionCheckSurvivorRogueTalentCanUnlock extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, o)
    {

        return ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData?.GetTalentTreeRed() ?? !1
    }
}
exports.LevelConditionCheckSurvivorRogueTalentCanUnlock = LevelConditionCheckSurvivorRogueTalentCanUnlock;
class LevelConditionCheckSurvivorRogueHasWeaponBond extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, o)
    {

        return ModelManager_1.ModelManager.SurvivorsRogueModel.GainData.GetWeaponGridDataList().some(e => e.BondPosition)
    }
}
exports.LevelConditionCheckSurvivorRogueHasWeaponBond = LevelConditionCheckSurvivorRogueHasWeaponBond;
class LevelConditionOnSurvivorsRogueWeaponDetailTabViewShow extends LevelGeneralBase_1.LevelConditionBase
{

    Check(e, o, ...r)
    {

        var [r] = r;
        return r
    }
}
exports.LevelConditionOnSurvivorsRogueWeaponDetailTabViewShow = LevelConditionOnSurvivorsRogueWeaponDetailTabViewShow;
//# sourceMappingURL=LevelConditionSurvivorsRogueGuide.js.map
