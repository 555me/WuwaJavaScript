"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackSkillConditionHelper = exports.QuickHackSkillConditionResult = exports.QuickHackConditionInfo = void 0;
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
            ["CheckAnyMonsterTypeMatch", new QuickHackSkillCondition_1.QuickHackSkillCheckAnyMonsterTypeMatch],
            ["CheckSceneItemCanHack", new QuickHackSkillCondition_1.QuickHackSkillCheckAnySceneItemCanHack]
        ]), this.JjC = new Map([
            ["CheckTargetTypeMatch", [EventDefine_1.EEventName.OnQuickHackTargetChange]],
            ["CheckRamEnough", [EventDefine_1.EEventName.OnQuickHackCurrentRamChange]],
            ["CheckAnyMonsterTypeMatch", [EventDefine_1.EEventName.OnQuickHackTargetChange]],
            ["CheckSceneItemCanHack", [EventDefine_1.EEventName.OnQuickHackTargetChange, EventDefine_1.EEventName.OnQuickHackSceneItemStateChange]]
        ]), this.jnp = new Set(["CheckAnyMonsterTypeMatch"])
    }
    CheckConditions(e, n, i, t) {
        for (const s of e) {
            var o = s.Type,
                c = this.zjC.get(o);
            if (c && !c.Check(n, i, t, s.ExtraParams)) return new QuickHackSkillConditionResult(!1, o)
        }
        return new QuickHackSkillConditionResult(!0, void 0)
    }
    RegisterConditionsListener(e, n) {
        for (const t of e) {
            var i = this.JjC.get(t);
            if (void 0 !== i)
                for (const o of i) EventSystem_1.EventSystem.Has(o, n) || EventSystem_1.EventSystem.Add(o, n)
        }
    }
    UnRegisterConditionsListener(e, n) {
        for (const t of e) {
            var i = this.JjC.get(t);
            if (void 0 !== i)
                for (const o of i) EventSystem_1.EventSystem.Has(o, n) && EventSystem_1.EventSystem.Remove(o, n)
        }
    }
    IsTargetCondition(e) {
        return this.jnp.has(e)
    }
}
exports.QuickHackSkillConditionHelper = QuickHackSkillConditionHelper;
//# sourceMappingURL=QuickHackSkillConditionHelper.js.map