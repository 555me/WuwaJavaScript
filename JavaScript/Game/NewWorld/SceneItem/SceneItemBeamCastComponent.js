"use strict";
var SceneItemBeamCastComponent_1, __decorate = this && this.__decorate || function(t, e, i, s) {
    var h, o = arguments.length,
        r = o < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(h = t[a]) && (r = (o < 3 ? h(r) : 3 < o ? h(e, i, r) : h(e, i)) || r);
    return 3 < o && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemBeamCastComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    LevelGamePlayController_1 = require("../../LevelGamePlay/LevelGamePlayController"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    SceneInteractionManager_1 = require("../../Render/Scene/Interaction/SceneInteractionManager"),
    ColorUtils_1 = require("../../Utils/ColorUtils"),
    RoleTriggerController_1 = require("../Character/Role/RoleTriggerController"),
    MANUAL_DELAY_UPDATE_MS = 100,
    BEAM_WALL_OVERLAP_RANGE_OFFSET = 20;
class BeamCastInfo {
    constructor(t, e, i, s, h) {
        this.BeamStartPosRel = Vector_1.Vector.Create(), this.BeamEndPosRel = Vector_1.Vector.Create(), this.BeamSpinePointStartPosRel = Vector_1.Vector.Create(), this.BeamSpinePointEndPosRel = Vector_1.Vector.Create(), this.TraceStartRel = Vector_1.Vector.Create(), this.TraceEndRel = Vector_1.Vector.Create(), this.BeamSplineActor = void 0, this.BeamSplineComp = void 0, this.BeamEffectHandle = void 0, this.HitEffectHandle = void 0, this.StartEffectHandle = void 0, this.CastingEntity = void 0, this.CastingActor = void 0, this.BeamLen = 0, this.BeamStartPosRel = Vector_1.Vector.Create(t), this.BeamEndPosRel = Vector_1.Vector.Create(e), this.TraceStartRel = Vector_1.Vector.Create(i), this.TraceEndRel = Vector_1.Vector.Create(s), this.BeamSpinePointStartPosRel = Vector_1.Vector.Create(), e.Subtraction(t, this.BeamSpinePointEndPosRel), this.BeamStartPosRel.Y = h, this.BeamEndPosRel.Y = h, this.TraceStartRel.Y = h, this.TraceEndRel.Y = h
    }
}
let SceneItemBeamCastComponent = SceneItemBeamCastComponent_1 = class SceneItemBeamCastComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.Lo = void 0, this.EIe = void 0, this.vtn = void 0, this.mBe = void 0, this.Lie = void 0, this.Hte = void 0, this.Smn = void 0, this.Imn = -0, this.Tmn = void 0, this.mWi = void 0, this.Rmn = -0, this.bmn = void 0, this.Uai = !1, this.j4a = void 0, this.nxe = 1, this.n$m = 0, this.s$m = 0, this.a$m = [], this.h$m = 0, this.l$m = void 0, this._$m = void 0, this.u$m = 0, this.c$m = !1, this.c$l = void 0, this.d$m = void 0, this.Rnn = () => {
            this.Uai = !0, this.mBe.IsInState(0) || this.g_n(), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this.g_n) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this.g_n)
        }, this.g_n = () => {
            this.Gmn()
        }, this.Nmn = (t, e) => {
            var i = this.ftn(e);
            i && i.Id === this.Entity.Id || (t ? (this.Tmn.add(e), i && e === ControllerHolder_1.ControllerHolder.RoleTriggerController.GetMyRoleTrigger() && this.m$m(i)) : this.Tmn.delete(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 39, "[BeamCastComp] OnActorOverlapCallback", ["isEnter", t], ["actor", e.GetName()]), this.Gmn(), 1 === this.n$m && this.W4a())
        }, this.f$m = () => {
            var t, e = ActorSystem_1.ActorSystem.Get(UE.BP_BasePathLine_C.StaticClass(), this.Hte.Owner.D_GetTransform());
            e?.IsValid() ? (((t = this.a$m[this.h$m]).BeamSplineActor = e).K2_AttachToActor(this.Hte.Owner, void 0, 2, 2, 2, !1), e.D_K2_SetActorRelativeLocation(t.BeamStartPosRel.ToUeVector(), !1, void 0, !1), (e = e.GetComponentByClass(UE.SplineComponent.StaticClass())).ClearSplinePoints(), e.D_SetSplinePoints(this.bmn, 0, !0), t.BeamSplineComp = e, this.jDg(this.h$m), this.h$m++, this.h$m >= this.n$m && this.l$m && (TimerSystem_1.TimerSystem.Remove(this.l$m), this.l$m = void 0, this.c$m) && this.g$m()) : this.C$m("[BeamCastComp] BeamSplineActor创建失败")
        }, this.u$l = (t, e, i, s) => {
            this.d$m?.has(s) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 93, "[BeamCastComp] TraceHitResultHandle 处理异步Trace结果", ["frame", i], ["index", s], ["hitResult", e.HitResult], ["isHit", t]), i = this.d$m.get(s)[0], this.Kmn(e, i), e.ClearCacheData(), this.d$m?.delete(s))
        }
    }
    OnInitData(t) {
        this.EIe = this.Entity.GetComponent(0);
        t = t.GetParam(SceneItemBeamCastComponent_1)[0];
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "[BeamCastComp] 组件配置缺失", ["PbDataId", this.EIe?.GetPbDataId()]), !1;
        this.Lo = t;
        t = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.Lo.TargetState);
        if (!t) return !1;
        this.Imn = t, this.Rmn = this.Lo.Range.Height;
        var t = Vector_1.Vector.Create(),
            e = (t.FromConfigVector(this.Lo.Range.Center), this.Lo.BeamLayout ? this.Lo.BeamLayout.Type === IComponent_1.EBeamLayoutType.BeamWall && (this.n$m = this.Lo.BeamLayout.Count, this.s$m = this.Lo.BeamLayout.Distance) : this.n$m = 1, Vector_1.Vector.Create()),
            i = Vector_1.Vector.Create(),
            s = (e.FromConfigVector(t), i.FromConfigVector(t), e.Z -= this.Lo.Range.Height / 2 - this.Lo.Range.Radius, i.Z += this.Lo.Range.Height / 2 - this.Lo.Range.Radius, Vector_1.Vector.Create()),
            h = Vector_1.Vector.Create();
        s.FromConfigVector(t), h.FromConfigVector(t), s.Z -= this.Lo.Range.Height / 2, h.Z = s.Z;
        for (let t = 0; t < this.n$m; t++) {
            var o = new BeamCastInfo(s, h, e, i, this.s$m * t);
            this.a$m.push(o)
        }
        return this.bmn = UE.NewArray(UE.VectorDouble), this.bmn.Add(e.ToUeVector()), this.bmn.Add(i.ToUeVector()), this.c$l = (0, puerts_1.toManualReleaseDelegate)(this.u$l), this.d$m = new Map, !0
    }
    OnStart() {
        return this.vtn = this.Entity.GetComponent(91), this.mBe = this.Entity.GetComponent(144), this.Hte = this.Entity.GetComponent(214), this.Lie = this.Entity.GetComponent(208), this.vtn && this.mBe && this.Hte && this.Lie ? (this.Tmn = new Set, EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "[BeamCastComp] 组件缺失", ["PbDataId", this.EIe?.GetPbDataId()], ["RangeComponent", !!this.vtn], ["SceneItemStateComponent", !!this.mBe], ["SceneItemActorComponent", !!this.Hte], ["EntityCommonTagComponent", !!this.Lie]), !1)
    }
    OnActivate() {
        this.Omn("[BeamCastComp] 初始停止Tick");
        var t = this.Entity.GetComponent(133)?.CurrentTimeScale ?? 1;
        this.nxe = this.TimeDilation * t, this.Hte.GetIsSceneInteractionLoadCompleted() ? this.Rnn() : EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn)
    }
    OnEnd() {
        this.Q4a(), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this.g_n) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemStateChange, this.g_n);
        for (const t of this.a$m) t.BeamSplineActor?.IsValid() && (t.BeamSplineActor.K2_DetachFromActor(), ActorSystem_1.ActorSystem.Put("SceneItemBeamCastComponent.OnEnd", t.BeamSplineActor)), t.BeamEffectHandle && EffectSystem_1.EffectSystem.IsValid(t.BeamEffectHandle) && EffectSystem_1.EffectSystem.StopEffectById(t.BeamEffectHandle, "[BeamCastComp.OnEnd]", !0), t.HitEffectHandle && EffectSystem_1.EffectSystem.IsValid(t.HitEffectHandle) && EffectSystem_1.EffectSystem.StopEffectById(t.HitEffectHandle, "[BeamCastComp.OnEnd]", !0), t.StartEffectHandle && EffectSystem_1.EffectSystem.IsValid(t.StartEffectHandle) && EffectSystem_1.EffectSystem.StopEffectById(t.StartEffectHandle, "[BeamCastComp.OnEnd]", !0);
        return this.a$m = [], this.bmn.Empty(), this.Tmn = void 0, this.mWi = void 0, this.l$m && (TimerSystem_1.TimerSystem.Remove(this.l$m), this.l$m = void 0), this._$m && (TimerSystem_1.TimerSystem.Remove(this._$m), this._$m = void 0), this.d$m?.clear(), this.h$m = 0, this.u$m = 0, (this.c$m = !1, puerts_1.releaseManualReleaseDelegate)(this.u$l), !(this.c$l = void 0)
    }
    OnTick(t) {
        !this.kmn() || this.Tmn.size < 0 || this.Fmn(!1)
    }
    OnChangeTimeDilation(t) {
        var e = this.Entity.GetComponent(133)?.CurrentTimeScale ?? 1;
        this.nxe = t * e;
        for (const i of this.a$m) i.BeamEffectHandle && EffectSystem_1.EffectSystem.IsValid(i.BeamEffectHandle) && EffectSystem_1.EffectSystem.SetTimeScale(i.BeamEffectHandle, this.nxe), i.HitEffectHandle && EffectSystem_1.EffectSystem.IsValid(i.HitEffectHandle) && EffectSystem_1.EffectSystem.SetTimeScale(i.HitEffectHandle, this.nxe), i.StartEffectHandle && EffectSystem_1.EffectSystem.IsValid(i.StartEffectHandle) && EffectSystem_1.EffectSystem.SetTimeScale(i.StartEffectHandle, this.nxe)
    }
    Gmn() {
        this.kmn() ? (this.Vmn(), this.p$m(), 1 < this.n$m ? (this.c$m = !0, this.g$m()) : this.Tmn.size < 0 ? this.Omn("[BeamCastComp] 范围内无Actor，停止Tick") : this.Hmn()) : (this.v$m(), this.jmn(), this.WUn(-1), this.Omn("[BeamCastComp] 不在活跃状态，停止Tick"))
    }
    kmn() {
        return this.Uai && this.Lie.HasTag(this.Imn)
    }
    Wmn() {
        return void 0 === this.Smn
    }
    Hmn() {
        this.Wmn() || (this.Enable(this.Smn, "SceneItemBeamCastComponent.EnableTraceTick"), this.Smn = void 0)
    }
    Omn(t) {
        this.Wmn() && (this.Smn = this.Disable(t))
    }
    W4a() {
        this.j4a && TimerSystem_1.GameplayTimerSystem.Has(this.j4a) && (TimerSystem_1.GameplayTimerSystem.Remove(this.j4a), this.j4a = void 0), this.j4a = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.kmn() && (this.Fmn(!1), this.j4a = void 0)
        }, MANUAL_DELAY_UPDATE_MS)
    }
    Q4a() {
        this.j4a && TimerSystem_1.GameplayTimerSystem.Has(this.j4a) && TimerSystem_1.GameplayTimerSystem.Remove(this.j4a), this.j4a = void 0
    }
    WYr(t, e) {
        if (!this.mWi) {
            this.mWi = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.mWi.bIsSingle = !0, this.mWi.ActorsToIgnore.Empty();
            var i = SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionAllActorsInLevel(this.Hte.GetSceneInteractionLevelHandleId());
            if (i)
                for (let t = 0; t < i.Num(); t++) this.mWi.ActorsToIgnore.Add(i.Get(t));
            this.mWi.bIgnoreSelf = !0, this.mWi.Radius = this.Lo.Range.Radius;
            var s = UE.NewArray(UE.BuiltinByte),
                s = (s.Add(QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), s.Add(QueryTypeDefine_1.KuroObjectTypeQuery.WorldDynamic), this.Lo?.IgnoreMonsterCollision || s.Add(QueryTypeDefine_1.KuroObjectTypeQuery.PawnMonster), (0, puerts_1.$ref)(s));
            this.mWi.SetObjectTypesQuery(s)
        }
        this.mWi.WorldContextObject = this.Hte.Owner;
        s = MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.TransformPosition(this.Hte.ActorLocationProxy, this.Hte.ActorRotationProxy, this.Hte.ActorScaleProxy, t, s), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.mWi, s), t = MathUtils_1.MathUtils.CommonTempVector;
        MathUtils_1.MathUtils.TransformPosition(this.Hte.ActorLocationProxy, this.Hte.ActorRotationProxy, this.Hte.ActorScaleProxy, e, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.mWi, t)
    }
    Fmn(t) {
        this.u$m >= this.a$m.length || (this.WYr(this.a$m[this.u$m].TraceStartRel, this.a$m[this.u$m].TraceEndRel), t ? (t = TraceElementCommon_1.TraceElementCommon.AsyncSphereTrace(this.mWi, "[BeamCastComp.TraceAndUpdate]", this.c$l), this.d$m.set(t.Index, [this.u$m, t]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 93, "[BeamCastComp] TraceAndUpdate 发起异步Trace", ["frame", t.Frame], ["index", t.Index], ["CurTraceIndex", this.u$m])) : (TraceElementCommon_1.TraceElementCommon.SphereTrace(this.mWi, "[BeamCastComp.TraceAndUpdate]"), this.Kmn(this.mWi, this.u$m)), this.u$m++, this.u$m >= this.n$m && (this.u$m = 0, this._$m && (TimerSystem_1.TimerSystem.Remove(this._$m), this._$m = void 0), this.c$m = !1), this.mWi.ClearCacheData())
    }
    Kmn(t, e, i, s) {
        if (!(e >= this.a$m.length)) {
            var h = this.a$m[e],
                o = t?.HitResult;
            if (o?.bBlockingHit) {
                let e = this.Rmn,
                    i = void 0;
                for (let t = 0; t < o.GetHitCount(); ++t) {
                    var r, a, n, _ = o.Actors.Get(t);
                    _?.IsValid() && ((r = this.ftn(_)) && r.Id === this.Entity.Id || (r = o.ImpactPointX_Array.Get(t), a = o.ImpactPointY_Array.Get(t), n = o.ImpactPointZ_Array.Get(t), r = Vector_1.Vector.Create(r, a, n), a = MathUtils_1.MathUtils.CommonTempVector, MathUtils_1.MathUtils.InverseTransformPosition(this.Hte.ActorLocationProxy, this.Hte.ActorRotationProxy, this.Hte.ActorScaleProxy, r, a), (n = a.Z - h.BeamStartPosRel.Z) < 0) || n > e || (i = _, e = n))
                }
                h.CastingActor = i, h.BeamLen = e
            } else h.CastingActor = void 0, h.BeamLen = i ?? this.Rmn;
            s || (this.Xmn(e), this.KUn(e)), this.y$m(e)
        }
    }
    S$m(t) {
        var e, i, s;
        this.vtn && (s = this.a$m[t].BeamLen + BEAM_WALL_OVERLAP_RANGE_OFFSET, s = Math.min(s, this.Rmn), this.Lo?.BeamLayout ? this.Lo?.BeamLayout?.Type === IComponent_1.EBeamLayoutType.BeamWall && ((e = {
            ...this.Lo.Range.Center
        }).Z -= .5 * (this.Rmn - s), e.Y = t * this.s$m, (i = Vector_1.Vector.Create()).FromConfigVector(e), e = new UE.VectorDouble(this.Lo.Range.Radius, this.Lo.Range.Radius, .5 * s), this.vtn.UpdateCombinationBoxRange(t, i.ToUeVector(), e)) : ((t = {
            ...this.Lo.Range.Center
        }).Z -= .5 * (this.Rmn - s), i = {
            Type: "Cylinder",
            Center: t,
            Radius: this.Lo.Range.Radius,
            Height: s
        }, this.vtn.UpdateCylinderShape(i)))
    }
    jmn() {
        var t = !!this.Lo?.DelayDestroyEffect;
        let e = 0;
        for (const i of this.a$m) this.Kmn(void 0, e, t ? i.BeamLen : 0, !0), i.BeamEffectHandle && EffectSystem_1.EffectSystem.IsValid(i.BeamEffectHandle) && EffectSystem_1.EffectSystem.StopEffectById(i.BeamEffectHandle, "[BeamCastComp.StopBeam]", !t), i.StartEffectHandle && EffectSystem_1.EffectSystem.IsValid(i.StartEffectHandle) && EffectSystem_1.EffectSystem.StopEffectById(i.StartEffectHandle, "[BeamCastComp.StopBeam]", !t), i.StartEffectHandle = void 0, i.BeamEffectHandle = void 0, e++
    }
    jDg(t) {
        var e, i, s, h;
        !this.Hte?.Owner || !(e = this.Lo.StartEffectPath) || (t = this.a$m[t]).StartEffectHandle && EffectSystem_1.EffectSystem.IsValid(t.StartEffectHandle) || (h = (i = this.Hte.ActorTransform).TransformPosition(t.TraceStartRel.ToUeVector()), s = i.TransformPosition(t.TraceEndRel.ToUeVector()), s = Vector_1.Vector.Create(s.op_Subtraction(h)), s = MathUtils_1.MathUtils.GetAngleByVectorDot(Vector_1.Vector.LeftVectorProxy, s), s = new UE.Rotator(0, s, 0), s = new UE.TransformDouble(s, h, i.GetScale3D()), h = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, s, e, "[BeamCastComp.UpdateHitEffect]", new EffectContext_1.EffectContext(this.Entity.Id)), EffectSystem_1.EffectSystem.IsValid(h) ? (EffectSystem_1.EffectSystem.SetTimeScale(h, this.nxe), EffectSystem_1.EffectSystem.GetEffectActor(h).K2_AttachToActor(this.Hte.Owner, void 0, 1, 1, 1, !1), t.StartEffectHandle = h) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "[BeamCastComp] HitEffect创建失败", ["PbDataId", this.EIe?.GetPbDataId()]))
    }
    hst(t) {
        var e, i, s, h;
        !this.Hte?.Owner || !(e = this.Lo.HitEffectPath) || (t = this.a$m[t]).HitEffectHandle && EffectSystem_1.EffectSystem.IsValid(t.HitEffectHandle) || (h = (i = this.Hte.ActorTransform).TransformPosition(t.BeamEndPosRel.ToUeVector()), s = MathUtils_1.MathUtils.CommonTempQuat, Vector_1.Vector.UpVectorProxy.ToOrientationQuat(s), s = i.TransformRotation(s.ToUeQuat()), s = new UE.TransformDouble(s, h, i.GetScale3D()), h = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, s, e, "[BeamCastComp.UpdateHitEffect]", new EffectContext_1.EffectContext(this.Entity.Id)), EffectSystem_1.EffectSystem.IsValid(h) ? (EffectSystem_1.EffectSystem.SetTimeScale(h, this.nxe), EffectSystem_1.EffectSystem.GetEffectActor(h).K2_AttachToActor(this.Hte.Owner, void 0, 1, 1, 1, !1), t.HitEffectHandle = h) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, "[BeamCastComp] HitEffect创建失败", ["PbDataId", this.EIe?.GetPbDataId()]))
    }
    WUn(t) {
        if (-1 === t)
            for (const e of this.a$m) e.HitEffectHandle && EffectSystem_1.EffectSystem.IsValid(e.HitEffectHandle) && EffectSystem_1.EffectSystem.StopEffectById(e.HitEffectHandle, "[BeamCastComp.StopHitEffect]", !0), e.HitEffectHandle = void 0;
        else {
            const e = this.a$m[t];
            e.HitEffectHandle && EffectSystem_1.EffectSystem.IsValid(e.HitEffectHandle) && (EffectSystem_1.EffectSystem.StopEffectById(e.HitEffectHandle, "[BeamCastComp.StopHitEffect]", !0), e.HitEffectHandle = void 0)
        }
    }
    Xmn(t) {
        t = this.a$m[t];
        if (t.BeamEndPosRel.Z = t.BeamStartPosRel.Z + t.BeamLen, t.BeamSpinePointEndPosRel.Z = t.BeamSpinePointStartPosRel.Z + t.BeamLen, this.bmn.Empty(), this.bmn.Add(t.BeamSpinePointStartPosRel.ToUeVector()), this.bmn.Add(t.BeamSpinePointEndPosRel.ToUeVector()), t.BeamSplineActor?.IsValid() && t.BeamSplineComp?.IsValid()) {
            if (t.BeamEffectHandle && EffectSystem_1.EffectSystem.IsValid(t.BeamEffectHandle)) EffectSystem_1.EffectSystem.SetEffectIgnoreVisibilityOptimize(t.BeamEffectHandle, 0 < t.BeamLen);
            else {
                var e = this.Lo.EffectPath;
                if (e) {
                    e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t.BeamSplineActor.D_GetTransform(), e, "[BeamCastComp.SpawnSingleBeam]", new EffectContext_1.EffectContext(this.Entity.Id));
                    if (!EffectSystem_1.EffectSystem.IsValid(e)) return void this.C$m("[BeamCastComp] BeamEffect创建失败");
                    EffectSystem_1.EffectSystem.SetTimeScale(e, this.nxe), t.BeamEffectHandle = e, EffectSystem_1.EffectSystem.GetEffectActor(e).K2_AttachToActor(t.BeamSplineActor, void 0, 2, 2, 2, !1), EffectSystem_1.EffectSystem.SetEffectIgnoreVisibilityOptimize(t.BeamEffectHandle, 0 < t.BeamLen)
                }
            }
            t.BeamSplineComp.D_SetSplinePoints(this.bmn, 0, !0)
        }
    }
    KUn(t) {
        var e, i;
        this.Hte?.Owner?.IsValid() && ((e = this.a$m[t]).BeamLen >= this.Rmn ? this.WUn(t) : (this.hst(t), e.HitEffectHandle && EffectSystem_1.EffectSystem.IsValid(e.HitEffectHandle) && (t = EffectSystem_1.EffectSystem.GetEffectActor(e.HitEffectHandle)) && ((i = MathUtils_1.MathUtils.CommonTempRotator).Set(90, 0, 0), t.D_K2_SetActorRelativeLocation(e.BeamEndPosRel.ToUeVector(), !1, void 0, !1), t.K2_SetActorRelativeRotation(i.ToUeRotator(), !1, void 0, !1))))
    }
    y$m(t) {
        var e = this.a$m[t],
            i = this.EIe.GetEntityOnlineInteractType(),
            i = LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(i, !1),
            s = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id),
            h = this.ftn(e.CastingActor);
        this.S$m(t), !e.CastingEntity?.Valid || h?.Valid && h.Id === e.CastingEntity.Id || (t = e.CastingEntity.Entity, e.CastingEntity = void 0, i && EventSystem_1.EventSystem.EmitWithTarget(t, EventDefine_1.EEventName.BeamCastStop, s)), h?.Valid && !e.CastingEntity?.Valid && (t = h.Entity, e.CastingEntity = h, i) && EventSystem_1.EventSystem.EmitWithTarget(t, EventDefine_1.EEventName.BeamCastStart, s)
    }
    ftn(t) {
        if (t?.IsValid()) return UE.KismetMathLibrary.EqualEqual_ObjectObject(t, RoleTriggerController_1.RoleTriggerController.GetMyRoleTrigger()) ? ModelManager_1.ModelManager.CreatureModel.GetEntityById(Global_1.Global.BaseCharacter.EntityId) : ModelManager_1.ModelManager.CreatureModel.GetEntityByChildActor(t)
    }
    ToggleDebugMode(t) {
        this.mWi && (t && (this.mWi.DrawTime = .5, TraceElementCommon_1.TraceElementCommon.SetTraceColor(this.mWi, ColorUtils_1.ColorUtils.LinearGreen), TraceElementCommon_1.TraceElementCommon.SetTraceHitColor(this.mWi, ColorUtils_1.ColorUtils.LinearRed)), this.mWi.SetDrawDebugTrace(t ? 2 : 0))
    }
    Vmn() {
        !this.Hte?.Owner || this.h$m >= this.n$m || (1 < this.n$m ? this.h$m < this.n$m && !this.l$m && (this.l$m = TimerSystem_1.TimerSystem.Loop(this.f$m, MANUAL_DELAY_UPDATE_MS, this.n$m)) : (this.f$m(), this.Fmn(!1)))
    }
    C$m(t) {
        Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 39, t, ["PbDataId", this.EIe?.GetPbDataId()]), this.l$m && (TimerSystem_1.TimerSystem.Remove(this.l$m), this.l$m = void 0)
    }
    g$m() {
        !this.c$m || this.h$m < this.n$m || !this.kmn() || (this._$m && (TimerSystem_1.TimerSystem.Remove(this._$m), this._$m = void 0), this.u$m = 0, this.d$m?.clear(), this._$m = TimerSystem_1.TimerSystem.Loop(() => {
            this.Fmn(!0)
        }, TimerSystem_1.MIN_TIME, this.n$m))
    }
    m$m(t) {
        var e;
        this.Lo?.TriggerActions?.length && Global_1.Global.BaseCharacter?.EntityId === t.Id && ((e = Protocol_1.Aki.Protocol.l2m.create()).F4n = MathUtils_1.MathUtils.NumberToLong(this.EIe.GetCreatureDataId()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 93, "玩家接触光线，发送触发行为请求", ["实体Id", this.Entity.Id], ["进入光线角色实体Id", t.Id], ["实体CreatureDataId", this.EIe.GetCreatureDataId()]), Net_1.Net.Call(16435, e, t => {
            t && (t.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 93, "玩家接触光线，收到触发行为请求的答复，请求失败", ["实体Id", this.Entity.Id], ["错误码", t.Cvs]) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 93, "玩家接触光线，收到触发行为请求的答复，请求成功", ["实体Id", this.Entity.Id]))
        }))
    }
    p$m() {
        EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn) || EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn)
    }
    v$m() {
        this.Tmn && this.Tmn.clear(), EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn)
    }
};
SceneItemBeamCastComponent = SceneItemBeamCastComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(227)], SceneItemBeamCastComponent), exports.SceneItemBeamCastComponent = SceneItemBeamCastComponent;
//# sourceMappingURL=SceneItemBeamCastComponent.js.map