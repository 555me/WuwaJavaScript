"use strict";
var RoleSceneInteractComponent_1, __decorate = this && this.__decorate || function (t, e, i, n) {
    var s, o = arguments.length,
        r = o < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, i) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, n);
    else
        for (var h = t.length - 1; 0 <= h; h--)(s = t[h]) && (r = (o < 3 ? s(r) : 3 < o ? s(e, i, r) : s(e, i)) ||
            r);
    return 3 < o && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleSceneInteractComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    Quat_1 = require("../../../../../Core/Utils/Math/Quat"),
    Transform_1 = require("../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    CameraController_1 = require("../../../../Camera/CameraController"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    Global_1 = require("../../../../Global"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    SceneTeamController_1 = require("../../../../Module/SceneTeam/SceneTeamController"),
    PortalUtils_1 = require("../../../../Utils/PortalUtils"),
    BaseSceneInteractComponent_1 = require("../../Common/Component/BaseSceneInteractComponent"),
    GrapplingHookPointDefine_1 = require("../../Custom/Components/Define/GrapplingHookPointDefine"),
    GrapplingHookPointComponent_1 = require("../../Custom/Components/GrapplingHookPointComponent"),
    notSendHookLockPointSkillIds = new Set([200004, 200006]),
    TRACE_TAG_NAME = "RoleSceneInteract",
    PROFILE_KEY = "RoleSceneInteractComponent_FindBestTarget",
    MIN_DIST = 500,
    MIN_DIST_SQUARED = MIN_DIST * MIN_DIST,
    MIN_LEFT_RIGHT = .4142,
    MIN_UP_DOWN = .38,
    MIN_LEFT_RIGHT_SCALE = .33,
    MIN_UP_DOWN_SCALE = .28,
    LEFT_RIGHT_SCALE = MIN_UP_DOWN / MIN_LEFT_RIGHT,
    DEFAULT_MIN_LENGTH = 1 / 0,
    HOOK_VISION_ID = 1001,
    SPHERE_TRACE_RADIUS = 5,
    DEFAULT_GAZE_IN_DIST = 400,
    DEFAULT_GAZE_HEIGHT = 3e3,
    DEFAULT_GAZE_RADIUS = 3e3;
let RoleSceneInteractComponent = RoleSceneInteractComponent_1 =
    class RoleSceneInteractComponent extends BaseSceneInteractComponent_1.BaseSceneInteractComponent {
        constructor() {
            super(...arguments), this.ActorComp = void 0, this.ExploreComponent = void 0, this.Lie = void 0, this
                .jWs = Vector_1.Vector.Create(), this.kue = Vector_1.Vector.Create(), this.WWs = Vector_1.Vector
                .Create(), this.KWs = Vector_1.Vector.Create(), this.QWs = Vector_1.Vector.Create(), this.$Ws =
                Vector_1.Vector.Create(), this.YWs = Vector_1.Vector.Create(), this.chh = Transform_1.Transform
                .Create(), this.JWs = Vector_1.Vector.Create(), this.zWs = Vector_1.Vector.Create(), this.ZWs =
                new Map, this.Gon = !1, this.eKs = new Map, this.Lul = !1, this.wug = void 0, this.Jon = void 0,
                this.oKs = new Map, this.$on = new Map, this.iKs = [], this.nKs = new Map, this.zon = new Map, this
                .bsr = void 0, this.Kon = !1, this.sKs = !1, this.aKs = void 0, this.hKs = [], this.lKs =
                DEFAULT_MIN_LENGTH, this.hCf = void 0, this.uSf = !1, this.Gfg = !1, this.Mkg = !1, this.fHe = (t,
                    e) => {
                    this.uSf || e !== t && (e?.Id === this.Entity.Id ? this.OnExploreComponentDisable(
                        "OnRoleGoDown") : t.Id === this.Entity.Id && this.OnExploreComponentEnable(
                        "OnRoleGoUp"))
                }, this.M6l = t => {
                    t.IsDriver && t.PassengerEntity === this.Entity && (this.uSf = !0, this
                        .OnExploreComponentDisable("主控角色进入载具"))
                }, this.E6l = t => {
                    t.IsDriver && t.PassengerEntity === this.Entity && (this.uSf = !1, this
                        .OnExploreComponentEnable("主控角色离开载具"))
                }, this.OnFixHookSkill = t => {
                    if (this.ActorComp?.IsAutonomousProxy && GrapplingHookPointDefine_1.updateTargetSkillIds.has(t))
                        if (this.Hon?.Point?.Valid) {
                            const i = this.Hon;
                            this.CurrentInteractingTarget = i, this.ExploreComponent.InteractingTarget = i.Point,
                                "FlyingFeather" === i.Point.GetHookInteractType() && i.Point.ChangeHookPointState(
                                3), this.SetIsHookEndByInterrupt(!1), this.SimulateHookTargetEntity = void 0, this
                                .SimulateHookTargetLocation = void 0, this.CurrentPathways.length = 0;
                            var e = this.CurrentPathways;
                            this.CurrentPathways = this.iKs, this.iKs = e, this.CurrentPathwayIndex = 0, this
                                .Lul = !!i?.Point.GazeNextPointAfterInteract, i.Point.BeHooked(t), this
                                .ExploreComponent.SendHookMovePushProxy(), Log_1.Log.CheckDebug() && Log_1.Log
                                .Debug("Character", 79, "SendHookTargetRequest", ["SyncEnabled", this.h2g], [
                                    "SkillId", t
                                ]), !notSendHookLockPointSkillIds.has(t) && this.h2g && this.ExploreComponent
                                ?.SendHookTargetRequestProxy(i.Point, () => {
                                    var t = this.Entity.GetComponent(45);
                                    this.SetIsHookEndByInterrupt(!0);
                                    for (const e of GrapplingHookPointDefine_1.updateTargetSkillIds) t.EndSkill(
                                        e, "(角色)探索组件请求服务器返回错误码");
                                    Log_1.Log.CheckError() && Log_1.Log.Error("Character", 79,
                                        "(角色)探索组件请求服务器返回错误码", ["EntityConfigId", i.Point.EntityConfigId])
                                }), CameraController_1.CameraController.MainModel.FightCamera.LogicComponent
                                .ExitCameraHook(), this.Kon = !0, EventSystem_1.EventSystem.Add(EventDefine_1
                                    .EEventName.RemoveEntity, this.Fm)
                        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 79,
                            "使用探索技能时(角色)探索组件当前目标为空, 请检查技能Id配置", ["SkillId", t])
                }, this.OnFixHookSkillEnd = (t, e) => {
                    var i;
                    this.ActorComp?.IsAutonomousProxy && GrapplingHookPointDefine_1.updateTargetSkillIds.has(e) && (
                        void 0 === (i = this.CurrentInteractingTarget) || void 0 === i.Point ? Log_1.Log
                        .CheckWarn() && Log_1.Log.Warn("Character", 79, "使用探索技能时(角色)探索组件当前目标为空, 请检查技能Id配置", [
                            "SkillId", e
                        ]) : (BaseSceneInteractComponent_1.HookPointUtils.HookPointSetForEach(this.oKs, (t, e,
                                i) => {
                                BaseSceneInteractComponent_1.HookPointUtils.HookPointSetAdd(this.eKs, t, e,
                                    i)
                            }), BaseSceneInteractComponent_1.HookPointUtils.HookPointSetForEach(this.$on, (t, e,
                                i) => {
                                BaseSceneInteractComponent_1.HookPointUtils.HookPointSetAdd(this.eKs, t, e,
                                    i)
                            }), i?.Point?.Valid && (BaseSceneInteractComponent_1.HookPointUtils.HookPointSetAdd(
                                    this.eKs, i.Point, i.PortalPairId, i.PortalA2B), Log_1.Log.CheckDebug() &&
                                Log_1.Log.Debug("Character", 79, "SendHookEndRequest", ["SyncEnabled", this
                                    .h2g], ["SkillId", e]), i.Point.ChangeHookPointState(0), this.h2g && this
                                .ExploreComponent.SendHookEndRequestProxy(i.Point), this.h2g = !0),
                            EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.RemoveEntity, this.Fm) &&
                            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity, this.Fm),
                            this.CurrentInteractingTarget = void 0, this.CurrentPathways.length = 0, this
                            .CurrentPathwayIndex = -1, this.Jon = void 0, this.SimulateHookTargetEntity =
                            void 0, this.SimulateHookTargetLocation = void 0, this.zon.clear(), this.Kon = !1,
                            this.Lul = !1, this.ExploreComponent.CancelLockTarget("OnFixHookSkillEnd", !1)))
                }, this.vgl = (t, e) => {
                    t === this.Entity.Id && GrapplingHookPointDefine_1.updateTargetSkillIds.has(e) && this
                        .SetIsHookEndByInterrupt(!0)
                }, this.Fm = (t, e) => {
                    if (e.Id === this.CurrentInteractingTarget?.Point.Entity.Id) {
                        var i = this.Entity.GetComponent(45);
                        this.SetIsHookEndByInterrupt(!0);
                        for (const n of GrapplingHookPointDefine_1.updateTargetSkillIds) i.EndSkill(n,
                            "CurrentTarget is Remove");
                        Log_1.Log.CheckError() && Log_1.Log.Error("Character", 31, "钩锁点在勾的时候被删除，请检查配置", ["PbDataId",
                            e.Entity.GetComponent(0)
                            ?.GetPbDataId()
                        ])
                    }
                }, this.a7r = () => {
                    ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId === HOOK_VISION_ID ? this
                        .Gon = !1 : this.Gon = !0
                }
        }
        static get Dependencies() {
            return [3, 20]
        }
        get Zon() {
            return this.ExploreComponent.FocusTargetLegal
        }
        set Zon(t) {
            this.ExploreComponent.FocusTargetLegal = t
        }
        get ern() {
            return this.ExploreComponent.FocusTargetLegalExceptSkill
        }
        set ern(t) {
            this.ExploreComponent.FocusTargetLegalExceptSkill = t
        }
        get h2g() {
            return this.ExploreComponent.SyncEnabled
        }
        set h2g(t) {
            this.ExploreComponent.SyncEnabled = t
        }
        get Hon() {
            var t = this.ExploreComponent.FocusTarget;
            if (t) return this.wug ? this.wug.Point = t : this.wug = new BaseSceneInteractComponent_1.HookPointInfo(
                t), this.wug
        }
        set Hon(t) {
            this.ExploreComponent.SetFocusTarget(t?.Point)
        }
        GetIsHooking() {
            return this.Kon
        }
        OnStart() {
            return super.OnStart(), this.ActorComp = this.Entity.GetComponent(3), this.ExploreComponent = this
                .Entity.GetComponent(60), this.Lie = this.Entity.GetComponent(221), this.Lie
                .ListenForTagAddOrRemove(283451623, (t, e) => {
                    e && (this.Hon = void 0, this.hKs.length = 0)
                }), this.Mkg = this.ActorComp.IsRoleAndCtrlByMe, this.Mkg ? (this.koe(), EventSystem_1.EventSystem
                    .Add(EventDefine_1.EEventName.OnChangeRole, this.fHe), EventSystem_1.EventSystem.AddWithTarget(
                        this.Entity, EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem
                    .AddWithTarget(this.Entity, EventDefine_1.EEventName.OnLeaveVehicle, this.E6l)) : this.Disable(
                    "[RoleSceneInteractComponent.OnStart] 模拟端"), !0
        }
        OnEnd() {
            return this.Mkg && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.fHe),
                EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnEnterVehicle,
                    this.M6l), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName
                    .OnLeaveVehicle, this.E6l), this.OnExploreComponentDisable("OnEnd")), !0
        }
        OnExploreComponentEnable(t) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79,
                "RoleSceneInteractComponent.OnExploreComponentEnable", ["EntityId", this.Entity.Id], [
                    "ExploreComponentEnabled", this.Gfg
                ], ["Reason", t]), this.Gfg || (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                    .OnChangeSelectedExploreId, this.a7r), EventSystem_1.EventSystem.Add(EventDefine_1
                    .EEventName.CharInterruptSkill, this.vgl), EventSystem_1.EventSystem.AddWithTarget(this
                    .Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.OnFixHookSkill),
                EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd, this
                    .OnFixHookSkillEnd), this.Gfg = !0)
        }
        OnExploreComponentDisable(t) {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79,
                "RoleSceneInteractComponent.OnExploreComponentDisable", ["EntityId", this.Entity.Id], [
                    "ExploreComponentEnabled", this.Gfg
                ], ["Reason", t]), this.Gfg && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnChangeSelectedExploreId, this.a7r), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.CharInterruptSkill, this.vgl), EventSystem_1.EventSystem.RemoveWithTarget(this
                    .Entity, EventDefine_1.EEventName.CharBeforeSkillWithTarget, this.OnFixHookSkill),
                EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSkillEnd,
                    this.OnFixHookSkillEnd), this.Gfg = !1)
        }
        OnTick(t) {
            if (this.Gfg && Global_1.Global.BaseCharacter === this.ActorComp.Actor)
                if (RoleSceneInteractComponent_1.f7r) {
                    if (ModelManager_1.ModelManager.CameraModel && !this.Lie.HasTag(283451623)) {
                        this.ExploreComponent.IsLockingTarget || (this.bsr.SetDrawDebugTrace(
                                RoleSceneInteractComponent_1.TraceDebug ? 1 : 0), this._rn(), this.hrn(), this
                            .Rul());
                        for (var [e] of this.eKs) e?.Valid || BaseSceneInteractComponent_1.HookPointUtils
                            .HookPointSetDelete(this.eKs, e)
                    }
                } else ModelManager_1.ModelManager.RouletteModel.UnlockExploreSkillDataMap.has(HOOK_VISION_ID) && (
                    RoleSceneInteractComponent_1.f7r = !0)
        }
        OnDetectedTargetChanged() {
            this.hKs.length = 0;
            var t = this.Hon?.Point,
                t = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Character", 79,
                        "RoleSceneInteractComponent.OnDetectedTargetChanged", ["EntityConfigId", t?.EntityConfigId]
                        ), t?.Valid && this.hKs.push([this.ActorComp.ActorLocationProxy, t.HookLocation]), this.iKs
                    .length = 0, this.iKs);
            this.iKs = this.hKs, this.hKs = t
        }
        koe() {
            this.bsr = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.bsr.WorldContextObject = this
                .ActorComp.Owner, this.bsr.bIsSingle = !1, this.bsr.bIgnoreSelf = !0, this.bsr.AddObjectTypeQuery(
                    QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), this.bsr.Radius = SPHERE_TRACE_RADIUS
        }
        hrn(t = !1) {
            let e = !1,
                i = !1;
            e = this.sKs, n = this.aKs, this.iKs.length = 0;
            var n, s = this.iKs;
            this.iKs = this.hKs, this.hKs = s, e && (s = ModelManager_1.ModelManager.RouletteModel
                    .CurrentExploreSkillId, e = s === HOOK_VISION_ID, i = !0), !t && this.Zon === e && this.Hon
                ?.Point === n?.Point && this.ern === i || (this.ern = i, this.ExploreComponent.SetFocusTarget(n
                    ?.Point, e)), this.crn(), this.lCf()
        }
        IsInInteractArea(t) {
            return BaseSceneInteractComponent_1.HookPointUtils.HookPointSetHas(this.ZWs, t)
        }
        _rn() {
            if (this.sKs = !1, this.aKs = void 0, this.lKs = DEFAULT_MIN_LENGTH, this.hKs.length = 0, this.ZWs
                .clear(), this.nKs.clear(), this.bsr) {
                let n = 0,
                    s = !0,
                    [o, r] = this.uKs();
                ModelManager_1.ModelManager.PortalModel?.GetPortals()
                    .forEach((t, e) => {
                        var i = this.cKs(e, !0),
                            i = (i[1] && (o = i[0], r = i[1], n = e, s = !0), this.cKs(e, !1));
                        i[1] && (o = i[0], r = i[1], n = e, s = !1)
                    }), r && (this.sKs = o, this.aKs = new BaseSceneInteractComponent_1.HookPointInfo(r, n, s)),
                    this.oKs.clear();
                var t = this.oKs;
                this.oKs = this.$on, this.$on = t
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Interaction", 6, "RoleInteract: Missing SphereTrace")
        }
        uKs() {
            if (!this.bsr) return [!1, void 0];
            var t = ModelManager_1.ModelManager.CameraModel?.MainModel.CurrentCameraActor;
            if (!t?.IsValid()) return [!1, void 0];
            this.jWs.FromUeVector(t.D_K2_GetActorLocation()), this.kue.FromUeVector(t.GetActorForwardVector()), this
                .WWs.FromUeVector(t.GetActorRightVector()), this.KWs.FromUeVector(t.GetActorUpVector());
            var e = this.jWs,
                i = this.kue,
                n = this.WWs,
                s = this.KWs,
                o = Math.tan(MathUtils_1.MathUtils.DegToRad * t.FOVAngle),
                r = Math.tan(MathUtils_1.MathUtils.DegToRad * (t.FOVAngle / t.AspectRatio)),
                h = (this.QWs.FromConfigVector(this.ActorComp.ActorLocationProxy), this.QWs);
            let a = [!1, void 0],
                _ = !0;
            for (const p of GrapplingHookPointComponent_1.GrapplingHookPointComponent.PlayerDetectableHookPoints)
                if (!p.Entity.GetComponent(0)
                    ?.GetRemoveState() && p.CheckCondition() && p.WasRecentlyRenderOnScreen() && this.x1h(p
                        .MatchRoleOption) && !p.IsInCd) {
                    var l = p.Entity.GetComponent(147);
                    if (!(p.DisableInBornState && l?.IsInState(0) || l?.IsInState(3) || p.IsHookDisabled || p ===
                            this.CurrentInteractingTarget?.Point && 0 === this.CurrentInteractingTarget
                            .PortalPairId && this.CurrentInteractingTarget.PortalA2B)) {
                        if (p.UseRangeComponent) {
                            if (!p.Entity.GetComponent(93)
                                ?.IsOverlappingPlayer()) {
                                BaseSceneInteractComponent_1.HookPointUtils.HookPointSetDelete(this.eKs, p);
                                continue
                            }
                        } else if (Vector_1.Vector.DistSquared(p.TriggerLocation, h) > p
                            .NormalHookMaxRadiusSquared) {
                            BaseSceneInteractComponent_1.HookPointUtils.HookPointSetDelete(this.eKs, p);
                            continue
                        }
                        BaseSceneInteractComponent_1.HookPointUtils.HookPointSetAdd(this.$on, p);
                        var l = Vector_1.Vector.DistSquared(p.HookLocation, h),
                            c = p.NormalHookMinRadiusSquared;
                        if (void 0 !== c) {
                            if (0 < c && l < c) {
                                BaseSceneInteractComponent_1.HookPointUtils.HookPointSetDelete(this.zon, p);
                                continue
                            }
                        } else if (l < MIN_DIST_SQUARED && "CableWay" !== p.GetHookInteractType()) {
                            BaseSceneInteractComponent_1.HookPointUtils.HookPointSetDelete(this.zon, p);
                            continue
                        }
                        p.CameraGaze && 0 <= p.CameraGaze.LockPriority && !BaseSceneInteractComponent_1
                            .HookPointUtils.HookPointSetHas(this.oKs, p) && !BaseSceneInteractComponent_1
                            .HookPointUtils.HookPointSetHas(this.eKs, p) && BaseSceneInteractComponent_1
                            .HookPointUtils.HookPointSetAdd(this.nKs, p);
                        var m, c = this.$Ws,
                            l = (p.HookLocation.Subtraction(e, c), c.DotProduct(i));
                        l <= 0 || (m = c.DotProduct(n), Math.abs(m / l) > Math.min(o, this.Gon ?
                            MIN_LEFT_RIGHT_SCALE : MIN_LEFT_RIGHT)) || (c = c.DotProduct(s), Math.abs(c / l) >
                            Math.min(r, this.Gon ? MIN_UP_DOWN_SCALE : MIN_UP_DOWN)) || (
                            BaseSceneInteractComponent_1.HookPointUtils.HookPointSetAdd(this.ZWs, p), l =
                            MathUtils_1.MathUtils.Square(m * LEFT_RIGHT_SCALE) + MathUtils_1.MathUtils.Square(
                            c), this.lKs < l) || (_ && (TraceElementCommon_1.TraceElementCommon
                                .SetStartLocation(this.bsr, h), _ = !1), TraceElementCommon_1.TraceElementCommon
                            .SetEndLocation(this.bsr, p.HookLocation), m = TraceElementCommon_1
                            .TraceElementCommon.ShapeTrace(this.ActorComp.Actor.CapsuleComponent, this.bsr,
                                TRACE_TAG_NAME, PROFILE_KEY), m = this.rAl(m, p, this.bsr.HitResult), this.lKs =
                            l, this.hKs.length = 0, this.hKs.push([this.ActorComp.ActorLocationProxy, p
                                .HookLocation
                            ]), a = [!m, p])
                    }
                } return a
        }
        cKs(t, e) {
            if (!this.bsr) return [!1, void 0];
            var i = ModelManager_1.ModelManager.CameraModel?.MainModel.CurrentCameraActor;
            if (!i?.IsValid()) return [!1, void 0];
            if (!t) return [!1, void 0];
            var n = ModelManager_1.ModelManager.PortalModel.GetPortal(t);
            if (!n || !n.Portal1Enable || !n.Portal2Enable) return [!1, void 0];
            var s = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t)
                ?.Entity?.GetComponent(232);
            if (!s) return [!1, void 0];
            var o = ModelManager_1.ModelManager.CreatureModel?.GetEntity(s.GetPairCreatureDataId())
                ?.Entity?.GetComponent(232);
            if (!o) return [!1, void 0];
            this.chh.FromUeTransform(e ? n.PortalWorldTransform1 : n.PortalWorldTransform2);
            var r = this.chh,
                h = (e ? s : o)
                .PortalBounds,
                a = r.GetLocation(),
                _ = (r.GetRotation()
                    .GetForwardVector(this.YWs), this.YWs),
                n = this.ActorComp.ActorLocationProxy,
                l = this.QWs,
                s = (PortalUtils_1.PortalUtils.GetMappingPosToOtherPortal(n, t, e, l), i.D_GetTransform()),
                o = PortalUtils_1.PortalUtils.GetMappingTransformToOtherPortal(s, t, e),
                c = this.jWs,
                n = (c.FromUeVector(o.GetLocation()), MathUtils_1.MathUtils.CommonTempQuat),
                m = (n.FromUeQuat(o.GetRotation()), this.kue),
                p = (n.GetForwardVector(m), this.WWs),
                C = (n.GetRightVector(p), this.KWs),
                s = (n.GetUpVector(C), MathUtils_1.MathUtils.DegToRad * (i.FOVAngle / 2)),
                E = Math.tan(s),
                I = Math.tan(s * i.AspectRatio);
            let S = [!1, void 0];
            for (const u of GrapplingHookPointComponent_1.GrapplingHookPointComponent.PlayerDetectableHookPoints)
                if (!u.Entity.GetComponent(0)
                    ?.GetRemoveState() && u.CheckCondition() && u.WasRecentlyRenderOnScreen() && this.x1h(u
                        .MatchRoleOption) && !u.IsInCd) {
                    var v = u.Entity.GetComponent(147);
                    if (!(u.DisableInBornState && v?.IsInState(0) || v?.IsInState(3) || "FixedPointHook" !== u
                            .GetHookInteractType() || u.IsHookDisabled || u === this.CurrentInteractingTarget
                            ?.Point && t === this.CurrentInteractingTarget.PortalPairId && e === this
                            .CurrentInteractingTarget.PortalA2B)) {
                        v = Vector_1.Vector.DistSquared(u.HookLocation, l);
                        if (v > u.NormalHookMaxRadiusSquared) BaseSceneInteractComponent_1.HookPointUtils
                            .HookPointSetDelete(this.eKs, u, t, e);
                        else if (BaseSceneInteractComponent_1.HookPointUtils.HookPointSetAdd(this.$on, u, t, e), v <
                            MIN_DIST_SQUARED) BaseSceneInteractComponent_1.HookPointUtils.HookPointSetDelete(this
                            .zon, u, t, e);
                        else {
                            u.CameraGaze && 0 <= u.CameraGaze.LockPriority && !BaseSceneInteractComponent_1
                                .HookPointUtils.HookPointSetHas(this.oKs, u, t, e) && !BaseSceneInteractComponent_1
                                .HookPointUtils.HookPointSetHas(this.eKs, u, t, e) && BaseSceneInteractComponent_1
                                .HookPointUtils.HookPointSetAdd(this.nKs, u, t, e);
                            var v = this.$Ws,
                                f = (u.HookLocation.Subtraction(c, v), v.DotProduct(m));
                            if (!(f <= 0)) {
                                var M = v.DotProduct(p),
                                    T = Math.abs(M / f);
                                if (!(T > Math.min(E, this.Gon ? MIN_LEFT_RIGHT_SCALE : MIN_LEFT_RIGHT))) {
                                    T = v.DotProduct(C), v = Math.abs(T / f);
                                    if (!(v > Math.min(I, this.Gon ? MIN_UP_DOWN_SCALE : MIN_UP_DOWN))) {
                                        f = this.JWs;
                                        if (MathUtils_1.MathUtils.LinePlaneIntersectionOriginNormal(this.ActorComp
                                                .ActorLocationProxy, PortalUtils_1.PortalUtils
                                                .GetMappingPosToOtherPortal(u.Entity.GetComponent(1)
                                                    .ActorLocationProxy, t, !e, MathUtils_1.MathUtils
                                                    .CommonTempVector), a, _, f)) {
                                            r.InverseTransformPosition(f, MathUtils_1.MathUtils.CommonTempVector);
                                            v = MathUtils_1.MathUtils.CommonTempVector;
                                            if (!(Math.abs(v.Y) > Math.abs(h.Y) || Math.abs(v.Z) > Math.abs(h.Z))) {
                                                v = this.zWs, M = (PortalUtils_1.PortalUtils
                                                    .GetMappingPosToOtherPortal(f, t, e, v),
                                                    BaseSceneInteractComponent_1.HookPointUtils.HookPointSetAdd(
                                                        this.ZWs, u, t, e), MathUtils_1.MathUtils.Square(M *
                                                        LEFT_RIGHT_SCALE) + MathUtils_1.MathUtils.Square(T));
                                                if (!(this.lKs <= M)) {
                                                    TraceElementCommon_1.TraceElementCommon.SetStartLocation(this
                                                            .bsr, this.ActorComp.ActorLocation),
                                                        TraceElementCommon_1.TraceElementCommon.SetEndLocation(this
                                                            .bsr, f);
                                                    let t = !1;
                                                    (t = TraceElementCommon_1.TraceElementCommon.ShapeTrace(this
                                                        .ActorComp.Actor.CapsuleComponent, this.bsr,
                                                        TRACE_TAG_NAME, PROFILE_KEY)) || (TraceElementCommon_1
                                                        .TraceElementCommon.SetStartLocation(this.bsr, v),
                                                        TraceElementCommon_1.TraceElementCommon.SetEndLocation(this
                                                            .bsr, u.HookLocation), t = TraceElementCommon_1
                                                        .TraceElementCommon.ShapeTrace(this.ActorComp.Actor
                                                            .CapsuleComponent, this.bsr, TRACE_TAG_NAME, PROFILE_KEY
                                                            )), t = this.rAl(t, u, this.bsr.HitResult), this.lKs =
                                                        M, this.hKs.length = 0, this.hKs.push([this.ActorComp
                                                            .ActorLocationProxy, Vector_1.Vector.Create(f)
                                                        ]), this.hKs.push([Vector_1.Vector.Create(v), u
                                                            .HookLocation]), S = [!t, u]
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                } return S
        }
        crn() {
            var t = ModelManager_1.ModelManager.CameraModel;
            if (BaseSceneInteractComponent_1.HookPointUtils.HookPointSetForEach(this.zon, (t, e, i) => {
                    BaseSceneInteractComponent_1.HookPointUtils.HookPointSetHas(this.oKs, t, e, i) &&
                        BaseSceneInteractComponent_1.HookPointUtils.HookPointSetDelete(this.zon, t, e, i)
                }), BaseSceneInteractComponent_1.HookPointUtils.HookPointSetForEach(this.nKs, (t, e, i) => {
                    BaseSceneInteractComponent_1.HookPointUtils.HookPointSetAdd(this.zon, t, e, i)
                }), this.nKs.clear(), this.Jon && (t.MainModel.FightCamera.LogicComponent.CameraGuideController
                    .IsBlending || BaseSceneInteractComponent_1.HookPointUtils.HookPointSetDelete(this.zon, this
                        .Jon), BaseSceneInteractComponent_1.HookPointUtils.HookPointSetHas(this.zon, this.Jon) || (
                        this.Jon = void 0)), !(this.Jon ?? 0 === this.zon.size)) {
                let s = -1;
                const o = void 0 !== this.CurrentInteractingTarget;
                BaseSceneInteractComponent_1.HookPointUtils.HookPointSetForEach(this.zon, (t, e, i) => {
                        var n = t.CameraGaze.GazeInHook;
                        0 === e && (n && !o ? BaseSceneInteractComponent_1.HookPointUtils.HookPointSetDelete(
                            this.zon, t, e, i) : t.CameraGaze.LockPriority > s && (this.Jon =
                            new BaseSceneInteractComponent_1.HookPointInfo(t, e, i), s = t.CameraGaze
                            .LockPriority))
                    }), this.Jon && CameraController_1.CameraController.MainModel.FightCamera.LogicComponent
                    .ApplyCameraHook(this.Jon.Point)
            }
        }
        lCf() {
            var t = this.hCf,
                e = this._Cf();
            e !== t && (this.hCf = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnSunSpiritLauncherWatchSelectedChanged, t, e))
        }
        _Cf() {
            if (ModelManager_1.ModelManager.SunSpiritModel?.GetIsSunSpiritEnable()) {
                if (this.Zon && this.Hon) return (n = this.Hon.Point.Entity.GetComponent(350))
                    ?.Valid && n.GetCanBeWatchSelect() ? n : void 0;
                if (this.bsr) {
                    var n = ModelManager_1.ModelManager.CameraModel?.MainModel.CurrentCameraActor;
                    if (n?.IsValid()) {
                        this.jWs.FromUeVector(n.D_K2_GetActorLocation()), this.kue.FromUeVector(n
                                .GetActorForwardVector()), this.WWs.FromUeVector(n.GetActorRightVector()), this.KWs
                            .FromUeVector(n.GetActorUpVector());
                        var s = this.jWs,
                            o = this.kue,
                            r = this.WWs,
                            h = this.KWs,
                            a = Math.tan(MathUtils_1.MathUtils.DegToRad * n.FOVAngle),
                            _ = Math.tan(MathUtils_1.MathUtils.DegToRad * (n.FOVAngle / n.AspectRatio)),
                            l = (this.QWs.FromConfigVector(this.ActorComp.ActorLocationProxy), this.QWs);
                        let t = !0,
                            e = MathUtils_1.MathUtils.MaxFloat,
                            i = void 0;
                        for (const E of GrapplingHookPointComponent_1.GrapplingHookPointComponent
                                .PlayerDetectableHookPoints)
                            if ("SunSpiritLauncher" === E.GetHookInteractType() && !E.Entity.GetComponent(0)
                                ?.GetRemoveState()) {
                                var c = E.Entity.GetComponent(350);
                                if (c?.Valid && c.GetCanBeWatchSelect() && E.WasRecentlyRenderOnScreen() && this
                                    .x1h(E.MatchRoleOption) && !E.Entity.GetComponent(147)
                                    ?.IsInState(3) && !E.IsHookDisabled) {
                                    if (E.UseRangeComponent) {
                                        if (!E.Entity.GetComponent(93)
                                            ?.IsOverlappingPlayer()) continue
                                    } else if (Vector_1.Vector.DistSquared(E.TriggerLocation, l) > E
                                        .NormalHookMaxRadiusSquared) continue;
                                    var m, p = this.$Ws,
                                        C = (E.HookLocation.Subtraction(s, p), p.DotProduct(o));
                                    C <= 0 || (m = p.DotProduct(r), Math.abs(m / C) > Math.min(a, this.Gon ?
                                            MIN_LEFT_RIGHT_SCALE : MIN_LEFT_RIGHT)) || (p = p.DotProduct(h), Math
                                            .abs(p / C) > Math.min(_, this.Gon ? MIN_UP_DOWN_SCALE : MIN_UP_DOWN)
                                            ) || (C = MathUtils_1.MathUtils.Square(m * LEFT_RIGHT_SCALE) +
                                            MathUtils_1.MathUtils.Square(p), e <= C) || (t && (TraceElementCommon_1
                                                .TraceElementCommon.SetStartLocation(this.bsr, l), t = !1),
                                            TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.bsr, E
                                                .HookLocation), m = TraceElementCommon_1.TraceElementCommon
                                            .ShapeTrace(this.ActorComp.Actor.CapsuleComponent, this.bsr,
                                                TRACE_TAG_NAME, PROFILE_KEY), m = this.rAl(m, E, this.bsr.HitResult)
                                            ) || (e = C, i = c)
                                }
                            } return i
                    }
                }
            }
        }
        CanActivateFixHook() {
            return this.Zon && void 0 !== this.Hon && this.CurrentInteractingTarget !== this.Hon
        }
        OnRoleBeforeTeleportThroughPortal() {
            if (this.Lie?.HasTag(-1009010563) && !(0 <= this.CurrentPathwayIndex && this.CurrentPathwayIndex + 1 <
                    this.CurrentPathways.length)) {
                var t = this.Entity.GetComponent(45);
                for (const e of GrapplingHookPointDefine_1.updateTargetSkillIds) t.EndSkill(e,
                    "Portal Stop skill (fix hook without portal)");
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Character", 39, "没有透过传送门勾取钩锁点，但勾的过程中穿过传送门，请检查钩锁点是否离传送门过近",
                    ["PbDataId", this.CurrentInteractingTarget?.Point.Entity.GetComponent(0)
                        ?.GetPbDataId()
                    ])
            }
        }
        OnRoleTeleportThroughPortal() {
            this.Lie?.HasTag(-1009010563) && 0 <= this.CurrentPathwayIndex && this.CurrentPathwayIndex + 1 < this
                .CurrentPathways.length && (this.CurrentPathwayIndex += 1)
        }
        GetNextTargetLocation() {
            return this.Hon.Point.HookLocation.ToUeVector()
        }
        GetNextTargetVector() {
            return this.Hon.Point.HookLocation
        }
        GetInheritSpeed() {
            return this.CurrentInteractingTarget.Point.InheritSpeed
        }
        GetIsClimb() {
            return this.CurrentInteractingTarget.Point.IsClimb
        }
        GetCurrentTargetForward() {
            var t = this.CurrentInteractingTarget.Point.Entity.GetComponent(0);
            return t?.Valid ? t.GetRotation()
                .RotateVectorDouble(Vector_1.Vector.ForwardVectorDouble) : this.ActorComp.ActorForward
        }
        GetTargetIsSuiGuangType() {
            var t = this.CurrentInteractingTarget?.Point?.GetHookInteractType();
            return !!t && "SuiGuangHook" === t
        }
        GetTargetType() {
            var t = this.CurrentInteractingTarget?.Point?.GetHookInteractType();
            if (!t) return 0;
            if ("SlashHook" === t) switch (this.CurrentInteractingTarget?.Point.GetSlashHitType()) {
                case "HeavySlash":
                    return 6;
                case "LightSlash":
                    return 7
            }
            return RoleSceneInteractComponent_1.dth.get(t) ?? 0
        }
        SetIsHookEndByInterrupt(t) {
            this.ExploreComponent.SetIsHookEndByInterruptProxy(t)
        }
        GetSunSpiritLauncherUiTarget() {
            return this.hCf
        }
        Rul() {
            if (this.Lul && ModelManager_1.ModelManager.CameraModel) {
                var t = this.CurrentInteractingTarget;
                if (t) {
                    var e = t.Point.GazeNextPointAfterInteract;
                    if (e && !(Vector_1.Vector.DistSquared(this.ActorComp.ActorLocationProxy, t.Point
                            .HookLocation) > MathUtils_1.MathUtils.Square(e?.GazeCondition?.GazeInDistance ||
                                DEFAULT_GAZE_IN_DIST))) {
                        this.Lul = !1;
                        var i, n = new Map,
                            s = Quat_1.Quat.Create(),
                            o = (ModelManager_1.ModelManager.CameraModel.MainModel.CameraRotator.Quaternion(s), s
                                .Inverse(s), e?.GazeCondition?.ScanRange?.Height ?? DEFAULT_GAZE_HEIGHT),
                            e = (e?.GazeCondition?.ScanRange?.Radius ?? DEFAULT_GAZE_RADIUS) / o;
                        this.aym(ModelManager_1.ModelManager.CameraModel.MainModel.CameraLocation, s, o, e, e, n);
                        for ([, i] of n)
                            if (i !== t.Point && i.GetHookInteractType() === t.Point.GetHookInteractType()) {
                                CameraController_1.CameraController.MainModel.FightCamera.LogicComponent
                                    .ApplyCameraHook(i, t.Point);
                                break
                            }
                    }
                }
            }
        }
        aym(t, e, i, n, s, o, r = !0, h = !1) {
            r && o.clear();
            var a = this.ActorComp.ActorLocationProxy,
                _ = n * n,
                l = s * s;
            let c = !0;
            for (const C of GrapplingHookPointComponent_1.GrapplingHookPointComponent.PlayerDetectableHookPoints)
                if (!C.Entity.GetComponent(0)
                    ?.GetRemoveState() && C.CheckHookEnableCondition() && C.WasRecentlyRenderOnScreen() && !C
                    .IsInCd && !C.Entity.GetComponent(147)
                    ?.IsInState(3) && (C !== this.CurrentInteractingTarget?.Point || 0 !== this
                        .CurrentInteractingTarget.PortalPairId || !this.CurrentInteractingTarget.PortalA2B)) {
                    var m = this.$Ws;
                    if (C.HookLocation.Subtraction(t, m), e.RotateVector(m, m), !(m.X <= 0 || m.X > i)) {
                        var p = m.Y / m.X,
                            m = m.Z / m.X;
                        if (!(1 < p * p / _ + m * m / l)) {
                            c && (TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.bsr, a), c = !1),
                                TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.bsr, C.HookLocation);
                            p = TraceElementCommon_1.TraceElementCommon.ShapeTrace(this.ActorComp.Actor
                                .CapsuleComponent, this.bsr, TRACE_TAG_NAME, PROFILE_KEY), p = this.rAl(p, C,
                                this.bsr.HitResult);
                            if (!p && (o.set(C.Entity.Id, C), h)) return
                        }
                    }
                }
        }
        x1h(t) {
            return !t || t.length <= 0 ? !ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam :
                SceneTeamController_1.SceneTeamController.IsMatchRoleOption(t)
        }
        rAl(t, e, s) {
            if (t) {
                var o = e.Entity.GetComponent(218)
                    ?.Owner;
                if (!o) return !0;
                var r = e.IsIgnorePlayerCollision;
                for (let n = 0; n < s.Actors.Num(); n++) {
                    let i = s.Actors.Get(n);
                    if (void 0 !== i) {
                        var h = s.Components.Get(n);
                        let t = !0,
                            e = 10;
                        for (; i && 0 < --e;) {
                            if (r) {
                                var a = h.GetCollisionObjectType();
                                if (a === QueryTypeDefine_1.KuroCollisionChannel.Pawn || a === QueryTypeDefine_1
                                    .KuroCollisionChannel.PawnPlayer) {
                                    t = !1;
                                    break
                                }
                            }
                            if (i === o) return !1;
                            i = i.GetAttachParentActor()
                        }
                        if (t) return !0
                    }
                }
            }
            return !1
        }
        SetDataFromOldRole(t) {
            t = t.Entity.GetComponent(110);
            this.uSf = t.uSf
        }
        CheckNextTargetCanInteract() {
            var t = this.ExploreComponent.FocusTarget;
            return !(!t?.Valid || !this.Zon) && t.OnlineTypeCanInteract
        }
        GetNextTargetIsIgnorePlayerCollision() {
            var t = this.ExploreComponent.FocusTarget;
            return !!t?.Valid && t.IsIgnorePlayerCollision
        }
    };
RoleSceneInteractComponent.f7r = !1, RoleSceneInteractComponent.TraceDebug = !1, RoleSceneInteractComponent.DebugLog = !
    1, RoleSceneInteractComponent.dth = new Map([
        ["FixedPointHook", 0],
        ["SuiGuangHook", 1],
        ["KiteHook", 2],
        ["RagDollJumpingPoint", 3],
        ["RagDollClimbingPoint", 4],
        ["MovementPointHook", 5],
        ["SlashHook", 6],
        ["ChargeSlashHook", 8],
        ["CableWay", 9]
    ]), RoleSceneInteractComponent = RoleSceneInteractComponent_1 = __decorate([(0, RegisterComponent_1
        .RegisterComponent)(110)], RoleSceneInteractComponent), exports.RoleSceneInteractComponent =
    RoleSceneInteractComponent;
//# sourceMappingURL=RoleSceneInteractComponent.js.map
