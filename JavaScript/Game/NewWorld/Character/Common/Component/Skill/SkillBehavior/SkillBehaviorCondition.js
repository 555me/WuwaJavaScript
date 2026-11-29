"use strict";
var __decorate = this && this.__decorate || function (t, i, e, r)
{
    var a;
    o = arguments.length;
    l = o < 3 ? i : null === r ? r = Object.getOwnPropertyDescriptor(i, e) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(t, i, e, r);
    else
        for (var s = t.length - 1; 0 <= s; s--)(a = t[s]) && (l = (o < 3 ? a(l) : 3 < o ? a(i, e, l) : a(i, e)) || l);
    return 3 < o && l && Object.defineProperty(i, e, l), l
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillBehaviorCondition = void 0;
const Stats_1 = require("../../../../../../../Core/Common/Stats");
GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
MathCommon_1 = require("../../../../../../../Core/Utils/Math/MathCommon");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
InputEnums_1 = require("../../../../../../Input/InputEnums");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
CharacterAttributeTypes_1 = require("../../Abilities/CharacterAttributeTypes");
SkillUtils_1 = require("../SkillUtils");
SkillBehaviorMisc_1 = require("./SkillBehaviorMisc");
SkillConditionParser_1 = require("./SkillConditionParser");
class SkillBehaviorCondition
{
    static SatisfyGroup(i, e, r)
    {
        var a;
        o = [];
        for (let t = 0; t < i.Num(); t++)
            if (a = this.Satisfy(i.Get(t), r), e) o.push(a);
            else if (!a) return !1;
        if (o.length) try
        {
            var t = new SkillConditionParser_1.Parser(e).Parse();
            return new SkillConditionParser_1.ConditionArray(o, t).Evaluate()
        }
        catch (t)
        {
            return CombatLog_1.CombatLog.ErrorWithStack("Skill", r.Entity, "SkillBehaviorCondition.SatisfyGroup技能行为条件公式解析异常", t, ["技能Id", r.Skill?.SkillId ?? 0], ["技能名", r.Skill?.SkillName ?? ""], ["formula", e]), !1
        }
        return !0
    }
    static Satisfy(t, i)
    {
        let e = !1;
        r = "未知条件类型";
        switch (t.ConditionType)
        {
            case 0:
                r = "是否有技能目标";
                e = this.uZo(t, i);
                break;
            case 1:
                r = "与技能目标锁定点距离";
                e = this.cZo(t, i);
                break;
            case 2:
                r = "与技能目标锁定点角度";
                e = this.mZo(t, i);
                break;
            case 3:
                r = "施法者标签检测";
                e = this.dZo(t, i);
                break;
            case 4:
                r = "施法者属性检测";
                e = this.CZo(t, i);
                break;
            case 5:
                r = "空中高度检测";
                e = this.$Bd(t, i);
                break;
            case 6:
                r = "与技能目标锁定点高度";
                e = this.gZo(t, i);
                break;
            case 7:
                r = "是否有技能目标和是否战斗单位";
                e = this.G0m(t, i);
                break;
            case 8:
                r = "是否有摇杆输入";
                e = this.Hxm(t, i)
        }
        return SkillUtils_1.SkillUtils.Log(1, 1, i.Entity, "SkillBehaviorCondition.Satisfy技能行为条件判断", ["技能Id", i.Skill?.SkillId ?? 0], ["技能名", i.Skill?.SkillName ?? ""], ["条件", r], ["结果", e]), e
    }
    static uZo(t, i)
    {
        let e = !1;
        return i.SkillComponent?.SkillTarget && (e = !0), t.Reverse ? !e : e
    }
    static cZo(t, i)
    {
        let e = !1;
        var r;
        return i.SkillComponent?.SkillTarget && (r = i.Entity.GetComponent(1).ActorLocationProxy; i = Vector_1.Vector.Create(i.SkillComponent.GetTargetTransform().GetLocation()); r = t.IgnoreZ ? Vector_1.Vector.Dist2D(r, i) : Vector_1.Vector.Distance(r, i); e = (0, SkillBehaviorMisc_1.compare)(t.ComparisonLogic, r, t.Value, t.RangeL, t.RangeR)), t.Reverse ? !e : e
    }
    static mZo(t, i)
    {
        let e = !1;
        var r, a;
        return i.SkillComponent?.SkillTarget && (a = (r = i.Entity.GetComponent(1)).ActorLocation; i = i.SkillComponent.GetTargetTransform().GetLocation().op_Subtraction(a), t.IgnoreZ && (i.Z = 0), i.Normalize(MathCommon_1.MathCommon.SmallNumber); a = t.Sign ? MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(r.ActorForwardProxy, i, Vector_1.Vector.UpVectorDouble) : MathUtils_1.MathUtils.GetAngleByVectorDot(r.ActorForwardProxy, i); e = (0, SkillBehaviorMisc_1.compare)(t.ComparisonLogic, a, t.Value, t.RangeL, t.RangeR)), t.Reverse ? !e : e
    }
    static dZo(t, i)
    {
        i = i.Entity.GetComponent(229);
        i = t.AnyTag ? i.HasAnyTag(GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(t.TagToCheck)) : i.HasAllTag(GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(t.TagToCheck));
        return t.Reverse ? !i : i
    }
    static CZo(t, i)
    {
        var i = i.Entity.GetComponent(191);
        e = i.GetCurrentValue(t.AttributeId1);
        i = 0 < t.AttributeId2 ? i.GetCurrentValue(t.AttributeId2) : 0;
        e = (0, SkillBehaviorMisc_1.compare)(t.ComparisonLogic, e, t.Value + i * t.AttributeRate * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND, t.RangeL, t.RangeR);
        return t.Reverse ? !e : e
    }
    static $Bd(t, i)
    {
        i = i.Entity.GetComponent(197).GetHeightAboveGround();
        i = (0, SkillBehaviorMisc_1.compare)(t.ComparisonLogic, i, t.Value, t.RangeL, t.RangeR);
        return t.Reverse ? !i : i
    }
    static gZo(t, i)
    {
        let e = !1;
        var r;
        return i.SkillComponent?.SkillTarget && (r = i.Entity.GetComponent(1).ActorLocationProxy; i = Vector_1.Vector.Create(i.SkillComponent.GetTargetTransform().GetLocation()); r = r.Z - i.Z; e = (0, SkillBehaviorMisc_1.compare)(t.ComparisonLogic, r, t.Value, t.RangeL, t.RangeR)), t.Reverse ? !e : e
    }
    static G0m(t, i)
    {
        let e = !1;
        return SkillUtils_1.SkillUtils.IsTsActor(i.SkillComponent?.SkillTarget) && (e = !0), t.Reverse ? !e : e
    }
    static Hxm(t, i)
    {
        let e = !1;
        var r = ModelManager_1.ModelManager.InputModel?.GetAxisValues();
        return r && (r.get(InputEnums_1.EInputAxis.MoveForward) || r.get(InputEnums_1.EInputAxis.MoveRight)) && (e = !0), t.Reverse ? !e : e
    }
}
__decorate([(0, Stats_1.statDecorator)("SkillBehaviorCondition.Satisfy")], SkillBehaviorCondition, "Satisfy", null);
exports.SkillBehaviorCondition = SkillBehaviorCondition;
//# sourceMappingURL=SkillBehaviorCondition.js.map
