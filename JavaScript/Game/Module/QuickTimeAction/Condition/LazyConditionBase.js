"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LazyConditionBase = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require("../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    SkillBehaviorMisc_1 = require("../../../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorMisc"),
    SkillConditionParser_1 = require("../../../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillConditionParser"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    CombatLog_1 = require("../../../Utils/CombatLog");
class AttributeListenerHandle {
    constructor(t, i) {
        this.Id = t, this.Callback = i
    }
}
class InputListenerHandle {
    constructor(t, i) {
        this.ActionName = t, this.Callback = i
    }
}
class LazyConditionBase {
    constructor(t) {
        this.TagComp = void 0, this.AttributeComp = void 0, this.ldt = [], this.R7g = [], this.yOC = [], this.SOC = [], this.ConditionFormula = "", this.ConditionPayloadId = 0, this.Q8e = void 0, this.ConditionResultList = [], this.CurrentResult = !1, this.BooleanListSolver = void 0, t ? this.Q8e = t : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "LazyCondition 缺少回调参数")
    }
    SetParam(t, i) {
        this.TagComp = t, this.AttributeComp = i
    }
    SetParamWithEntity(t) {
        t && (this.TagComp = t.GetComponent(220), this.AttributeComp = t.GetComponent(185))
    }
    SetCondition(t, i = !0) {
        if (this.Q8e) {
            if (this.Clear(), t) {
                this.ConditionFormula = t.ConditionFormula, this.ConditionPayloadId = t.PayloadId;
                for (const e of t.ConditionGroup) this.SOC.push(e);
                this.ConditionResultList.length = this.SOC.length;
                for (let e = 0; e < this.SOC.length; e++) {
                    const r = this.SOC[e];
                    var s;
                    if (1 === r.ConditionType)
                        if (this.TagComp) {
                            const h = r.TagToCheck;
                            for (const n of h) {
                                var o = this.TagComp.ListenForTagAddOrRemove(n, (t, i) => {
                                    this.ConditionTag(e, r, h)
                                });
                                this.ldt.push(o)
                            }
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "LazyCondition 缺少TagComp");
                    else 2 === r.ConditionType ? this.AttributeComp ? 0 === r.AttributeId1 ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "LazyCondition 属性1的id不能配0") : (s = (t, i, s) => {
                        this.ConditionAttribute(e, r)
                    }, this.AttributeComp.AddListener(r.AttributeId1, s), this.R7g.push(new AttributeListenerHandle(r.AttributeId1, s)), 0 < r.AttributeId2 && (this.AttributeComp.AddListener(r.AttributeId2, s), this.R7g.push(new AttributeListenerHandle(r.AttributeId2, s)))) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "LazyCondition 缺少AttributeComp") : 3 === r.ConditionType && (r.ActionName ? (s = (t, i) => {
                        this.ConditionInput(e, r, i)
                    }, InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit(r.ActionName, s), this.yOC.push(new InputListenerHandle(r.ActionName, s))) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "LazyCondition 缺少ActionName"))
                }
                i && this.ForceCheckOnce()
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "LazyCondition 缺少回调")
    }
    ForceCheckOnce() {
        if (this.Q8e) {
            for (let t = 0; t < this.SOC.length; t++) {
                var i = this.SOC[t];
                1 === i.ConditionType ? this.ConditionTag(t, i, i.TagToCheck) : 2 === i.ConditionType ? this.ConditionAttribute(t, i) : 3 === i.ConditionType && this.ConditionInput(t, i, void 0)
            }
            this.Q8e(this.CurrentResult, this.ConditionPayloadId)
        }
    }
    ConditionTag(t, i, s) {
        s = i.AnyTag ? this.TagComp.HasAnyTag(s) : this.TagComp.HasAllTag(s), i = i.Reverse ? !s : s;
        this.ConditionResultList[t] = i, this.UpdateResult()
    }
    ConditionAttribute(t, i) {
        var s = this.AttributeComp.GetCurrentValue(i.AttributeId1),
            e = 0 < i.AttributeId2 ? this.AttributeComp.GetCurrentValue(i.AttributeId2) : 0,
            s = (0, SkillBehaviorMisc_1.compare)(i.ComparisonLogic, s, i.Value + e * i.AttributeRate * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND, i.RangeL, i.RangeR),
            e = i.Reverse ? !s : s;
        this.ConditionResultList[t] = e, this.UpdateResult()
    }
    ConditionInput(t, i, s) {
        let e = !1;
        switch (i.KeyMatchType) {
            case 0:
                e = 0 === s;
                break;
            case 1:
                e = 1 === s;
                break;
            case 2:
                e = ModelManager_1.ModelManager.InputDistributeModel?.IsActionInPress(i.ActionName) ?? !1;
                break;
            case 3:
                e = !ModelManager_1.ModelManager.InputDistributeModel?.IsActionInPress(i.ActionName)
        }
        var o = i.Reverse ? !e : e;
        this.ConditionResultList[t] = o, this.UpdateResult()
    }
    x7g() {
        if (this.ConditionFormula) {
            if (this.BooleanListSolver) return this.BooleanListSolver.EvaluateByConditions(this.ConditionResultList);
            try {
                var t = new SkillConditionParser_1.Parser(this.ConditionFormula).Parse();
                this.BooleanListSolver = new SkillConditionParser_1.ConditionArray(this.ConditionResultList, t)
            } catch (t) {
                return CombatLog_1.CombatLog.ErrorWithStack("Control", this.TagComp?.Entity, "LazyConditionBase 激活条件公式解析异常", t, ["formula", this.ConditionFormula]), !1
            }
            return this.BooleanListSolver.Evaluate()
        }
        return !!this.ConditionResultList.length && this.ConditionResultList[0]
    }
    UpdateResult() {
        var t = this.x7g();
        this.CurrentResult !== t && (this.CurrentResult = t, this.Q8e(this.CurrentResult, this.ConditionPayloadId))
    }
    Clear() {
        for (const t of this.ldt) t.EndTask();
        if (this.ldt.length = 0, this.AttributeComp) {
            for (const i of this.R7g) this.AttributeComp.RemoveListener(i.Id, i.Callback);
            this.R7g.length = 0
        }
        for (const s of this.yOC) InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(s.ActionName, s.Callback);
        this.yOC.length = 0, this.SOC.length = 0, this.ConditionResultList.length = 0
    }
}
exports.LazyConditionBase = LazyConditionBase;
//# sourceMappingURL=LazyConditionBase.js.map