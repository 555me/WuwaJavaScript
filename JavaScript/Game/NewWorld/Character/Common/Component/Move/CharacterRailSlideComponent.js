"use strict";
var CharacterRailSlideComponent_1, __decorate = this && this.__decorate || function (t, i, e, s) {
    var h, a = arguments.length,
        o = a < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, i, e, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(h = t[r]) && (o = (a < 3 ? h(o) : 3 < a ? h(i, e, o) : h(i, e)) ||
            o);
    return 3 < a && o && Object.defineProperty(i, e, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterRailSlideComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Time_1 = require("../../../../../../Core/Common/Time"),
    EntityComponent_1 = require("../../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    SplineCurve_1 = require("../../../../../../Core/Utils/Curve/SplineCurve"),
    MathCommon_1 = require("../../../../../../Core/Utils/Math/MathCommon"),
    Quat_1 = require("../../../../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../../../../GlobalData"),
    InputEnums_1 = require("../../../../../Input/InputEnums"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ColorUtils_1 = require("../../../../../Utils/ColorUtils"),
    GravityUtils_1 = require("../../../../../Utils/GravityUtils"),
    CharacterUnifiedStateTypes_1 = require("../Abilities/CharacterUnifiedStateTypes"),
    CharacterRailSlideDefine_1 = require("./CharacterRailSlideDefine"),
    CustomMovementDefine_1 = require("./CustomMovementDefine"),
    keepRailSlideCue = [640018015, 640018016],
    leaveRailSlideCue = [640018019, 640018020],
    landRailSlideCue = [640018017, 640018018],
    PROFILE_KEY = "RailSlide",
    DEBUG_RADIUS = 20,
    DEBUG_DURATION = 15,
    DEBUG_SEGMENTS = 10,
    TEN_MS = 166,
    MS_TO_SECOUND = .001,
    SECOUND_TO_MS = 1e3,
    CENTIMETER_TO_METER = .01,
    GRAVITY_ACCELERATION_RECIPROCAL = 1 / 980,
    HEIGHT_LIMIT = 800,
    CHECK_RAIL_INTERNAL_TIME = 100,
    KATIXIYA_ROLE_ID = 1409,
    MIN_ENTER_RAIL_DISTANCE = 100;
let CharacterRailSlideComponent = CharacterRailSlideComponent_1 =
    class CharacterRailSlideComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.zPp = Quat_1.Quat.Create(), this.Hte = void 0, this.Lie = void 0, this.mBe =
                void 0, this.oRe = void 0, this.aeu = void 0, this.Tb1 = !1, this.jsu = !1, this.hYu = !1, this
                .bb1 = !1, this.Rb1 = !1, this.RPg = !1, this.Uj1 = void 0, this.Ab1 = void 0, this.Pb1 = new Map,
                this.Shf = [], this.Wnr = Vector_1.Vector.Create(), this.Lz = Vector_1.Vector.Create(), this.Tz =
                Vector_1.Vector.Create(), this.fHo = Vector_1.Vector.Create(), this.pHo = Vector_1.Vector.Create(),
                this.vHo = Vector_1.Vector.Create(), this.Z_e = Transform_1.Transform.Create(), this.az = Quat_1
                .Quat.Create(), this.Gue = Rotator_1.Rotator.Create(), this.EPn = Rotator_1.Rotator.Create(), this
                .tUg = void 0, this.LPg = (t, i) => {
                    this.Ab1 && (t ? (t = this.wPg(), this.Bb1(t, "定点抛物线跳跃")) : (t = this._z1(i, !0), this.Bb1(t,
                        "轨道自由抛物线跳跃")), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42,
                        "[RailSlide] 轨道自由/定点起跳", ["railId", i], ["JumpBlendTime", this.Uj1.JumpBlendTime])
                }, this.xb1 = 0, this.ffu = 0, this.w91 = 0, this.spu = new Map, this.ero = (t, i, e) => {
                    var s = this.Uj1?.InterruptSkillList.includes(i);
                    t === this.Entity.Id && s ? this.SetExitSplineRailSlide("使用了技能" + i) : s || Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("AI", 42,
                            "[RailSlide] 使用了技能，但不在打断列表中，不打断滑轨，如有需要请手动添加到BP_RailSlideConfig", ["SkillId", i])
                }, this.OnTeleportStart = () => {
                    this.SetExitSplineRailSlide("触发传送")
                }, this.hJl = () => {
                    this.SetExitSplineRailSlide("角色死亡")
                }, this.heu = !1, this.leu = 0
        }
        static get Dependencies() {
            return [3, 192, 189]
        }
        OnStart() {
            return this.Hte = this.Entity.GetComponent(3), this.Lie = this.Entity.GetComponent(221), this.mBe = this
                .Entity.GetComponent(189), this.oRe = this.Entity.GetComponent(191), this.aeu = this.Entity
                .GetComponent(242), !0
        }
        OnEnd() {
            return this.Ob1(), !0
        }
        OnTick(t) {
            0 !== t && this.Tb1 && (this.jsu || (t = Math.min(t * ModelManager_1.ModelManager.CharacterModel
                    .InverseSelfCenteredTimeDilation, TEN_MS), this.sRc(t), this.Db1(t), this.Wnr.DeepCopy(
                    this.Hte.ActorLocationProxy)), this.jsu ? (Vector_1.Vector.VectorPlaneProject(this.Hte
                        .ActorForwardProxy, this.Hte.ActorGravityDirectProxy, this.Lz), this.Hte
                    ?.SetInputDirect(this.Lz), this.Hte?.SetInputFacing(this.Lz), this.Ob1()) : this.Hte
                ?.ClearInput(!0, !1))
        }
        StartRailSlide(t, i, e) {
            if (this.Tb1) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 42, "[RailSlide] 重复触发进入轨道滑行");
            else if (this.Uj1 = this.Bj1(i), this.Uj1 && (this.Bb1(this.lz1(t), "进入轨道滑行"), this.Ab1)) {
                this.Hte?.Actor.KuroSetMovementMode({
                        Mode: 3,
                        Context: "[CharacterRailSlideComponent.StartRailSlide] Reset MovementMode"
                    }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ForceReleaseInput,
                        "CharacterRailSlideComponent.StartRailSlide"), this.jsu = !1, this.hYu = !1, this.Tb1 = !0,
                    this.xb1 = 0, this.mCu(), this.Lie.AddTag(-1697149502), this.Entity.GetComponent(50)
                    ?.SetLockedRotation(!0), this.Wnr.DeepCopy(this.Hte.ActorLocationProxy), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("Movement", 42, "[RailSlide] 开始轨道滑行");
                i = this.Entity?.GetComponent(44);
                i && 4 === this.Ab1?.Params?.RailType && i.StopAllSkills("开始轨道移动"), EventSystem_1.EventSystem.Add(
                        EventDefine_1.EEventName.CharUseSkill, this.ero), EventSystem_1.EventSystem.Add(
                        EventDefine_1.EEventName.TeleportStart, this.OnTeleportStart), EventSystem_1.EventSystem
                    .AddWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.hJl);
                for (const s of this.Uj1.TagList) this.Lie?.AddTag(s);
                e && this.Shf.push(e)
            }
        }
        SetExitSplineRailSlide(t, i = !0) {
            this.jsu = !0, this.hYu = i, Log_1.Log.CheckInfo() && Log_1.Log.Info("Movement", 42,
                "[RailSlide] 退出轨道滑行", ["Context", t])
        }
        Ob1() {
            if (this.Tb1) {
                if (this._eu(!0), this.Uj1?.TagList)
                    for (const t of this.Uj1.TagList) this.Lie?.RemoveTag(t);
                this.Uj1 = void 0, this.Ab1 = void 0, this.bb1 = !1, this.Tb1 = !1, this.xb1 = 0, this.mCu(), this
                    .iUg(), this.Entity?.GetComponent(50)
                    ?.SetLockedRotation(!1), this.Hte && this.mBe?.PositionState === CharacterUnifiedStateTypes_1
                    .ECharPositionState.RailSlide && (this.IJr() ? (this.Hte?.Actor.KuroSetMovementMode({
                        Mode: 1,
                        Context: "[CharacterRailSlideComponent.ExitSplineRailSlide] Walking"
                    }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                        "[RailSlide] 退出轨道滑行，Walking")) : (this.Hte?.Actor.KuroSetMovementMode({
                        Mode: 3,
                        Context: "[CharacterRailSlideComponent.ExitSplineRailSlide] Falling"
                    }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                        "[RailSlide] 退出轨道滑行，Falling"))), this.Sgn(), EventSystem_1.EventSystem.Remove(EventDefine_1
                        .EEventName.CharUseSkill, this.ero), EventSystem_1.EventSystem.Remove(EventDefine_1
                        .EEventName.TeleportStart, this.OnTeleportStart), EventSystem_1.EventSystem
                    .RemoveWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.hJl);
                for (const i of this.Shf) i?.(this.hYu);
                this.Shf = [], this.jsu = !1, this.hYu = !1
            }
        }
        iUg() {
            this.Lie?.RemoveTag(-1697149502), this.Lie?.RemoveTag(-1254507003), this.Lie?.RemoveTag(-814414577),
                this.Lie?.RemoveTag(-148867349)
        }
        Sgn() {
            var t, i;
            this.Hte?.MoveComp && (t = this.Hte?.MoveComp.GravityUp, this.Lz.DeepCopy(this.Hte.ActorForwardProxy),
                    i = this.Hte.ActorRightProxy, Vector_1.Vector.VectorPlaneProject(this.Lz, t, this.Tz), this.Tz
                    .IsNearlyZero() && i.CrossProduct(t, this.Tz), MathUtils_1.MathUtils.LookRotationForwardFirst(
                        this.Tz, t, this.Gue), i = this.oRe?.GetMeshTransform(), this.Hte.SetActorRotation(this.Gue
                        .ToUeRotator(), "ExitRailSlide.SetActorRotation", !1), this.oRe) && i && this.oRe
                ?.SetModelBuffer(i, 100)
        }
        qb1() {
            var t;
            this.bb1 || (this.Uj1?.LandBlendTime || 0 === this.Ab1?.Params?.RailType || 4 === this.Ab1?.Params
                    ?.RailType) && (this.Lie.AddTag(-1254507003), this.Hte?.Actor.KuroSetMovementMode({
                    Mode: 6,
                    CustomMode: CustomMovementDefine_1.CUSTOM_MOVEMENTMODE_RAIL_SLIDE,
                    Context: "[CharacterRailSlideComponent.EnterSplineRailSlide]"
                }), this.bb1 = !0, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入轨道"),
                this.Ab1 && (!this.Rb1 && this.Ab1.InAir ? (t = this.tUg ?? this.Ab1.GetDefaultTriggerKey(), Log_1
                        .Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 滑轨跳跃", ["Key", t]), this
                        .Rb1 = !0, this.u_g(-814414577, !1, "滑轨跳跃"), "Jump" === t ? this.u_g(1442654313, !1,
                            "滑轨跳跃.前向") : "Right" === t ? this.u_g(-1810035083, !1, "滑轨跳跃.右侧") : Log_1.Log
                        .CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 左侧滑轨跳跃 [没有tag]")) : this
                    .Rb1 && !this.Ab1.InAir && (this.Rb1 = !1, this.tUg = void 0, this.u_g(-814414577, !0, "滑轨跳跃"),
                        this.u_g(1442654313, !0, "滑轨跳跃.前向"), this.u_g(-1810035083, !0, "滑轨跳跃.右侧")))
        }
        lz1(t) {
            var i = this.Gb1(t);
            if (0 === (i?.RailSplineEntityId ?? t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                "[RailSlide] 没有样条配置");
            else {
                var e = this.Fb1(i?.RailSplineEntityId ?? t);
                if (e) {
                    var s, h, e = e[0],
                        a = Vector_1.Vector.Create(),
                        e = this.Nb1(e, a);
                    if (e) return s = e[0], h = e[1], e = e[2], h = {
                            RailType: 1,
                            JumpType: 2,
                            ConnectionNextRail: t,
                            ConnectionStartDistance: h,
                            RotatorFixedDirection: a
                        }, (a = new CharacterRailSlideDefine_1.RailData(this.Uj1, s, 0, s.GetSplineLength(), h))
                        .SetRailInfo(i, e, this.Ab1), a
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "[RailSlide] 没有样条配置", ["splineId",
                    i?.RailSplineEntityId ?? t
                ])
            }
        }
        _z1(t, i, e = !1) {
            var s = this.Gb1(t);
            if (s) {
                var h = this.Fb1(s.RailSplineEntityId);
                if (h) {
                    e || this.Uj1.SetCurrentFreeJump(i);
                    var i = h[0],
                        h = MathUtils_1.MathUtils.Clamp(this.Ab1?.Speed ?? s.SlideSpeed ?? this.Uj1.InitSpeed, this
                            .Uj1.MinLandSpeed, this.Uj1.MaxLandSpeed),
                        a = Vector_1.Vector.Create(),
                        i = this.Vb1(i, h, a, e);
                    if (i) return e = i[0], i = {
                            RailType: 2,
                            JumpType: 2,
                            ConnectionNextRail: t,
                            ConnectionStartDistance: i[1],
                            RotatorFixedDirection: a,
                            Length: (a = i[2])
                                .Length,
                            AllTime: a.AllTime,
                            Height0: a.Height0,
                            ProjectileA: a.ProjectileA,
                            ProjectileB: a.ProjectileB,
                            JumpTime: 0,
                            LastRate: 0
                        }, (a = new CharacterRailSlideDefine_1.RailData(this.Uj1, e, 0, e.GetSplineLength(), i))
                        .SetRailInfo(s, h, this.Ab1), a
                } else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "[RailSlide] 没有样条配置", ["splineId",
                    s.RailSplineEntityId
                ])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "[RailSlide] 没有轨道配置", ["railId", t])
        }
        wPg() {
            var t = this.Ab1?.RailInfo;
            if (t && this.Ab1?.FallbackLandingPoint) {
                this.Uj1.SetCurrentFreeJump(!0);
                var i, e, s, h = MathUtils_1.MathUtils.Clamp(this.Ab1?.Speed ?? t.SlideSpeed ?? this.Uj1.InitSpeed,
                        this.Uj1.MinLandSpeed, this.Uj1.MaxLandSpeed),
                    a = this.PPg(this.Ab1.FallbackLandingPoint);
                if (a) return i = a[0], e = a[1], a = a[2], s = Vector_1.Vector.Create(), i
                    .GetWorldLocationAtSplinePoint(0, this.Lz), i.GetWorldLocationAtSplinePoint(1, this.Tz),
                    this.Tz.SubtractionEqual(this.Lz), Vector_1.Vector.VectorPlaneProject(this.Tz, this.Hte
                        .ActorGravityDirectProxy, s), e = {
                        RailType: 3,
                        JumpType: 2,
                        ConnectionNextRail: 0,
                        ConnectionStartDistance: e,
                        RotatorFixedDirection: s,
                        Length: a.Length,
                        AllTime: a.AllTime,
                        Height0: a.Height0,
                        ProjectileA: a.ProjectileA,
                        ProjectileB: a.ProjectileB,
                        JumpTime: 0,
                        LastRate: 0
                    }, (s = new CharacterRailSlideDefine_1.RailData(this.Uj1, i, 0, i.GetSplineLength(), e))
                    .SetRailInfo(t, h, this.Ab1), s
            }
        }
        jb1(i, e) {
            var s = this.Gb1(i);
            if (0 === (s?.RailSplineEntityId ?? i)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                "[RailSlide] 没有样条配置");
            else {
                var h = this.Fb1(s?.RailSplineEntityId ?? i);
                if (h) {
                    var a = MathUtils_1.MathUtils.Clamp(this.Ab1?.Speed ?? s?.SlideSpeed ?? this.Uj1.InitSpeed, this
                            .Uj1.MinLandSpeed, this.Uj1.MaxLandSpeed),
                        o = h[0],
                        r = new SplineCurve_1.SplineCurve;
                    r.Init(o.SplineCurves.Position, o.SplineCurves.ReparamTable.Points, o.SplineCurves.Rotation, o
                        .SplineCurves.Scale), h[1] && r.SetSplineTransform(h[1], !1);
                    let t = void 0;
                    t = s ? this.Uj1?.IsControlState ? {
                        RailType: 0,
                        JumpType: 4,
                        DefaultNextRailId: 0,
                        DefaultTriggerKey: "Left",
                        RailId: i
                    } : {
                        RailType: 0,
                        JumpType: 3,
                        DefaultNextRailId: 0,
                        DefaultTriggerKey: "Left",
                        RailId: i
                    } : {
                        RailType: 4,
                        JumpType: 1
                    };
                    o = new CharacterRailSlideDefine_1.RailData(this.Uj1, r, e, r.GetSplineLength(), t);
                    return o.SetRailInfo(s, a, this.Ab1), o.AllowInputChangeRail = !0, Log_1.Log.CheckDebug() &&
                        Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入样条轨道", ["railId", i], ["Speed", a], [
                            "startDist", e
                        ]), this.apu(s?.RailSplineEntityId ?? i), o
                }
                Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "[RailSlide] 没有样条配置", ["splineId", s
                    ?.RailSplineEntityId ?? i
                ])
            }
        }
        OnJump() {
            if (4 === this.Ab1?.Params?.RailType) this.SetExitSplineRailSlide("跳跃输入退出轨道滑行"), this.Shf.push(() => {
                this.Entity.GetComponent(192)
                    .TrySetGlide()
            });
            else if (0 === this.Ab1?.Params?.RailType && this.Ab1.RailInfo?.SlidePerformConfig?.IsAllowJump && !(
                    Time_1.Time.Now - (this.Ab1?.ChangeJumpTime ?? 0) < (this.Uj1?.JumpBlendTime ?? 0))) {
                var i = this.Ab1.Params.RailId;
                let t = this.APg(i);
                (t = !t && this.Pb1.has("Jump") ? this.APg(this.Pb1.get("Jump")[0]) : t) && (this.tUg = "Jump")
            }
        }
        APg(t) {
            if (!this.Ab1) return !1;
            if ((this.Ab1.Spline?.GetSplineLength() ?? 0) <= 0 || !t) return !1;
            let i = !1,
                e = !1;
            return this.DPg() ? (e = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                "[RailSlide] 准备定点起跳")) : this.zDu(t) && (i = !0) && Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI",
                    42, "[RailSlide] 准备同轨道起跳"), !(!i && !e || (this.Ab1.SetChangeJumpState(), this.mCu(), this.xb1 =
                    this.Uj1.JumpBlendTime, this.Uj1.JumpBlendTime > TimerSystem_1.MIN_TIME ? TimerSystem_1
                    .TimerSystem.Delay(() => {
                        this.LPg(e, t)
                    }, this.Uj1.JumpBlendTime) : this.LPg(e, t), 0))
        }
        DPg() {
            return !!("SlopeSlide" === this.Ab1?.RailInfo?.SlidePerformConfig?.Type && this.Ab1?.RailInfo
                ?.SlidePerformConfig.TriggerLandingDistance && this.Ab1.EndDistance - this.Ab1.LastDistance <
                this.Ab1.RailInfo?.SlidePerformConfig.TriggerLandingDistance)
        }
        zDu(t) {
            var i, e;
            return 0 === this.Ab1?.Params?.RailType && !((i = this.Ab1.Spline?.GetSplineLength() ?? 0) <= 0 || !t ||
                !(t = this._z1(t, !0, !0)) || !t.Params || 2 !== t.Params.RailType && 3 !== t.Params.RailType ||
                (e = t.Params.ConnectionStartDistance, t = MIN_ENTER_RAIL_DISTANCE + this.Uj1.LandBlendTime * t
                    .Speed * MS_TO_SECOUND, i <= e) || i - e < t)
        }
        Bb1(t, i) {
            0 === t?.Params?.RailType ? (this.ueu(), this._eu()) : 0 === this.Ab1?.Params?.RailType && (this.ceu(),
                this._eu(!0)), this.Ab1 = t, this.mCu(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement",
                42, "[RailSlide] " + i)
        }
        Hb1(t) {
            if (t && t.CheckEnd() && !(Time_1.Time.Now - (this.Ab1?.ChangeJumpTime ?? 0) < (this.Uj1
                    ?.JumpBlendTime ?? 0))) {
                if (2 === t.Params?.RailType || 3 === t.Params?.RailType || 1 === t.Params?.RailType) {
                    var i = t.Params;
                    if (this.Bb1(this.jb1(i.ConnectionNextRail, i.ConnectionStartDistance), "无缝进入样条"), this.Ab1)
                        return
                }
                0 === t.Params?.RailType && t.Params.DefaultNextRailId && (this.Bb1(this._z1(t.Params
                    .DefaultNextRailId, !1), "切换轨道"), this.Ab1) || this.Ab1?.FallbackLandingPoint && (this.Bb1(
                    this.wPg(), "切换跳跃轨道"), this.Ab1) || (this.Ab1 = void 0)
            }
        }
        sRc(t) {
            if (0 < this.xb1) this.xb1 -= t;
            else if (this.Ab1?.AllowInputChangeRail && !this.Ab1?.InChangeJumpState && 0 === this.Ab1?.Params
                ?.RailType) {
                t = this.Ab1.Params;
                if (Time_1.Time.Now - this.ffu > CHECK_RAIL_INTERNAL_TIME) {
                    if (this.ffu = Time_1.Time.Now, this.Ab1?.RailInfo?.ExchangeRailConfigs)
                        for (const s of this.Ab1.RailInfo.ExchangeRailConfigs) this.zou(s);
                    var i = this.DPg() || this.zDu(t.RailId);
                    this.u_g(11899082, !i, "滑轨.能够前跳")
                }
                var e, i = (ModelManager_1.ModelManager.InputModel?.GetAxisValues())
                    ?.get(InputEnums_1.EInputAxis.MoveRight);
                i && 0 !== i && this.Pb1.has(i = 0 < i ? "Right" : "Left") && ((e = this.Ab1.LastDistance + this.Uj1
                        .JumpBlendTime * this.Ab1.Speed * MS_TO_SECOUND) < this.Ab1.Spline.GetSplineLength() &&
                    (this.Ab1.EndDistance = e), t.DefaultNextRailId = this.Pb1.get(i)[0], t.DefaultTriggerKey =
                    i, this.tUg = i)
            }
        }
        zou(t) {
            if (0 !== t.NextRails.length) {
                let i = 0;
                i = t.MaxExchangeDistance ? t.MaxExchangeDistance * t.MaxExchangeDistance : this.Uj1
                    .ChangeRailDistance * this.Uj1.ChangeRailDistance;
                var e = t.MaxExchangeHigh ?? this.Uj1.ChangeRailHeight;
                for (const _ of t.NextRails) {
                    var s = _.TargetRailEntityId,
                        h = this.Gb1(s);
                    if (h) {
                        var a = this.Fb1(h.RailSplineEntityId)
                            ?.[0];
                        if (a) {
                            this.Tz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils
                                .AddZnInGravityForActor(this.Hte, this.Tz, -this.Hte.ScaledHalfHeight);
                            var o = a.D_FindInputKeyClosestToWorldLocationInGravity(this.Hte.ActorLocation, this.Hte
                                    .ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT),
                                r = (this.Lz.FromUeVector(a.D_GetLocationAtSplineInputKey(o, 1)), GravityUtils_1
                                    .GravityUtils.GetDistSquared2dForActor(this.Hte, this.Lz, this.Tz)),
                                l = GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, this.Tz) -
                                GravityUtils_1.GravityUtils.GetZnInGravityForActor(this.Hte, this.Lz),
                                n = r < i && Math.abs(l) < e || this.DPg();
                            let t = n;
                            !n || (this.fHo.FromUeVector(a.D_GetDirectionAtSplineInputKey(o, 1)), o = a
                                    .GetDistanceAlongSplineAtSplineInputKey(o), o = this.Zou(o, this.Ab1.Speed, this
                                        .Tz, this.Lz, this.fHo, !0), t = this.Jou(o[0], o[1], a)) || Log_1.Log
                                .CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 轨道切入点在身后", [
                                    "NextRailId", s
                                ], ["SplineId", h.RailSplineEntityId]);
                            o = this.Pb1.has(_.TriggerKey);
                            !o && n && t && (this.fCu(s, _.TriggerKey, !1, h.RailSplineEntityId), Log_1.Log
                                    .CheckDebug()) && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入切换轨道范围内", [
                                    "NextRailId", s
                                ], ["SplineId", h.RailSplineEntityId], ["在范围内", n], ["目标点在前方", t], [
                                    "DistSquared", r
                                ], ["height", l], ["ExchangeDistanceSquared", i], ["ExchangeHeight", e]), !o || n &&
                                t || (this.fCu(s, _.TriggerKey, !0, h.RailSplineEntityId), Log_1.Log.CheckDebug() &&
                                    Log_1.Log.Debug("Movement", 42, "[RailSlide] 离开切换轨道范围", ["NextRailId", s], [
                                        "SplineId", h.RailSplineEntityId
                                    ], ["在范围内", n], ["目标点在前方", t], ["DistSquared", r], ["height", l], [
                                        "ExchangeDistanceSquared", i
                                    ], ["ExchangeHeight", e]))
                        }
                    }
                }
            }
        }
        mCu() {
            for (const t of this.Pb1) this.UPg(t[0], !0), this.apu(t[1][1]);
            this.UPg("Jump", !0), this.Pb1.clear()
        }
        fCu(t, i, e, s) {
            e ? (this.apu(s), this.Pb1.delete(i), this.UPg(i, !0)) : (this.Pb1.set(i, [t, s]), this.UPg(i, !1))
        }
        UPg(t, i) {
            if (i) switch (t) {
                case "Left":
                    this.Lie?.RemoveTag(1819726244), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                        "[RailSlide] 移除Tag能够左跳");
                    break;
                case "Right":
                    this.Lie?.RemoveTag(-1158672660), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                        "[RailSlide] 移除Tag能够右跳");
                    break;
                case "Jump":
                    this.Lie?.RemoveTag(11899082), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                        "[RailSlide] 移除Tag能够前跳")
            } else switch (t) {
                case "Left":
                    this.Lie?.AddTag(1819726244), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                        "[RailSlide] 添加Tag能够左跳");
                    break;
                case "Right":
                    this.Lie?.AddTag(-1158672660), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                        "[RailSlide] 添加Tag能够右跳");
                    break;
                case "Jump":
                    this.Lie?.AddTag(11899082), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                        "[RailSlide] 添加Tag能够前跳")
            }
        }
        Jou(t, i, e) {
            var s = e.GetSplineLength();
            if (s < t + i) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                "[RailSlide] 切换轨道目标点离终点小于一个起跳距离", ["speed", this.Ab1.Speed], ["offsetDist", t], [
                    "splineLength", s
                ]), !1;
            this.Tz.FromUeVector(e.D_GetLocationAtDistanceAlongSpline(t, 1)), this.fHo.FromUeVector(e
                .D_GetDirectionAtDistanceAlongSpline(t, 1));
            s = Math.min(this.Ab1.Spline.GetSplineLength(), i + this.Ab1.LastDistance);
            return this.Ab1.Spline.GetLocationAtDistanceAlongSpline(s, 1, this.pHo), GlobalData_1.GlobalData
                .IsPlayInEditor && this.Uj1.DebugDraw && (this.Fih(this.pHo.ToUeVector(), ColorUtils_1.ColorUtils
                    .LinearYellow), this.Fih(this.Tz.ToUeVector(), ColorUtils_1.ColorUtils.LinearCyan)), this.Tz
                .SubtractionEqual(this.pHo), 0 < this.Tz.DotProduct(this.fHo)
        }
        enu(t, i, e, s, h, a, o) {
            var r = Vector_1.Vector.PointPlaneDist(a, h, this.Hte.ActorGravityDirectProxy),
                l = Math.max(r, this.Hte.ScaledHalfHeight),
                n = i * GRAVITY_ACCELERATION_RECIPROCAL,
                n = (Math.sqrt(n * n + 2 * l * GRAVITY_ACCELERATION_RECIPROCAL) - n) * t;
            let _ = Math.max(MIN_ENTER_RAIL_DISTANCE, n) + e;
            return (_ = 0 === e && (o = Vector_1.Vector.PointPlaneDist(h, a, o)) < 0 ? Math.max(_ + o, 1) : _) >=
                s && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 42, "[RailSlide] 进入轨道的点是最末尾的点", [
                    "ActorLocation", h
                ], ["ClosestPoint", a], ["HEIGHT_LIMIT", HEIGHT_LIMIT]), _ = s - 1), Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("Movement", 42, "[RailSlide] 进入轨道平抛参数", ["height", l], ["planeDist", r], ["startDist",
                    e], ["enterDist", _], ["horizontalDist", n], ["Velocity", this.Hte.ActorVelocityProxy.Size()], [
                        "EnterSpeed", t
                    ], ["VerticalSpeed", i]), [_, n]
        }
        Nb1(t, i) {
            this.Lz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this
                .Hte, this.Lz, -this.Hte.ScaledHalfHeight);
            var e = new SplineCurve_1.InterpCurvePointVector(5),
                s = (e.InVal = 0, e.OutVal.DeepCopy(this.Lz), t.D_FindInputKeyClosestToWorldLocationInGravity(this
                    .Lz.ToUeVector(), this.Hte.ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT));
            this.pHo.FromUeVector(t.D_GetLocationAtSplineInputKey(s, 1)), this.Tz.FromUeVector(t
                .D_GetDirectionAtSplineInputKey(s, 1)), this.Tz.Normalize();
            let h = this.Uj1.StartJumpSpeed;
            var a = this.Hte.ActorVelocityProxy.IsNearlyZero(),
                o = (this.fHo.DeepCopy(this.Hte.ActorVelocityProxy), this.fHo.DotProduct(this.Tz)),
                o = (0 < o && !a && (h = o), this.fHo.DotProduct(this.Hte.ActorGravityDirectProxy));
            let r = 0;
            0 < o && !a && (r = o);
            var a = Math.sqrt(h * h + r * r),
                o = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入平抛轨道", ["EnterSpeed",
                    h
                ], ["VerticalSpeed", r], ["nearestInput", s], ["ActorLocation", this.Hte.ActorLocation], [
                    "ClosestPoint", this.pHo
                ], ["HEIGHT_LIMIT", HEIGHT_LIMIT]), t.GetDistanceAlongSplineAtSplineInputKey(s)),
                [s, o] = this.enu(h, r, o, t.GetSplineLength(), this.Lz, this.pHo, this.Tz),
                l = (this.Lz.FromUeVector(t.D_GetLocationAtDistanceAlongSpline(s, 1)), new SplineCurve_1
                    .InterpCurvePointVector(5)),
                t = (l.InVal = 1, l.OutVal.DeepCopy(this.Lz), this.Lz.FromUeVector(t
                        .D_GetDirectionAtDistanceAlongSpline(s, 1)), this.Lz.Normalize(), i.DeepCopy(this.Lz), this
                    .Lz.DeepCopy(this.Hte.ActorForwardProxy), this.Lz.Normalize(), this.Lz.MultiplyEqual(Math.max(1,
                        o)), e.ArriveTangent.DeepCopy(this.Lz), e.LeaveTangent.DeepCopy(this.Lz), new SplineCurve_1
                    .SplineCurve);
            return t.InitPoints([e, l]), GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1.DebugDraw && this.$b1(
                t), [t, s, a]
        }
        Zou(t, i, e, s, h, a, o = !1) {
            var r = this.Uj1.JumpAcceleration,
                l = this.Uj1.TargetSpeedForJump,
                n = Math.abs((l - i) / r),
                _ = this.Uj1.JumpBlendTime * MS_TO_SECOUND;
            let d = 0,
                S = t;
            return _ < n ? a && (d = i * _ + r * _ * _ * .5, S += d) : a && (d = i * n + r * n * n * .5 + l * (_ -
                    n), S += d), S += l * this.Uj1.AllTimeForJump * MS_TO_SECOUND * this.Uj1.BaseJumpDistanceRate,
                0 === t && (a = Vector_1.Vector.PointPlaneDist(e, s, h), o || Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Movement", 42, "[RailSlide] GetOffsetRailDistance", ["horizontal", a], ["offsetDist",
                        S], ["loc", e], ["nearest", s]), a < 0) && (S += a), o || Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("Movement", 42, "[RailSlide] GetOffsetRailDistance", ["s", d], ["v0", i], ["v1", l], [
                    "t0", _
                ], ["t1", n], ["a0", r]), [Math.max(MIN_ENTER_RAIL_DISTANCE, S), d]
        }
        Vb1(t, i, e, s = !1) {
            this.Tz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this
                .Hte, this.Tz, -this.Hte.ScaledHalfHeight);
            var h = new SplineCurve_1.InterpCurvePointVector(0),
                a = (h.InVal = 0, h.OutVal.DeepCopy(this.Tz), t.D_FindInputKeyClosestToWorldLocationInGravity(this
                    .Tz.ToUeVector(), this.Hte.ActorGravityDirectProxy.ToUeVectorOld(), HEIGHT_LIMIT)),
                o = t.GetDistanceAlongSplineAtSplineInputKey(a),
                a = (this.Lz.FromUeVector(t.D_GetLocationAtSplineInputKey(a, 1)), this.fHo.FromUeVector(t
                    .D_GetDirectionAtSplineInputKey(a, 1)), Vector_1.Vector.Dist(this.Lz, this.Tz)),
                r = t.GetSplineLength();
            let l = this.Zou(o, i, this.Tz, this.Lz, this.fHo, !1, s)[0];
            l >= r && (s || Log_1.Log.CheckWarn() && Log_1.Log.Warn("Movement", 42, "[RailSlide] 进入轨道的点是最末尾的点", [
                "ActorLocation", this.Hte.ActorLocation
            ], ["ClosestPoint", this.Lz], ["HEIGHT_LIMIT", HEIGHT_LIMIT]), l = r - 1);
            var r = Vector_1.Vector.PointPlaneDist(this.Tz, this.Lz, this.Hte.ActorGravityDirectProxy),
                n = (this.Lz.FromUeVector(t.D_GetLocationAtDistanceAlongSpline(l, 1)), new SplineCurve_1
                    .InterpCurvePointVector(5)),
                t = (n.InVal = 1, GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, this.Lz, -r), n
                    .OutVal.DeepCopy(this.Lz), this.Tz.FromUeVector(t.D_GetDirectionAtDistanceAlongSpline(l, 1)),
                    this.Tz.Normalize(), e.DeepCopy(this.Tz), s || Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "Movement", 42, "[RailSlide] 进入轨道抛物线参数", ["Speed", i], ["startDist", o], ["dist", a], [
                            "offsetDist", l
                        ], ["height", r]), new SplineCurve_1.SplineCurve),
                e = (t.InitPoints([h, n]), GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1.DebugDraw && this.$b1(
                    t), r),
                i = Math.log10(Math.max(1, Math.min(this.Uj1.MaxJumpDistance, a) * CENTIMETER_TO_METER)) * this.Uj1
                .MaxJumpHeight + this.Uj1.BaseJumpHeight + (0 < r ? r : 0),
                o = t.GetSplineLength(),
                h = o,
                n = Math.sqrt(i * (i - e)),
                a = 2 * (i + n) / h,
                r = -1 * (2 * i + 2 * n - e) / h / h,
                n = this.Uj1.AllTimeForJump * MS_TO_SECOUND;
            return s || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入抛物线轨道", ["h0", e],
                ["h1", i], ["d", h], ["a", r], ["b", a], ["splineLen", o], ["AllTime", n]), [t, l, {
                Length: o,
                Height0: e,
                AllTime: n,
                ProjectileA: r,
                ProjectileB: a
            }]
        }
        PPg(t) {
            this.Lz.DeepCopy(t);
            var t = this.Hte.ScaledHalfHeight,
                i = (GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, this.Lz, t), this.Tz.DeepCopy(this
                    .Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, this
                    .Tz, -t), new SplineCurve_1.InterpCurvePointVector(0)),
                e = (i.InVal = 0, i.OutVal.DeepCopy(this.Tz), Vector_1.Vector.PointPlaneDist(this.Tz, this.Lz, this
                    .Hte.ActorGravityDirectProxy)),
                s = new SplineCurve_1.InterpCurvePointVector(5),
                h = (s.InVal = 1, GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte, this.Lz, -e), s
                    .OutVal.DeepCopy(this.Lz), new SplineCurve_1.SplineCurve),
                i = (h.InitPoints([i, s]), GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1.DebugDraw && this.$b1(
                    h), Vector_1.Vector.Dist(this.Lz, this.Tz)),
                s = e,
                i = Math.log10(Math.max(1, Math.min(this.Uj1.MaxJumpDistance, i) * CENTIMETER_TO_METER)) * this.Uj1
                .MaxJumpHeight + this.Uj1.BaseJumpHeight + (0 < e ? e : 0) - t,
                e = h.GetSplineLength(),
                t = e,
                a = Math.sqrt(i * (i - s)),
                o = 2 * (i + a) / t,
                a = -1 * (2 * i + 2 * a - s) / t / t,
                r = this.Uj1.AllTimeForJump * MS_TO_SECOUND;
            return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] 进入抛物线轨道", ["h0", s], [
                "h1", i
            ], ["d", t], ["a", a], ["b", o], ["splineLen", e], ["AllTime", r]), [h, 0, {
                Length: e,
                Height0: s,
                AllTime: r,
                ProjectileA: a,
                ProjectileB: o
            }]
        }
        Db1(t) {
            var i, e, s, h;
            this.Hb1(this.Ab1), this.Ab1 ? (this.qb1(), e = (i = this.Ab1)
                .GetRate(t), s = i.Spline.GetSplineLength() * e, i.Spline.GetTransformAtDistanceAlongSpline(s,
                    1, this.Z_e), this.kj1(s), h = this.Z_e.GetLocation(), this.Lz.DeepCopy(h), this.Lz
                .SubtractionEqual(this.Hte.ActorLocationProxy), this.Lz.SizeSquared() < 1 || (GlobalData_1
                    .GlobalData.IsPlayInEditor && this.Uj1.DebugDraw && !this.Uj1.DebugDraw && this.Fih(h
                        .ToUeVector(), ColorUtils_1.ColorUtils.LinearWhite), this.az.FromUeQuat(this.Z_e
                        .GetRotation()), this.Gue.DeepCopy(this.az.Rotator()), this.A91(this.az), this.P91(t,
                        this.Lz, this.az, s), i.Spline.GetDirectionAtDistanceAlongSpline(s, 1, this.Tz), this.Tz
                    .IsNearlyZero() || this.Oj1(t, this.Tz, this.Lz.Size()), this.Hte.AddActorWorldOffset(this
                        .Lz.ToUeVector(), "MoveToTargetAlongSpline沿样条移动.AddActorWorldOffset", !0), e < 1 && !
                    this.Tz.IsNearlyZero() && !this.Gue.IsNearlyZero() && this.x91(this.Gue), this.Hte
                    .ResetAllCachedTime(), GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1.DebugDraw && !this
                    .Uj1.DebugDraw && (this.Lz.AdditionEqual(this.Hte.ActorLocationProxy), this.Fih(this.Lz
                        .ToUeVector(), ColorUtils_1.ColorUtils.LinearWhite)))) : this.SetExitSplineRailSlide(
                "MoveToTargetAlongSpline 结束轨道滑行", !1)
        }
        P91(t, i, e, s) {
            var h = this.Ab1;
            switch (Quat_1.Quat.FindBetweenVectors(Vector_1.Vector.UpVectorProxy, this.Hte.MoveComp.GravityUp, this
                    .zPp), h.Params.JumpType) {
                case 4:
                    this.JPp(t, s);
                    break;
                case 1:
                    h.UpdateRotatorSpeed(this.Hte.ActorRotationProxy, this.Gue);
                    break;
                case 0:
                    this.ZPp(i, e);
                    break;
                case 3:
                    this.eAp(t, i, s);
                    break;
                case 2:
                    this.tAp(t, i)
            }
        }
        x91(t) {
            var i = this.Ab1;
            switch (i.Params.JumpType) {
                case 4:
                case 0:
                case 1:
                case 3:
                    this.Hte.SetActorRotation(t.ToUeRotator(), "RailSlide.TangentRotator", !1);
                    break;
                case 2:
                    var e = i.Params;
                    e.RotatorFixedDirection && !e.RotatorFixedDirection.IsNearlyZero() && this.Hte.SetActorRotation(
                        t.ToUeRotator(), "RailSlide.RotatorFixedDirection", !1)
            }
        }
        ZPp(t, i) {
            var e = this.Ab1;
            this.Tz.DeepCopy(Vector_1.Vector.UpVectorProxy), this.Tz.MultiplyEqual(this.Hte.ScaledHalfHeight), e
                .UpdateRotatorSpeed(this.Hte.ActorRotationProxy, this.Gue), i.RotateVector(this.Tz, this.Tz), this
                .zPp.RotateVector(this.Tz, this.Tz), t.AdditionEqual(this.Tz)
        }
        eAp(t, i, e) {
            var s = this.Ab1;
            this.Ab1.Spline.GetDirectionAtDistanceAlongSpline(e, 1, this.vHo), this.Tz.DeepCopy(this.Hte
                    .ActorGravityDirectProxy), this.Tz.UnaryNegation(this.Tz), Vector_1.Vector.CrossProduct(this.Tz,
                    this.vHo, this.fHo), Vector_1.Vector.VectorPlaneProject(this.vHo, this.fHo, this.pHo),
                MathUtils_1.MathUtils.LookRotationForwardFirst(this.pHo, this.Tz, this.EPn), s.UpdateRotatorSpeed(
                    this.Hte.ActorRotationProxy, this.EPn), MathUtils_1.MathUtils.RotatorInterpConstantTo(this.Hte
                    .ActorRotationProxy, this.EPn, t, this.Ab1.RotatorSpeed, this.Gue), this.Tz.DeepCopy(Vector_1
                    .Vector.UpVectorProxy), this.Tz.MultiplyEqual(this.Hte.ScaledHalfHeight), this.Gue.Quaternion(
                    this.az), this.az.RotateVector(this.Tz, this.Tz), this.zPp.RotateVector(this.Tz, this.Tz), i
                .AdditionEqual(this.Tz)
        }
        tAp(t, i) {
            var e = this.Ab1,
                s = e.Params;
            s.RotatorFixedDirection && !s.RotatorFixedDirection.IsNearlyZero() && (this.Tz.DeepCopy(this.Hte
                    .ActorGravityDirectProxy), this.Tz.UnaryNegation(this.Tz), MathUtils_1.MathUtils
                .LookRotationForwardFirst(s.RotatorFixedDirection, this.Tz, this.EPn), e.UpdateRotatorSpeed(this
                    .Hte.ActorRotationProxy, this.EPn), MathUtils_1.MathUtils.RotatorInterpConstantTo(this.Hte
                    .ActorRotationProxy, this.EPn, t, this.Ab1.RotatorSpeed, this.Gue), this.Tz.DeepCopy(
                    Vector_1.Vector.UpVectorProxy), this.Tz.MultiplyEqual(this.Hte.ScaledHalfHeight), this.Gue
                .Quaternion(this.az), this.az.RotateVector(this.Tz, this.Tz), this.zPp.RotateVector(this.Tz,
                    this.Tz), (s = this.Ab1.GetHeightOffset()) && GravityUtils_1.GravityUtils
                .AddZnInGravityForActor(this.Hte, this.Tz, s), i.AdditionEqual(this.Tz))
        }
        JPp(t, i) {
            0 === this.Ab1.Params?.RailType && this.Uj1?.IsControlState && this.Uj1.ControlData && (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] AddSwordOffset", ["OffsetLoc",
                    this.Lz
                ], ["Rot", this.Gue], ["ActorTransform", this.Hte?.ActorTransform]), this.Uj1.ControlData
                .UpdateRadiusAndAngle(this.Ab1.Spline, i), this.Uj1.ControlData.UpdateSplineLocation(this.Z_e,
                    this.zPp), i = ModelManager_1.ModelManager.InputModel?.GetAxisValues()
                ?.get(InputEnums_1.EInputAxis.MoveRight) ?? 0, this.Uj1.ControlData.CalculateLocation(t, i, this
                    .fHo, this.EPn), this.fHo.IsZero() || this.Lz.AdditionEqual(this.fHo), this.Gue.DeepCopy(
                    this.EPn), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42,
                "[RailSlide] AddSwordOffset", ["ResultOffsetLoc", this.Lz], ["ResultRot", this.Gue], [
                    "ActorTransform", this.Hte?.ActorTransform
                ])
        }
        A91(t) {
            let i = 0;
            0 === this.Ab1.Params.RailType && (this.fHo.DeepCopy(this.Hte.ActorGravityDirectProxy), this.fHo
                .UnaryNegation(this.fHo), t.RotateVector(this.fHo, this.fHo), (i = Math.acos(this.Hte
                        .ActorUpProxy.DotProduct(this.fHo)) * MathCommon_1.MathCommon.RadToDeg % MathCommon_1
                    .MathCommon.FlatAngle) > this.Uj1.LimitInputAngle && !this.Uj1?.IsControlState ? i *= 0 <
                this.Hte.ActorRightProxy.DotProduct(this.fHo) ? 1 : -1 : (t = ModelManager_1.ModelManager
                    .InputModel?.GetAxisValues()) && (t = t.get(InputEnums_1.EInputAxis.MoveRight)) && (i = t *
                    this.Uj1.MaxLeaningAngle)), this.w91 = MathUtils_1.MathUtils.Lerp(this.w91, i, this.Uj1
                .LeaningBlendAlpha);
            t = this.oRe?.MainAnimInstance;
            t && (t.SlideMix = MathUtils_1.MathUtils.RangeClamp(this.w91, -this.Uj1.MaxLeaningAngle, this.Uj1
                .MaxLeaningAngle, -1, 1))
        }
        kj1(t) {
            if (this.Ab1) switch (this.Ab1.Params.RailType) {
                case 0:
                    var i = void 0 !== this.Ab1?.FallbackLandingPoint,
                        e = i || "Jump" === this.Ab1.Params.DefaultTriggerKey,
                        s = e ? this.Uj1.FreeJumpParams : this.Uj1.SideJumpParams,
                        i = i || this.Ab1.Params.DefaultNextRailId,
                        h = (this.Ab1.EndDistance - t) / this.Ab1.Speed * SECOUND_TO_MS;
                    !this.Ab1.InAir && h < s.JumpBlendTime && i && (this.Ab1.SetChangeJumpState(), this.Uj1
                        .SetCurrentFreeJump(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                            "[RailSlide] 提前切换起跳状态", ["remainingTime", h], ["JumpBlendTime", s
                            .JumpBlendTime], ["cd", this.Uj1.ChangeRailCooldownTime]), this.mCu(), this
                        .xb1 = this.Uj1.ChangeRailCooldownTime);
                    break;
                case 2:
                    i = this.Ab1.Params, e = (i.AllTime - i.JumpTime) * SECOUND_TO_MS;
                    this.Uj1.LandBlendTime && this.Ab1.InAir && e < this.Uj1.LandBlendTime && (this.Ab1
                        .InAir = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42,
                        "[RailSlide] 提前切换抛物线落地状态", ["remainingTime", e], ["JumpBlendTime", this.Uj1
                            .LandBlendTime
                        ]);
                    break;
                case 3:
                    this.tUg = "Jump";
                    break;
                case 1:
                    h = (this.Ab1.EndDistance - t) / this.Ab1.Speed * SECOUND_TO_MS;
                    this.Uj1.LandBlendTime && this.Ab1.InAir && h < this.Uj1.LandBlendTime && (this.Ab1
                        .InAir = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42,
                        "[RailSlide] 提前切换落地状态", ["remainingTime", h], ["JumpBlendTime", this.Uj1
                            .LandBlendTime
                        ])
            }
        }
        Oj1(t, i, e) {
            var s, h, a, o;
            2 === this.Ab1.Params.RailType || 3 === this.Ab1.Params.RailType ? this.Ab1.Speed = e / (t *
                MS_TO_SECOUND) : (e = this.Hte.MoveComp.GravityUp, e = Vector_1.Vector.DotProduct(i, e), s =
                Math.acos(MathUtils_1.MathUtils.Clamp(e, -1, 1)) * MathUtils_1.MathUtils.RadToDeg, h = Math.abs(
                    s - 90), a = Math.min(h, this.Uj1.AccelerationAngle) / this.Uj1.AccelerationAngle, o = this
                .Ab1.GetAccelerationSpeed(h, e), e = this.Ab1.GetTargetSpeed(h, e), t = t * Math.min(Math.abs(
                    o), Math.abs(e)) * MS_TO_SECOUND * (1 < h ? a : 1), Math.abs(this.Ab1.Speed - e) > t ? 0 <
                this.Ab1.Speed - e ? this.Ab1.Speed += -t : this.Ab1.Speed += t : this.Ab1.Speed = e,
                GlobalData_1.GlobalData.IsPlayInEditor && this.Uj1?.DebugDraw && Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("AI", 42, "[RailSlide] DeltaSpeed", ["Speed", this.Ab1.Speed], ["factor", s], [
                    "accSpeed", o
                ], ["targetSpeed", e], ["deltaSpeed", t], ["moveVec", i]))
        }
        Gb1(t) {
            var t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
            if (t) return (0, IComponent_1.getComponent)(t.ComponentsData, "SlideRailComponent") || ((t = (0,
                    IComponent_1.getComponent)(t.ComponentsData, "SlidePerformComponent")) &&
                "SlopeSlide" === t.SlidePerformConfig.Type ? t : void 0)
        }
        Fb1(t) {
            var i = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
            if (i) {
                var e = (0, IComponent_1.getComponent)(i.ComponentsData, "SplineComponent");
                if (e && e.Option.Points) {
                    if (!(e.Option.Points.length < 2)) return e.Option.Type === IComponent_1.ESplineType
                        .SwordRiderRail && this.Uj1?.SetControlState("Inner" === e.Option.WallType, e.Option
                            .Points, this.Hte.ScaledHalfHeight), this.spu.has(t) || (this.spu.set(t, [
                            ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t,
                                this.Entity.Id, 1), i.Transform
                        ]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("AI", 42,
                            "[RailSlide] LoadAndGetSplineAsset", ["SplineEntityId", t])), this.spu.get(t);
                    Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[RailSlide] 群组巡逻样条点数量小于2", [
                        "SplineEntityId", t
                    ])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[RailSlide] 无法找到样条组件配置", [
                    "SplineEntityId", t
                ])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("AI", 42, "[RailSlide] 无法找到SplineEntityData", [
                "SplineEntityId", t
            ])
        }
        apu(t) {
            this.spu.has(t) && (this.spu.delete(t), ModelManager_1.ModelManager.GameSplineModel.ReleaseSpline(t,
                this.Entity.Id, 1), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("AI", 42,
                "[RailSlide] ReleaseSplineAsset", ["SplineEntityId", t])
        }
        IJr() {
            var t = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
            t.WorldContextObject = this.Hte.Actor, t.Radius = this.Hte.ScaledRadius, this.Lz.DeepCopy(this.Hte
                    .ActorLocationProxy), TraceElementCommon_1.TraceElementCommon.SetStartLocation(t, this.Lz), this
                .Tz.DeepCopy(this.Hte.ActorLocationProxy), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this
                    .Hte, this.Tz, -this.Hte.ScaledHalfHeight), TraceElementCommon_1.TraceElementCommon
                .SetEndLocation(t, this.Tz), t.ActorsToIgnore.Empty();
            for (const i of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) t.ActorsToIgnore.Add(i);
            return TraceElementCommon_1.TraceElementCommon.ShapeTrace(this.Hte.Actor.CapsuleComponent, t,
                PROFILE_KEY, PROFILE_KEY) ? t.HitResult : void 0
        }
        $b1(t) {
            return
        }
        Fih(t, i, e = DEBUG_RADIUS, s = DEBUG_DURATION) {
            UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t, e, DEBUG_SEGMENTS, i, s)
        }
        Bj1(t) {
            var i, e = ResourceSystem_1.ResourceSystem.Load(t, UE.BP_RailSlideConfig_C);
            if (e?.IsValid()) return i = this.Hte.CreatureData.GetPbDataId(), i = ConfigManager_1.ConfigManager
                .RoleConfig.GetBaseRoleId(i), this.heu = i === KATIXIYA_ROLE_ID, i =
                new CharacterRailSlideDefine_1.RailSlideParams(e, this.heu), this.RPg = i.SpecialAnimation, this
                .c_g(i.LandAnimation, i.SpecialAnimation), CharacterRailSlideComponent_1.DebugLog = i.DebugDraw,
                i;
            Log_1.Log.CheckError() && Log_1.Log.Error("Movement", 42, "获取滑轨参数DA失败", ["DaPath", t], ["PbDataId", this
                .Hte?.CreatureData.GetPbDataId()
            ])
        }
        c_g(t, i) {
            this.u_g(-130985693, !t, "启用落地动画"), this.u_g(1166542113, !i, "启用定制动作")
        }
        _eu(t = !1) {
            this.aeu && !this.RPg && (t ? this.leu && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42,
                "[RailSlide] 移除滑轨移动特效Buff", ["Handle", this.leu], ["ID", keepRailSlideCue[this.heu ? 1 :
                    0]]), this.aeu.RemoveCueByHandle(this.leu), this.leu = 0) : (this.leu = this.aeu.AddCue(
                keepRailSlideCue[this.heu ? 1 : 0]), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Movement", 42, "[RailSlide] 添加滑轨移动特效Buff", ["Handle", this.leu], ["ID",
                    keepRailSlideCue[this.heu ? 1 : 0]
                ])))
        }
        ueu() {
            this.aeu && !this.RPg && (this.aeu.AddCue(landRailSlideCue[this.heu ? 1 : 0], {
                Instant: !0
            }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42, "[RailSlide] 触发滑轨落地特效Buff", ["ID",
                landRailSlideCue[this.heu ? 1 : 0]
            ])
        }
        ceu() {
            this.aeu && !this.RPg && (this.aeu.AddCue(leaveRailSlideCue[this.heu ? 1 : 0], {
                Instant: !0
            }), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Movement", 42, "[RailSlide] 触发离开滑轨特效Buff", ["ID",
                leaveRailSlideCue[this.heu ? 1 : 0]
            ])
        }
        u_g(t, i, e) {
            i || this.Lie?.HasTag(t) ? i && this.Lie?.HasTag(t) && (this.Lie.RemoveTag(t), Log_1.Log
            .CheckDebug()) && Log_1.Log.Debug("Movement", 42, "[RailSlide] RemoveTag", ["context", e]) : (this.Lie
                    .AddTag(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Movement", 42, "[RailSlide] AddTag", [
                        "context", e
                    ]))
        }
    };
CharacterRailSlideComponent.DebugLog = !1, CharacterRailSlideComponent = CharacterRailSlideComponent_1 = __decorate([(0,
        RegisterComponent_1.RegisterComponent)(40)], CharacterRailSlideComponent), exports.CharacterRailSlideComponent =
    CharacterRailSlideComponent;
//# sourceMappingURL=CharacterRailSlideComponent.js.map
