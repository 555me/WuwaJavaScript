"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.QuickHackSkillConditionHelper = exports.QuickHackSkillConditionResult = exports.QuickHackConditionInfo =
    void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    QuickHackSkillCondition_1 = require("./QuickHackSkillCondition");
class QuickHackConditionInfo {
    constructor(e, n) {
        this.Type = e, this.ExtraParams = n
    }
}
exports.QuickHackConditionInfo = QuickHackConditionInfo;
class QuickHackSkillConditionResult {
    constructor(e, n) {
        this.IsSuccess = e, this.FailConditionType = n
    }
}
exports.QuickHackSkillConditionResult = QuickHackSkillConditionResult;
class QuickHackSkillConditionHelper {
    constructor() {
        this.zjC = new Map([
            ["CheckTargetTypeMatch", new QuickHackSkillCondition_1.QuickHackSkillCheckTargetMatch],
            ["CheckRamEnough", new QuickHackSkillCondition_1.QuickHackSkillCheckRamEnough],
            ["CheckUsageCountEnough", new QuickHackSkillCondition_1.QuickHackSkillCheckUsageCountEnough],
            ["CheckAnyMonsterTypeMatch", new QuickHackSkillCondition_1
                .QuickHackSkillCheckAnyMonsterTypeMatch
            ],
            ["CheckAnySceneItemCanHack", new QuickHackSkillCondition_1
                .QuickHackSkillCheckAnySceneItemCanHack
            ],
            ["CheckAnyTargetNotBeenUsedSkill", new QuickHackSkillCondition_1
                .QuickHackSkillCheckAnyTargetNotBeenUsedSkill
            ]
        ]), this.JjC = new Map([
            ["CheckTargetTypeMatch", [EventDefine_1.EEventName.OnQuickHackTargetChange]],
            ["CheckRamEnough", [EventDefine_1.EEventName.OnQuickHackCurrentRamChange]],
            ["CheckAnyMonsterTypeMatch", [EventDefine_1.EEventName.OnQuickHackTargetChange]],
            ["CheckAnySceneItemCanHack", [EventDefine_1.EEventName.OnQuickHackTargetChange, EventDefine_1
                .EEventName.OnQuickHackSceneItemStateChange
            ]],
            ["CheckAnyTargetNotBeenUsedSkill", [EventDefine_1.EEventName.OnQuickHackTargetChange,
                EventDefine_1.EEventName.OnQuickHackCurrentRamChange
            ]]
        ]), this.Au0 = new Map([
            [0, ["CheckAnyMonsterTypeMatch", "CheckAnyTargetNotBeenUsedSkill"]],
            [1, ["CheckAnySceneItemCanHack", "CheckAnyTargetNotBeenUsedSkill"]],
            [2, ["CheckAnyTargetNotBeenUsedSkill"]]
        ])
    }
    CheckConditions(e, n, t, i) {
        for (const k of e) {
            var o = k.Type,
                c = this.zjC.get(o);
            if (c && !c.Check(n, t, i, k.ExtraParams)) return new QuickHackSkillConditionResult(!1, o)
        }
        return new QuickHackSkillConditionResult(!0, void 0)
    }
    RegisterConditionsListener(e, n) {
        for (const i of e) {
            var t = this.JjC.get(i);
            if (void 0 !== t)
                for (const o of t) EventSystem_1.EventSystem.Has(o, n) || EventSystem_1.EventSystem.Add(o, n)
        }
    }
    UnRegisterConditionsListener(e, n) {
        for (const i of e) {
            var t = this.JjC.get(i);
            if (void 0 !== t)
                for (const o of t) EventSystem_1.EventSystem.Has(o, n) && EventSystem_1.EventSystem.Remove(o, n)
        }
    }
    GetTargetExtraConditions(e) {
        return this.Au0.get(e)
    }
}
exports.QuickHackSkillConditionHelper = QuickHackSkillConditionHelper;
//# sourceMappingURL=QuickHackSkillConditionHelper.js.map
