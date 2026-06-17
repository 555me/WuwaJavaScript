"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuickHackUtil = void 0;
const QuickHackDefine_1 = require("./QuickHackDefine");
QuickHackFixRamManager_1 = require("./RamManager/QuickHackFixRamManager");
QuickHackFormationAttributeRamManager_1 = require("./RamManager/QuickHackFormationAttributeRamManager");
QuickHackAimTargetSelector_1 = require("./TargetSelector/QuickHackAimTargetSelector");
QuickHackMonsterOnScreenTargetSelector_1 = require("./TargetSelector/QuickHackMonsterOnScreenTargetSelector");
QuickHackSceneItemOnScreenTargetSelector_1 = require("./TargetSelector/QuickHackSceneItemOnScreenTargetSelector");
QuickHackAbsoluteTimeStopManager_1 = require("./TimeScale/QuickHackAbsoluteTimeStopManager");
QuickHackWorldTimeDilationManager_1 = require("./TimeScale/QuickHackWorldTimeDilationManager");
class QuickHackUtil
{

    static GetFailTextIdByCondition(e)
    {

        var a = QuickHackDefine_1.QUICK_HACK_CONDITION_FAIL_TEXT;
        if (!e) return a;
        switch (e)
        {

            case "CheckTargetTypeMatch":
                return QuickHackDefine_1.QUICK_HACK_TARGET_NOT_MATCH_TEXT;
            case "CheckRamEnough":
                return QuickHackDefine_1.QUICK_HACK_RAM_NOT_ENOUGH_TEXT;
            case "CheckUsageCountEnough":
                return QuickHackDefine_1.QUICK_HACK_USAGE_COUNT_NOT_ENOUGH_TEXT;
            case "CheckAnyMonsterTypeMatch":
                return QuickHackDefine_1.QUICK_HACK_MONSTER_NOT_MATCH_TEXT;
            case "CheckAnySceneItemCanHack":
            case "CheckAnyTargetNotBeenUsedSkill":
                return QuickHackDefine_1.QUICK_HACK_TARGET_HAS_BEEN_HACK_TEXT;
            default:
                return a
        }
    }
    static CreateRamManager(e)
    {

        switch (e)
        {

            case 0:
                return new QuickHackFixRamManager_1.QuickHackFixRamManager;
            case 1:
                return new QuickHackFormationAttributeRamManager_1.QuickHackFormationAttributeRamManager;
            default:
                return
        }
    }
    static CreateTargetSelector(e)
    {

        switch (e)
        {

            case 0:
                return new QuickHackMonsterOnScreenTargetSelector_1.QuickHackMonsterOnScreenTargetSelector;
            case 1:
                return new QuickHackAimTargetSelector_1.QuickHackAimTargetSelector;
            case 2:
                return new QuickHackSceneItemOnScreenTargetSelector_1.QuickHackSceneItemOnScreenTargetSelector;
            default:
                return
        }
    }
    static CreateTimeScaleManager(e)
    {

        switch (e)
        {

            case 0:
                return new QuickHackWorldTimeDilationManager_1.QuickHackWorldTimeDilationManager;
            case 1:
                return new QuickHackAbsoluteTimeStopManager_1.QuickHackAbsoluteTimeStopManager;
            default:
                return
        }
    }
}
exports.QuickHackUtil = QuickHackUtil;
//# sourceMappingURL=QuickHackUitl.js.map
