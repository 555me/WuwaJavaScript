"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackSkillInstance = void 0;
const StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../Manager/ModelManager");
class QuickHackSkillInstance {
    constructor() {
        this.Lo = void 0, this.zjC = new Map, this._sp = [], this.usp = [], this.ZjC = -1, this.e$C = void 0, this
            .eXC = new Set, this.dsp = !1, this.Q0m = void 0, this.i$C = () => {
                this.CheckSkillCanUse()
            }
    }
    Init(t) {
        var i = (this.Lo = t)
            .UsageCount,
            i = (0 < i && (this.ZjC = i, this.msp("CheckUsageCountEnough")), 1 === t.TargetType && this.msp(
                    "CheckAnySceneItemCanHack"), this.msp("CheckTargetTypeMatch"), this.msp("CheckRamEnough"), t
                .ExtraConditionType),
            i = (StringUtils_1.StringUtils.IsBlank(i) || this.msp(i, t.ExtraConditionParams), ModelManager_1
                .ModelManager.QuickHackModel.ConditionHelper.GetTargetExtraConditions(t.TargetType));
        if (i)
            for (const e of i) {
                var s = this.zjC.get(e);
                s && this.usp.push(s)
            }
    }
    msp(t, i = void 0) {
        this.zjC.has(t) || (this.zjC.set(t, t = {
            Type: t,
            ExtraParams: i
        }), this._sp.push(t))
    }
    Clear() {
        this.eXC.clear(), this.UnRegisterSkillCanUseListener()
    }
    RegisterSkillCanUseListener() {
        this.dsp || (this.dsp = !0, this.CheckSkillCanUse(), ModelManager_1.ModelManager.QuickHackModel
            .ConditionHelper.RegisterConditionsListener(this.zjC.keys(), this.i$C))
    }
    UnRegisterSkillCanUseListener() {
        this.dsp && (this.dsp = !1, ModelManager_1.ModelManager.QuickHackModel.ConditionHelper
            .UnRegisterConditionsListener(this.zjC.keys(), this.i$C))
    }
    GetConfig() {
        return this.Lo
    }
    GetUsageCount() {
        return this.ZjC
    }
    ReduceUsageCount() {
        0 < this.ZjC && (this.ZjC--, this.CheckSkillCanUse())
    }
    GetSkillCanUseInfo() {
        return this.e$C
    }
    CheckTargetExtraConditions(t) {
        return this.usp.length <= 0 || (this.Q0m ? this.Q0m.length = 0 : this.Q0m = [], this.Q0m.push(t),
            ModelManager_1.ModelManager.QuickHackModel.ConditionHelper.CheckConditions(this.usp, this, this.Lo
                .TargetType, this.Q0m)
            .IsSuccess)
    }
    CheckSkillCanUse() {
        var t = ModelManager_1.ModelManager.QuickHackModel,
            i = t.TargetSelector?.GetLockTargetInfo();
        this.e$C = t.ConditionHelper.CheckConditions(this._sp, this, i?.HackType, i?.Targets);
        for (const s of this.eXC) s(this.e$C)
    }
    RegisterOnCheckSkillCanUse(t) {
        this.eXC.add(t)
    }
    UnRegisterOnCheckSkillCanUse(t) {
        this.eXC.delete(t)
    }
}
exports.QuickHackSkillInstance = QuickHackSkillInstance;
//# sourceMappingURL=QuickHackSkillInstance.js.map
