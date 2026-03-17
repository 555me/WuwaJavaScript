"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InputActiveCondition = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils"),
    CombatLog_1 = require("../../../../../../Utils/CombatLog"),
    SkillBehaviorMisc_1 = require("../../../../Common/Component/Skill/SkillBehavior/SkillBehaviorMisc"),
    CharacterAttributeTypes_1 = require("../../Abilities/CharacterAttributeTypes"),
    SkillConditionParser_1 = require("../../Skill/SkillBehavior/SkillConditionParser");
class AttributeListenerHandle {
    constructor(t, i) {
        this.Id = t, this.Callback = i
    }
}
class CfgInputActiveCondition {
    constructor(t) {
        this.ConditionType = void 0, this.ComparisonLogic = void 0, this.Value = 0, this.RangeL = 0, this.RangeR = 0, this.AttributeId1 = 0, this.AttributeId2 = 0, this.AttributeRate = 0, this.TagToCheck = void 0, this.AnyTag = !1, this.Reverse = !1, this.ConditionType = t.ConditionType, this.ComparisonLogic = t.ComparisonLogic, this.Value = t.Value, this.RangeL = t.RangeL, this.RangeR = t.RangeR, this.AttributeId1 = t.AttributeId1, this.AttributeId2 = t.AttributeId2, this.AttributeRate = t.AttributeRate, this.TagToCheck = GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(t.TagToCheck), this.AnyTag = t.AnyTag, this.Reverse = t.Reverse
    }
}
class InputActiveCondition {
    constructor(t, i, s) {
        this.Lie = void 0, this.osn = void 0, this.B7 = void 0, this.ldt = [], this.ZVg = [], this.e7g = "", this.t7g = [], this.i7g = [], this.r7g = !1, this.tZ = !1, this.o7g = void 0, t && i && s ? (this.Lie = t, this.osn = i, this.B7 = s, this.tZ = !0) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "InputActiveCondition 缺少参数")
    }
    SetActiveCondition(t) {
        if (this.tZ) {
            if (this.Clear(), t) {
                this.e7g = t.InputActiveConditionFormula;
                var i, s = t.InputActiveConditionGroup;
                for (let t = 0; t < s.Num(); t++) this.t7g.push(new CfgInputActiveCondition(s.Get(t)));
                this.i7g.length = this.t7g.length;
                for (let h = 0; h < this.t7g.length; h++) {
                    const o = this.t7g[h];
                    if (0 === o.ConditionType) {
                        const r = o.TagToCheck;
                        for (const n of r) {
                            var e = this.Lie.ListenForTagAddOrRemove(n, (t, i) => {
                                this.dZo(h, o, r)
                            });
                            this.ldt.push(e)
                        }
                    } else 1 === o.ConditionType && (0 === o.AttributeId1 ? Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "InputActiveCondition 属性1的id不能配0") : (i = (t, i, s) => {
                        this.CZo(h, o)
                    }, this.osn.AddListener(o.AttributeId1, i), this.ZVg.push(new AttributeListenerHandle(o.AttributeId1, i)), 0 < o.AttributeId2 && (this.osn.AddListener(o.AttributeId2, i), this.ZVg.push(new AttributeListenerHandle(o.AttributeId2, i)))))
                }
                for (let t = 0; t < this.t7g.length; t++) {
                    var h = this.t7g[t];
                    0 === h.ConditionType ? this.dZo(t, h, h.TagToCheck) : 1 === h.ConditionType && this.CZo(t, h)
                }
                this.B7(this.r7g)
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "InputActiveCondition 未正确初始化")
    }
    Clear() {
        for (const t of this.ldt) t.EndTask();
        if (this.ldt.length = 0, this.osn) {
            for (const i of this.ZVg) this.osn.RemoveListener(i.Id, i.Callback);
            this.ZVg.length = 0
        }
        this.t7g.length = 0, this.i7g.length = 0
    }
    dZo(t, i, s) {
        s = i.AnyTag ? this.Lie.HasAnyTag(s) : this.Lie.HasAllTag(s), i = i.Reverse ? !s : s;
        this.i7g[t] = i, this.n7g()
    }
    CZo(t, i) {
        var s = this.osn.GetCurrentValue(i.AttributeId1),
            h = 0 < i.AttributeId2 ? this.osn.GetCurrentValue(i.AttributeId2) : 0,
            s = (0, SkillBehaviorMisc_1.compare)(i.ComparisonLogic, s, i.Value + h * i.AttributeRate * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND, i.RangeL, i.RangeR),
            h = i.Reverse ? !s : s;
        this.i7g[t] = h, this.n7g()
    }
    s7g() {
        if (this.e7g) {
            if (this.o7g) return this.o7g.EvaluateByConditions(this.i7g);
            try {
                var t = new SkillConditionParser_1.Parser(this.e7g).Parse();
                this.o7g = new SkillConditionParser_1.ConditionArray(this.i7g, t)
            } catch (t) {
                return CombatLog_1.CombatLog.ErrorWithStack("Control", this.Lie?.Entity, "InputActiveCondition 输入激活条件公式解析异常", t, ["formula", this.e7g]), !1
            }
            return this.o7g.Evaluate()
        }
        return !!this.i7g.length && this.i7g[0]
    }
    n7g() {
        var t = this.s7g();
        this.r7g !== t && (this.r7g = t, this.B7(this.r7g))
    }
}
exports.InputActiveCondition = InputActiveCondition;
//# sourceMappingURL=InputActiveCondition.js.map