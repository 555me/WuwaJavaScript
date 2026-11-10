"use strict";
var ETriggerEvent, EExecuteType;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.INVALID_TRIGGER_HANDLE = exports.EExecuteType = exports.ETriggerEvent = void 0,
    function (e)
    {
        e[e.BeHitTrigger = 0] = "BeHitTrigger";
        e[e.HitTrigger = 1] = "HitTrigger";
        e[e.AttributeChangedTrigger = 2] = "AttributeChangedTrigger";
        e[e.TeamAttributeChangeTrigger = 3] = "TeamAttributeChangeTrigger";
        e[e.TagTrigger = 4] = "TagTrigger";
        e[e.LimitDodgeTrigger = 5] = "LimitDodgeTrigger";
        e[e.SkillTrigger = 6] = "SkillTrigger";
        e[e.DamageTrigger = 7] = "DamageTrigger";
        e[e.BeDamageTrigger = 8] = "BeDamageTrigger";
        e[e.GameplayEventTrigger = 9] = "GameplayEventTrigger", e[e["temp_hittrigger1.0"] = 10] = "temp_hittrigger1.0";
        e[e.GlobalDamageTrigger = 11] = "GlobalDamageTrigger";
        e[e.QteGoBattleTrigger = 12] = "QteGoBattleTrigger";
        e[e.QteGoDownTrigger = 13] = "QteGoDownTrigger";
        e[e.DeathTrigger = 14] = "DeathTrigger";
        e[e.KillTrigger = 15] = "KillTrigger";
        e[e.BuffInstigatorTrigger = 16] = "BuffInstigatorTrigger";
        e[e.BuffVictimTrigger = 17] = "BuffVictimTrigger";
        e[e.TagStackTrigger = 18] = "TagStackTrigger";
        e[e.VisionTrigger = 19] = "VisionTrigger";
        e[e.DamageIdTrigger = 20] = "DamageIdTrigger";
        e[e.BuffAddFailureTrigger = 21] = "BuffAddFailureTrigger";
        e[e.ShieldTrigger = 22] = "ShieldTrigger";
        e[e.ShowTargetTrigger = 23] = "ShowTargetTrigger";
        e[e.RegionDetectTrigger = 24] = "RegionDetectTrigger";
        e[e.BreakWeaknessTrigger = 25] = "BreakWeaknessTrigger";
        e[e.EnterBattleTrigger = 26] = "EnterBattleTrigger";
        e[e.LeaveBattleTrigger = 27] = "LeaveBattleTrigger";
        e[e.ClearShowTargetTrigger = 28] = "ClearShowTargetTrigger";
        e[e.BuffStackInstigatorTrigger = 29] = "BuffStackInstigatorTrigger";
        e[e.SquadAttributeChangeTrigger = 30] = "SquadAttributeChangeTrigger";
        e[e.BuffStackMaxTrigger = 32] = "BuffStackMaxTrigger"
    }(ETriggerEvent = exports.ETriggerEvent || (exports.ETriggerEvent = {})),
    function (e)
    {
        e[e.Default = 0] = "Default";
        e[e.DisableContinuousTrigger = 1] = "DisableContinuousTrigger"
    }(EExecuteType = exports.EExecuteType || (exports.EExecuteType = {}));
exports.INVALID_TRIGGER_HANDLE = -1;
//# sourceMappingURL=TriggerType.js.map
