"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InputBehaviorCondition = exports.InputBehaviorConditionContext = void 0;
const GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
InputController_1 = require("../../../../../../Input/InputController");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
CharacterAttributeTypes_1 = require("../../Abilities/CharacterAttributeTypes");
SkillBehaviorMisc_1 = require("../SkillBehavior/SkillBehaviorMisc");
SkillConditionParser_1 = require("../SkillBehavior/SkillConditionParser");
InputBehaviorInputHandler_1 = require("./InputBehaviorInputHandler");
class InputBehaviorConditionContext
{
    constructor(t, r, e)
    {
        this.Behavior = t;
        this.Results = r;
        this.FormulaSolver = e;
        this.PendingHoldConsumptions = [];
        this.HoldTriggeredPressIds = new Array(r.length).fill(0)
    }
}
exports.InputBehaviorConditionContext = InputBehaviorConditionContext;
class InputBehaviorCondition
{
    static CreateContext(r, e)
    {
        var i = r.BehaviorConditionArray;
        if (0 !== i.Num())
        {
            var n = new Array(i.Num()).fill(!1);
            let t = void 0;
            if (r.ConditionFormula) try
            {
                var a = new SkillConditionParser_1.Parser(r.ConditionFormula);
                t = new SkillConditionParser_1.ConditionArray(n, a.Parse())
            }
            catch (t)
            {
                return void CombatLog_1.CombatLog.ErrorWithStack("Skill", e.Entity, "InputBehaviorCondition条件公式解析异常", t, ["技能Id", e.Skill.SkillId], ["技能名", e.Skill.SkillName], ["formula", r.ConditionFormula])
            }
            var o = new InputBehaviorConditionContext(r, n, t);
            for (let t = 0; t < i.Num(); t++)
            {
                var s = i.Get(t);
                0 === s.ConditionType && (o.Results[t] = this.s4S(s, e))
            }
            return o
        }
    }
    static SatisfyGroup(e, i, n)
    {
        var a = e.Behavior.BehaviorConditionArray;
        o = !!e.Behavior.ConditionFormula;
        let s = !(e.PendingHoldConsumptions.length = 0);
        for (let r = 0; r < a.Num(); r++)
        {
            var u = a.Get(r);
            let t = !1;
            t = 0 === u.ConditionType ? e.Results[r] : this.a4S(u, i, n, e, r), o ? e.Results[r] = t : t || (s = !1)
        }
        var t = o ? !0 === e.FormulaSolver?.EvaluateByConditions(e.Results) : s;
        if (t)
            for (const r of e.PendingHoldConsumptions) e.HoldTriggeredPressIds[r.ConditionIndex] = r.PressId;
        return e.PendingHoldConsumptions.length = 0, t
    }
    static a4S(t, r, e, i; n = 0)
    {
        switch (t.ConditionType)
        {
            case 1:
                return this.h4S(t, e);
            case 2:
                return this.l4S(t, e);
            case 3:
                return this._4S(t, e, i, n);
            case 4:
                return this.dZo(t, r);
            case 5:
                return this.CZo(t, r);
            case 6:
                return this.uZo(t, r);
            default:
                return !1
        }
    }
    static s4S(t, r)
    {
        t = InputBehaviorInputHandler_1.InputBehaviorInputHandler.GetInputAction(t.InputType);
        return void 0 !== t && !!ModelManager_1.ModelManager.BattleInputModel?.GetInputEnable(t) && !(!(r = r.Entity.GetComponent(71)) || r.GetInputFilter().BlockAction(t) || InputController_1.InputController.IsKeyDown(t))
    }
    static h4S(t, r)
    {
        t = InputBehaviorInputHandler_1.InputBehaviorInputHandler.GetInputAction(t.InputType);
        return void 0 !== t && !0 === r?.PressedActions.has(t)
    }
    static l4S(r, t)
    {
        const e = InputBehaviorInputHandler_1.InputBehaviorInputHandler.GetInputAction(r.InputType);
        return !(void 0 === e || !t) && t.ReleaseEvents.some(t => t.Action === e && this.u4S(r, t.ElapsedSinceAnsBegin))
    }
    static _4S(t, r, e; i = 0)
    {
        const n = InputBehaviorInputHandler_1.InputBehaviorInputHandler.GetInputAction(t.InputType);
        return !(void 0 === n || !r || !e) && ((t = !!(r = r.HoldStates.find(t => t.Action === n)) && (!t.bRequirePressInNotify || r.PressedInNotify) && (t.HoldDuration <= 0 || r.HoldDuration >= t.HoldDuration) && e.HoldTriggeredPressIds[i] !== r.PressId) && e.PendingHoldConsumptions.push(
        {
            ConditionIndex: i,
            PressId: r.PressId
        }), t)
    }
    static u4S(t, r)
    {
        var e = t.MinReleaseTime <= 0 || r >= t.MinReleaseTime;
        r = t.MaxReleaseTime <= t.MinReleaseTime || r <= t.MaxReleaseTime;
        return e && r
    }
    static dZo(t, r)
    {
        var e;
        r = r.Entity.GetComponent(229);
        return !!r && (e = GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(t.TagsToCheck); r = t.bAnyTag ? r.HasAnyTag(e) : r.HasAllTag(e), t.bReverse ? !r : r)
    }
    static CZo(t, r)
    {
        var e;
        r = r.Entity.GetComponent(191);
        return !(!r || 5 === t.ComparisonLogic) && (e = r.GetCurrentValue(t.AttributeId1); r = 0 < t.AttributeId2 ? r.GetCurrentValue(t.AttributeId2) : 0; e = (0, SkillBehaviorMisc_1.compare)(t.ComparisonLogic, e, t.ComparisonValue + r * t.AttributeRate * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND, 0, 0), t.bReverse ? !e : e)
    }
    static uZo(t, r)
    {
        r = !!r.SkillComponent.SkillTarget;
        return t.bReverse ? !r : r
    }
}
exports.InputBehaviorCondition = InputBehaviorCondition;
//# sourceMappingURL=InputBehaviorCondition.js.map
