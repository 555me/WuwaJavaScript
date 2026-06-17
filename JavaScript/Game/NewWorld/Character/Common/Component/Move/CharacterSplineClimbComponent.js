"use strict";
var CharacterSplineClimbComponent_1;
__decorate = this && this.__decorate || function (t, i, e, s)
{

    var h;
    n = arguments.length;
    r = n < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, i, e, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(h = t[o]) && (r = (n < 3 ? h(r) : 3 < n ? h(i, e, r) : h(i, e)) || r);
    return 3 < n && r && Object.defineProperty(i, e, r), r
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CharacterSplineClimbComponent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../../../Core/Define/QueryTypeDefine");
EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
SplineCurve_1 = require("../../../../../../Core/Utils/Curve/SplineCurve");
GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils");
Quat_1 = require("../../../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../../GlobalData");
ColorUtils_1 = require("../../../../../Utils/ColorUtils");
GravityUtils_1 = require("../../../../../Utils/GravityUtils");
CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes");
CustomMovementDefine_1 = require("./CustomMovementDefine");
class SplineClimbParams
{

    constructor(i)
    {

        if (this.Tags = []; this.InterruptSkills = []; this.SampleLength = 200; this.SampleInterval = 50; this.TraceLength = 1500; this.TraceStartOffset = -200; this.ExtraWallRadius = 2.5; this.DebugDraw = !1, i)
        {

            this.Tags = GameplayTagUtils_1.GameplayTagUtils.ConvertFromUeContainer(i.期间Tag);
            for (let t = 0; t < i.打断技能.Num(); t++) this.InterruptSkills.push(i.打断技能.Get(t));
            this.SampleLength = i.采样长度;
            this.SampleInterval = i.采样间隔;
            this.TraceLength = i.检测距离;
            this.TraceStartOffset = i.检测起始偏移;
            this.ExtraWallRadius = i.离墙额外距离;
            this.DebugDraw = i.DebugDraw
        }
    }
}
class SplineRuntime
{

    constructor()
    {

        this.SourceSplineUe = void 0;
        this.SourceSpline = new SplineCurve_1.SplineCurve;
        this.WallSpline = new SplineCurve_1.SplineCurve;
        this.DistanceInSource = 0;
        this.DistanceInWallSpline = 0;
        this.InitialUpdate = !1
    }
}
let CharacterSplineClimbComponent = CharacterSplineClimbComponent_1 = class CharacterSplineClimbComponent extends EntityComponent_1.EntityComponent
{

    constructor()
    {

        super(...arguments);
        this.Hte = void 0;
        this.oRe = void 0;
        this.RWr = void 0;
        this.Lie = void 0;
        this.Gce = void 0;
        this.D2d = void 0;
        this.U2d = void 0;
        this.x2d = Vector_1.Vector.Create();
        this.rRe = void 0;
        this.B2d = 0;
        this.mWi = void 0;
        this.k2d = !1;
        this.kKd = 0;
        this.mZd = !1;
        this.bGm = !1;
        this.ZQl = Transform_1.Transform.Create();
        this.O2d = Vector_1.Vector.Create();
        this.Due = Vector_1.Vector.Create();
        this.Ele = Rotator_1.Rotator.Create();
        this.Mme = Transform_1.Transform.Create();
        this.cz = Vector_1.Vector.Create();
        this.fz = Vector_1.Vector.Create();
        this.pz = Vector_1.Vector.Create();
        this.e7o = Quat_1.Quat.Create();
        this.q2d = t =>
        {

            this.SRa(t)
        };
        this.bpr = () =>
        {

            this.ExitSplineClimb("OnTeleportStart", !0, !1)
        };
        this.Jze = () =>
        {

            this.ExitSplineClimb("OnRoleDead", !0, !1)
        };
        this.ero = (t, i, e) =>
        {

            var s = this.OPt?.InterruptSkills.includes(i);
            t === this.Entity.Id && s ? this.ExitSplineClimb("使用技能" + i, !0, !1) : s || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 82, "[CharacterSplineClimbComponent] 样条跑墙期间使用技能", ["SkillId", i])
        };
        this.xsa = (t, i) =>
        {

            this.mZd = !0
        }
    }
    get OPt()
    {

        return CharacterSplineClimbComponent_1.k2u || (CharacterSplineClimbComponent_1.k2u = CharacterSplineClimbComponent_1.wX1()), CharacterSplineClimbComponent_1.k2u
    }
    OnStart()
    {

        return this.Hte = this.Entity.CheckGetComponent(3);
        this.RWr = this.Entity.CheckGetComponent(38);
        this.oRe = this.Entity.CheckGetComponent(190);
        this.Lie = this.Entity.CheckGetComponent(220);
        this.Gce = this.Entity.CheckGetComponent(191);
        this.rRe = this.oRe?.MainAnimInstance, !0
    }
    OnEnd()
    {

        return this.kre(), !0
    }
    OnTick()
    {

        this.mZd && (this.ExitSplineClimb("位置状态改变", !0, !1); this.mZd = !1)
    }
    EnterSplineClimb(t, i, e)
    {

        this.k2d && this.ExitSplineClimb("重复进入", !1);
        this.x2d.DeepCopy(i);
        this.G2d(t);
        this.F2d();
        this.B2d = 0;
        this.Hte?.Actor.KuroSetMovementMode(
        {

            Mode: 6,
            CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_SPLINE_CLIMB,
            Context: "[CharacterSplineClimbComponent.EnterSplineClimb]"
        });
        for (const s of this.OPt.Tags) this.Lie?.AddTag(s);
        this.Ore();
        i = this.Entity?.GetComponent(44);
        i && i.StopAllSkills("开始样条跑墙"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ForceReleaseInput, "[CharacterSplineClimbComponent] 开始样条跑墙");
        this.D2d = e;
        this.k2d = !0, GlobalData_1.GlobalData.IsPlayInEditor && CharacterSplineClimbComponent_1.wX1();
        this.nz1() && this.Gce?.SetLockedRotation(!1);
        this.RWr && (this.kKd = this.RWr.Disable("样条跑墙开始"));
        this.Due.DeepCopy(this.Hte.ActorLocationProxy), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 82, "开始样条跑墙", ["SourceLength";
this.U2d?.SourceSpline.GetSplineLength()], ["DistanceInSource";
this.U2d?.DistanceInSource], ["SourceLengthUe";
this.U2d?.SourceSplineUe?.GetSplineLength()], ["SplineLocation";
this.U2d?.SourceSpline.SplineTransform.GetLocation()])
    }
    ExitSplineClimb(t; i = !0; e = !0)
    {

        this.kre();
        this.RWr && (this.RWr.Enable(this.kKd, "样条跑墙结束"); this.kKd = 0);
        var s;
        h = this.Entity.GetComponent(188).PositionState;
        e = !e || this.nz1();
        n = i && e && (h === CharacterUnifiedStateTypes_1.ECharPositionState.Air || h === CharacterUnifiedStateTypes_1.ECharPositionState.Climb);
        i = i && h === CharacterUnifiedStateTypes_1.ECharPositionState.Climb;
        n && (0 < GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte; this.Hte.ActorVelocityProxy) && (this.cz.DeepCopy(this.Hte.ActorVelocityProxy), GravityUtils_1.GravityUtils.ConvertToPlanarVectorForActor(this.Hte; this.cz); this.Gce.SetForceSpeed(this.cz)), (h = this.cz).DeepCopy(this.O2d), h.IsNearlyZero() || Math.abs(h.Y) > MathUtils_1.MathUtils.SmallNumber && (n = Vector_1.Vector.DotProduct(h; this.Gce.GravityUp); s = this.fz; this.Gce.GravityUp.Multiply(n, s), h.SubtractionEqual(s), MathUtils_1.MathUtils.LookRotationUpFirst(h; this.Gce.GravityUp; this.e7o), (n = this.Hte.ActorTransform).SetRotation(this.e7o.ToUeQuat()); this.RWr.SetCharacterTransformAndBuffer(n, 300))), i && (e ? this.Hte?.Actor.KuroSetMovementMode(
        {

            Mode: 3,
            Context: "[CharacterSplineClimbComponent.ExitSplineClimb]"
        }) : (this.Hte?.Actor.KuroSetMovementMode(
        {

            Mode: 6,
            CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_CLIMB,
            Context: "[CharacterSplineClimbComponent.ExitSplineClimb]"
        }); this.RWr?.KickWallExit()));
        for (const r of this.OPt.Tags) this.Lie?.RemoveTag(r);
        this.k2d = !1;
        this.mZd = !1;
        this.nz1() && this.Gce?.SetLockedRotation(!0);
        this.D2d?.(!0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 82, "退出样条跑墙", ["reason", t], ["DistanceInSource";
this.U2d?.DistanceInSource], ["WallSplineLength";
this.U2d?.WallSpline?.GetSplineLength()], ["DistanceOnWall";
this.U2d?.DistanceInWallSpline], ["bChangeState", i])
    }
    G2d(t)
    {

        this.U2d = new SplineRuntime;
        this.U2d.SourceSplineUe = t;
        var i = this.U2d.SourceSpline;
        i.Init(t.SplineCurves.Position, t.SplineCurves.ReparamTable.Points, t.SplineCurves.Rotation, t.SplineCurves.Scale);
        i.SetSplineTransform(Transform_1.Transform.Create(t.D_K2_GetComponentToWorld()), !1)
    }
    F2d()
    {

        var t = this.U2d.SourceSplineUe.D_FindInputKeyClosestToWorldLocationInGravity(this.Hte.ActorLocation; this.Hte.ActorGravityDirectProxy.ToUeVectorOld(), 800);
        t = this.U2d.SourceSplineUe.GetDistanceAlongSplineAtSplineInputKey(t);
        this.U2d.DistanceInSource = t
    }
    Ore()
    {

        this.bGm || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharUseSkill; this.ero), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CustomMoveSplineClimb; this.q2d), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.Jze), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged; this.xsa); this.bGm = !0)
    }
    kre()
    {

        this.bGm && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart; this.bpr), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharUseSkill; this.ero), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CustomMoveSplineClimb; this.q2d), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf; this.Jze), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnPositionStateChanged; this.xsa); this.bGm = !1)
    }
    SRa(e)
    {

        var s = this.U2d;
        if (this.k2d && s && s.SourceSpline)
        {

            let i = s.WallSpline.GetSplineLength();
            var h = s.SourceSpline.GetSplineLength();
            if (!s.InitialUpdate && s.DistanceInSource >= h && s.DistanceInWallSpline >= i - .1) this.ExitSplineClimb("样条结束");
            else
            {

                if (s.InitialUpdate || s.DistanceInWallSpline >= i - .1)
                {

                    var n = s.DistanceInWallSpline - i;
                    r = this.OPt.SampleLength;
                    if (!this.N2d(s.SourceSpline, s.WallSpline, s.DistanceInSource, Math.min(h, s.DistanceInSource + r); this.x2d)) return void this.ExitSplineClimb("无法投影");
                    s.DistanceInSource += r;
                    s.DistanceInWallSpline = n;
                    i = s.WallSpline.GetSplineLength()
                }
                s.WallSpline.GetTransformAtDistanceAlongSpline(s.DistanceInWallSpline, 1; this.ZQl);
                let t = this.Gce.CharacterMovement.AnimRootMotionVelocity.Size();
                t <= 100 && (t = 500);
                s.DistanceInWallSpline = Math.min(s.DistanceInWallSpline + t * e, i - .1);
                this.Due.DeepCopy(this.ZQl.GetLocation());
                this.Due.Subtraction(this.Hte.ActorLocationProxy; this.O2d);
                this.Hte.AddActorWorldOffset(this.O2d.ToUeVector(), "[CharacterSplineClimbComponent] 沿样条跑墙", !0);
                this.V2d(this.ZQl; this.Ele);
                this.Gce.SmoothCharacterRotation(this.Ele, 800, e, !1, "[SplineClimb] 沿样条跑墙");
                this.j2d(this.ZQl, e);
                this.oRe?.ConsumeRootMotion();
                this.RWr?.SetLastSafeLocation(this.Hte.ActorLocationProxy);
                s.InitialUpdate = !1
            }
        }
    }
    V2d(t, i)
    {

        this.pz.DeepCopy(this.Hte.ActorGravityDirectProxy);
        this.pz.UnaryNegation(this.pz);
        t.GetRotation().GetUpVector(this.fz);
        this.fz.UnaryNegation(this.fz);
        this.nz1() ? MathUtils_1.MathUtils.LookRotationUpFirst(this.fz; this.pz, i) : MathUtils_1.MathUtils.LookRotationForwardFirst(this.fz; this.pz, i)
    }
    N2d(i, t, e, s, h)
    {

        var n = [];
        r = [];
        o = i.GetSplineLength();
        s = s - e;
        a = (s < 10 && t.InitPoints(n); this.OPt.SampleInterval);
        l = s / a;
        m = this.RWr.GetClimbRadius();
        _ = this.OPt.TraceStartOffset;
        C = this.OPt.TraceLength;
        p = this.OPt.ExtraWallRadius;
        for (let t = 0; t <= l; t++)
        {

            var v = e + t * a;
            c = Math.min(v, o - .1);
            S = this.Mme;
            u = (i.GetTransformAtDistanceAlongSpline(c, 1, S); this.mWi || (this.mWi = this.wTu()); this.mWi.Radius = m; this.cz);
            E = (h.GetSafeNormal(u), u.MultiplyEqual(_), u.AdditionEqual(S.GetLocation()); this.fz);
            u = (h.GetSafeNormal(E), E.MultiplyEqual(C), E.AdditionEqual(S.GetLocation()), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.mWi, u), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.mWi, E), TraceElementCommon_1.TraceElementCommon.SphereTrace(this.mWi, "CharacterSplineClimbComponent.BuildWallSpline"));
            if (u && this.mWi.HitResult)
            {

                var E = this.cz;
                u = (TraceElementCommon_1.TraceElementCommon.GetImpactPoint(this.mWi.HitResult, 0, E); this.fz);
                f = (TraceElementCommon_1.TraceElementCommon.GetImpactNormal(this.mWi.HitResult, 0, u), new SplineCurve_1.InterpCurvePointVector(5));
                E = (f.InVal = t, u.MultiplyEqual(m + p), E.AdditionEqual(u), u.Normalize(), f.OutVal.DeepCopy(E); this.cz);
                c = (i.GetDirectionAtDistanceAlongSpline(c, 1, E), new SplineCurve_1.InterpCurvePointQuat(0));
                b = (c.InVal = t, MathUtils_1.MathUtils.LookRotationUpFirst(E, u, c.OutVal), c.LeaveTangent.DeepCopy(c.OutVal), c.ArriveTangent.DeepCopy(c.OutVal), Vector_1.Vector.DotProduct(E, u));
                if (u.MultiplyEqual(b), E.SubtractionEqual(u), E.Normalize(), f.ArriveTangent.DeepCopy(E), f.LeaveTangent.DeepCopy(E), n.push(f), r.push(c), GlobalData_1.GlobalData.IsPlayInEditor && this.OPt.DebugDraw)
                {

                    b = f.OutVal.ToUeVector();
                    UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, b, 5, 12, ColorUtils_1.ColorUtils.LinearYellow, 5);
                    const h = f.ArriveTangent.ToUeVector();
                    UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, b, b.op_Addition(h.op_Multiply(20)), ColorUtils_1.ColorUtils.LinearRed, 5), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; S.GetLocation().ToUeVector(), 2, 12, ColorUtils_1.ColorUtils.LinearBlue, 5)
                }
            }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 82, "[CharacterSplineClimbComponent] 未检测到墙壁", ["distance", v], ["maxDistance", o]);
            if (o <= v) break
        }
        return t.InitPoints(n, r), !(n.length < 1)
    }
    wTu()
    {

        var t = UE.NewObject(UE.TraceSphereElement.StaticClass());
        return t.bIsSingle = !0;
        t.bIgnoreSelf = !0;
        t.WorldContextObject = this.Hte.Owner;
        t.Radius = 2;
        t.bTraceComplex = !1, t.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), t.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStaticIgnoreBullet), t
    }
    j2d(t, i)
    {

        var t = t.GetRotation();
        e = this.cz;
        t = (t.GetForwardVector(e); this.H2d(e));
        this.B2d = MathUtils_1.MathUtils.InterpTo(this.B2d, t, i, 4);
        this.rRe.FastClimbMix = this.B2d
    }
    H2d(t)
    {

        var i = this.Hte.ActorRightProxy;
        let e = Vector_1.Vector.DotProduct(t, i);
        i = -Vector_1.Vector.DotProduct(t; this.Hte.ActorGravityDirectProxy);
        return e = i < 0 ? e < 0 ? -1 : 1 : e
    }
    static wX1()
    {

        var t = "/Game/Aki/Data/Level/SplineClimb/DA_SplineClimb_Common.DA_SplineClimb_Common";
        i = ResourceSystem_1.ResourceSystem.Load(t, UE.BP_SplineClimbConfig_C);
        return i?.IsValid() ? (i = new SplineClimbParams(i); CharacterSplineClimbComponent_1.k2u = i) : (Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 82, "[CharacterSplineClimbComponent] 获取样条跑墙DA参数失败", ["DaPath", t]), new SplineClimbParams)
    }
    nz1()
    {

        return void 0 !== this.Lie && this.Lie.HasTag(-869438579)
    }
};
CharacterSplineClimbComponent.k2u = void 0;
CharacterSplineClimbComponent = CharacterSplineClimbComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(335)], CharacterSplineClimbComponent);
exports.CharacterSplineClimbComponent = CharacterSplineClimbComponent;
//# sourceMappingURL=CharacterSplineClimbComponent.js.map
