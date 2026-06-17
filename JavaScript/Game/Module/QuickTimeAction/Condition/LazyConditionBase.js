"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LazyConditionBase = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require(
        "../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    SkillBehaviorMisc_1 = require("../../../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillBehaviorMisc"),
    SkillConditionParser_1 = require(
        "../../../NewWorld/Character/Common/Component/Skill/SkillBehavior/SkillConditionParser"),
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
        this.TagComp = void 0, this.AttributeComp = void 0, this.Entity = void 0, this.ldt = [], this.R7g = [], this
            .yOC = [], this._h0 = new Map, this.SOC = [], this.ConditionFormula = "", this.ConditionPayloadId = 0,
            this.Q8e = void 0, this.ConditionResultList = [], this.CurrentResult = !1, this.Jze = () => {
                this.Q8e(!1, this.ConditionPayloadId)
            }, this.ene = (t, i) => {
                var e = this._h0.get(1);
                void 0 !== e && this.ConditionCheckEvent(e)
            }, this.uh0 = (t, i) => {
                var e = this._h0.get(2);
                void 0 !== e && this.ConditionCheckEvent(e)
            }, this.BooleanListSolver = void 0, t ? this.Q8e = t : Log_1.Log.CheckError() && Log_1.Log.Error(
                "Battle", 96, "LazyCondition 缺少回调参数")
    }
    SetParam(t, i) {
        this.TagComp = t, this.AttributeComp = i
    }
    SetParamWithEntity(t) {
        t && (this.Entity = t, this.TagComp = t.GetComponent(221), this.AttributeComp = t.GetComponent(186))
    }
    SetCondition(i, t = !0) {
        if (this.Q8e) {
            if (this.Clear(), i) {
                if (this.ConditionFormula = i.ConditionFormula, !this.ConditionFormula && 1 < i.ConditionGroup
                    .length) {
                    this.ConditionFormula = "0";
                    for (let t = 1; t < i.ConditionGroup.length; t++) this.ConditionFormula += "||" + t
                }
                this.ConditionPayloadId = i.PayloadId;
                for (const s of i.ConditionGroup) this.SOC.push(s);
                this.ConditionResultList.length = this.SOC.length;
                for (let s = 0; s < this.SOC.length; s++) {
                    const h = this.SOC[s];
                    var e;
                    if (1 === h.ConditionType)
                        if (this.TagComp) {
                            const n = h.TagToCheck;
                            for (const r of n) {
                                var o = this.TagComp.ListenForTagAddOrRemove(r, (t, i) => {
                                    this.ConditionTag(s, h, n)
                                });
                                this.ldt.push(o)
                            }
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "LazyCondition 缺少TagComp");
                    else 2 === h.ConditionType ? this.AttributeComp ? 0 === h.AttributeId1 ? Log_1.Log
                    .CheckError() && Log_1.Log.Error("Battle", 96, "LazyCondition 属性1的id不能配0") : (e = (t, i, e) => {
                            this.ConditionAttribute(s, h)
                        }, this.AttributeComp.AddListener(h.AttributeId1, e), this.R7g.push(
                            new AttributeListenerHandle(h.AttributeId1, e)), 0 < h.AttributeId2 && (this
                            .AttributeComp.AddListener(h.AttributeId2, e), this.R7g.push(
                                new AttributeListenerHandle(h.AttributeId2, e)))) : Log_1.Log.CheckError() && Log_1
                        .Log.Error("Battle", 96, "LazyCondition 缺少AttributeComp") : 3 === h.ConditionType ? h
                        .ActionName ? (e = (t, i) => {
                            this.ConditionInput(s, h, i)
                        }, InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit(h
                            .ActionName, e), this.yOC.push(new InputListenerHandle(h.ActionName, e))) : Log_1.Log
                        .CheckError() && Log_1.Log.Error("Battle", 96, "LazyCondition 缺少ActionName") : 4 === h
                        .ConditionType && (this.Entity ? this._h0.has(h.EventName) || (this._h0.set(h.EventName, s),
                                0 === h.EventName ? EventSystem_1.EventSystem.AddWithTarget(this.Entity,
                                    EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.Jze) : 1 === h
                                .EventName ? EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1
                                    .EEventName.OnSkillEnd, this.ene) : 2 === h.EventName && EventSystem_1
                                .EventSystem.Add(EventDefine_1.EEventName.CameraModeChanged, this.uh0)) : Log_1.Log
                            .CheckError() && Log_1.Log.Error("Battle", 96, "LazyCondition 缺少Entity"))
                }
                t && this.ForceCheckOnce()
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 96, "LazyCondition 缺少回调")
    }
    ForceCheckOnce() {
        if (this.Q8e) {
            for (let t = 0; t < this.SOC.length; t++) {
                var i = this.SOC[t];
                1 === i.ConditionType ? this.ConditionTag(t, i, i.TagToCheck) : 2 === i.ConditionType ? this
                    .ConditionAttribute(t, i) : 3 === i.ConditionType && this.ConditionInput(t, i, void 0)
            }
            this.Q8e(this.CurrentResult, this.ConditionPayloadId)
        }
    }
    ConditionTag(t, i, e) {
        e = i.AnyTag ? this.TagComp.HasAnyTag(e) : this.TagComp.HasAllTag(e), i = i.Reverse ? !e : e;
        this.ConditionResultList[t] = i, this.UpdateResult()
    }
    ConditionAttribute(t, i) {
        var e = this.AttributeComp.GetCurrentValue(i.AttributeId1),
            s = 0 < i.AttributeId2 ? this.AttributeComp.GetCurrentValue(i.AttributeId2) : 0,
            e = (0, SkillBehaviorMisc_1.compare)(i.ComparisonLogic, e, i.Value + s * i.AttributeRate *
                CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND, i.RangeL, i.RangeR),
            s = i.Reverse ? !e : e;
        this.ConditionResultList[t] = s, this.UpdateResult()
    }
    ConditionInput(t, i, e) {
        let s = !1;
        switch (i.KeyMatchType) {
            case 0:
                s = 0 === e;
                break;
            case 1:
                s = 1 === e;
                break;
            case 2:
                s = ModelManager_1.ModelManager.InputDistributeModel?.IsActionInPress(i.ActionName) ?? !1;
                break;
            case 3:
                s = !ModelManager_1.ModelManager.InputDistributeModel?.IsActionInPress(i.ActionName)
        }
        var o = i.Reverse ? !s : s;
        this.ConditionResultList[t] = o, this.UpdateResult()
    }
    ConditionCheckEvent(t) {
        this.ConditionResultList[t] = !0, this.UpdateResult()
    }
    x7g() {
        if (this.ConditionFormula) {
            if (this.BooleanListSolver) return this.BooleanListSolver.EvaluateByConditions(this
            .ConditionResultList);
            try {
                var t = new SkillConditionParser_1.Parser(this.ConditionFormula)
                    .Parse();
                this.BooleanListSolver = new SkillConditionParser_1.ConditionArray(this.ConditionResultList, t)
            } catch (t) {
                return CombatLog_1.CombatLog.ErrorWithStack("Control", this.TagComp?.Entity,
                    "LazyConditionBase 激活条件公式解析异常", t, ["formula", this.ConditionFormula]), !1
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
        for (const e of this.yOC) InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(e
            .ActionName, e.Callback);
        this.yOC.length = 0, this.Entity && (EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1
                    .EEventName.CharOnRoleDeadTargetSelf, this.Jze) && EventSystem_1.EventSystem.RemoveWithTarget(
                    this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.Jze), EventSystem_1
                .EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd, this.ene)) &&
            EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd, this.ene),
            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CameraModeChanged, this.uh0) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CameraModeChanged, this.uh0), this.SOC.length = 0, this
            .ConditionResultList.length = 0
    }
}
exports.LazyConditionBase = LazyConditionBase;
//# sourceMappingURL=LazyConditionBase.js.map
