"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AiLibrary = void 0;
const UE = require("ue");
QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
GravityUtils_1 = require("../../Utils/GravityUtils");
class AiLibrary
{
    static IsSkillAvailable(e, r, t, o, i, l, a, n, _, m; s = !1)
    {
        var c;
        L = e.AiSkill.SkillInfos.get(r);
        return !!L && !!(c = e.AiSkill.SkillPreconditionMap.get(L.SkillPreconditionId)) && !(!c.NeedTarget || ((s = s && !Info_1.Info.IsBuildShipping) && Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 6, "Detect Skill", ["SkillInfoId", r]), 0 <= i && L.SkillType !== i ? (s && Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 6, "FailType", ["Type", i]), 1) : e.AiSkill.CanActivate(r) && t.IsCanUseSkill(Number(L.SkillId)) && e.AiSkill.CanActivate(r) ? c.NeedTag && (!o.Valid || e.AiSkill.PreconditionTagMap.has(L.SkillPreconditionId) && !o.HasTag(e.AiSkill.PreconditionTagMap.get(L.SkillPreconditionId).TagId)) ? (s && Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 6, "FailTag"), 1) : !(MathUtils_1.MathUtils.InRangeAngle(l, c.TargetAngleRange) && MathUtils_1.MathUtils.InRange(a, c.HeightRange) && (!m || MathUtils_1.MathUtils.InRange(n, c.DistanceRange) && MathUtils_1.MathUtils.InRangeAngle(_, c.AngleRange))) && (s && Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 6, "FailLocation", ["TargetAngle", l], ["Distance", n], ["Angle", _], ["Height", a]), 1) : (s && Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 6, "FailCD"), 1)))
    }
    static SelectSkillWithTarget(e, r, t, o; i = !1)
    {
        var l = e.CharActorComp;
        a = l.Entity.GetComponent(229);
        n = Vector_1.Vector.Create();
        _ = (MathUtils_1.MathUtils.InverseTransformPositionNoScale(t.FloorLocation, t.ActorRotationProxy, l.FloorLocation, n), Vector_1.Vector.GetAngleByVector2D(n));
        m = (MathUtils_1.MathUtils.InverseTransformPositionNoScale(l.FloorLocation, l.ActorRotationProxy, t.FloorLocation, n), n.Z);
        s = Math.max(n.Size2D() - l.ScaledRadius - t.ScaledRadius, MathUtils_1.MathUtils.SmallNumber);
        c = Vector_1.Vector.GetAngleByVector2D(n);
        let L = 0;
        g = 0;
        y = 0;
        i && Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 6, "SelectSkillWithTarget", ["Owner", e.CharActorComp.Actor.GetName()]);
        for (const U of e.AiSkill.ActiveSkillGroup)
            for (const b of e.AiSkill.BaseSkill.RandomSkills[U].ArrayInt)
            {
                var u;
                T = e.AiSkill.SkillInfos.get(b);
                T ? T.SkillWeight <= 0 || AiLibrary.IsSkillAvailable(e, b, r, a, o, _, m, s, c, !0, i) && (u = T.SkillWeight, L += u, MathUtils_1.MathUtils.GetRandomRange(0, L) < u) && (g = b; y = Number(T.SkillId)) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "没有配置技能库", ["Id", b])
            }
        return i && Log_1.Log.CheckInfo() && Log_1.Log.Info("AI", 6, "SelectSkillWithTarget Success", ["SkillId", y]), !!y && (ControllerHolder_1.ControllerHolder.BlackboardController.SetStringValueByEntity(l.Entity.Id, "SkillId", y.toString()), ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(l.Entity.Id, "SkillInfoId", g), !0)
    }
    static SelectSkillWithoutTarget(a, n, _)
    {
        var e = a.CharActorComp;
        const m = e.Entity.GetComponent(229);
        let s = 0;
        c = 0;
        L = 0;
        return a.AiSkill.ActiveSkillGroup.forEach((e, r, t) =>
        {
            a.AiSkill.BaseSkill.RandomSkills[e].ArrayInt.forEach((e, r, t) =>
            {
                var o, i;
                l = a.AiSkill.SkillInfos.get(e);
                l ? (i = a.AiSkill.SkillPreconditionMap.get(l.SkillPreconditionId)) ? i.NeedTarget || 0 <= _ && l.SkillType !== _ || n.IsCanUseSkill(Number(l.SkillId)) && a.AiSkill.CanActivate(e) && (o = a.AiSkill.PreconditionTagMap.get(l.SkillPreconditionId)?.TagId, !i.NeedTag || !o || m.Valid && m.HasTag(o)) && (i = l.SkillWeight, s += i, MathUtils_1.MathUtils.GetRandomRange(0, s) < i) && (c = e; L = Number(l.SkillId)) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "没有配置技能前置条件", ["Id", l.SkillPreconditionId]) : Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "没有配置技能库", ["Id", e])
            })
        }), !!L && (ControllerHolder_1.ControllerHolder.BlackboardController.SetStringValueByEntity(e.Entity.Id, "SkillId", L.toString()), ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValueByEntity(e.Entity.Id, "SkillInfoId", c), !0)
    }
    static SetupStandPointTraceElement(e, r, t, o)
    {
        e.WorldContextObject = r.Actor;
        e.Radius = t;
        e.bIsSingle = !0;
        e.bIgnoreSelf = !0;
        e.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround), e.ActorsToIgnore.Empty();
        r = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Actor;
        r && e.ActorsToIgnore.Add(r);
        for (const i of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) e.ActorsToIgnore.Add(i);
        e.SetDrawDebugTrace(o ? 2 : 0)
    }
    static TryValidateStandPoint(e, r, t, o, i, l, a, n, _, m, s, c, L, g)
    {
        var y = e.Actor.CapsuleComponent;
        l = (L.DeepCopy(t), GravityUtils_1.GravityUtils.AddZnInGravityForActor(e, L, l + r.Radius - AiLibrary.cmE), TraceElementCommon_1.TraceElementCommon.SetStartLocation(r, L), g.DeepCopy(t), GravityUtils_1.GravityUtils.AddZnInGravityForActor(e, g, -l + r.Radius - AiLibrary.cmE), TraceElementCommon_1.TraceElementCommon.SetEndLocation(r, g), TraceElementCommon_1.TraceElementCommon.SetTraceColor(r, AiLibrary.dmE), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(r, AiLibrary.mmE), TraceElementCommon_1.TraceElementCommon.ShapeTrace(y, r, s, s));
        u = r.HitResult?.bStartPenetrating;
        if (!l || u) return !1;
        TraceElementCommon_1.TraceElementCommon.GetHitLocation(r.HitResult, 0, c);
        l = Math.abs(c.Z - i);
        return m && (L.DeepCopy(c), g.DeepCopy(c), GravityUtils_1.GravityUtils.SetZnInGravityForActor(e, g, i), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, L.ToUeVector(), g.ToUeVector(), AiLibrary.gmE, 12, 3)), !(_ && n < l || (L.DeepCopy(c), GravityUtils_1.GravityUtils.AddZnInGravityForActor(e, L, a + AiLibrary.cmE), TraceElementCommon_1.TraceElementCommon.SetStartLocation(r, L), g.DeepCopy(c), GravityUtils_1.GravityUtils.AddZnInGravityForActor(e, g, AiLibrary.cmE), TraceElementCommon_1.TraceElementCommon.SetEndLocation(r, g), TraceElementCommon_1.TraceElementCommon.SetTraceColor(r, AiLibrary.fmE), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(r, AiLibrary.mmE), TraceElementCommon_1.TraceElementCommon.ShapeTrace(y, r, s, s)) || (o.Set(t.X, t.Y, c.Z), GravityUtils_1.GravityUtils.AddZnInGravityForActor(e, o, -r.Radius + e.ScaledHalfHeight), 0))
    }
}(exports.AiLibrary = AiLibrary).cmE = 2;
AiLibrary.dmE = new UE.LinearColor(0, 1, 1, 0);
AiLibrary.gmE = new UE.LinearColor(1, 0, 1, 0);
AiLibrary.fmE = new UE.LinearColor(1, .5, 0, 0);
AiLibrary.mmE = new UE.LinearColor(1, .33, .5, 1);
//# sourceMappingURL=AiLibrary.js.map
