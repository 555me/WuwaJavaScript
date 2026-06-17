"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InteractionTargetSelector = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../../../../Core/Define/QueryTypeDefine"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon"),
    Global_1 = require("../../../../../Global"),
    LevelGamePlayController_1 = require("../../../../../LevelGamePlay/LevelGamePlayController"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController"),
    GrapplingHookPointComponent_1 = require("../../../Custom/Components/GrapplingHookPointComponent"),
    LockOnUtils_1 = require("../LockOn/LockOnUtils"),
    SPHERE_TRACE_RADIUS = 5,
    NORMAL_HOOK_MIN_RADIUS = 500,
    NORMAL_HOOK_MIN_RADIUS_SQUARED = NORMAL_HOOK_MIN_RADIUS * NORMAL_HOOK_MIN_RADIUS,
    TRACE_TAG_NAME = "RoleSceneInteract",
    PROFILE_KEY = "FindBestTargetForMotorcycle",
    DEBUG_KEY = "MotorcycleExploreComponent";
class InteractionTargetSelector {
    constructor() {
        this.QWs = Vector_1.Vector.Create(), this.UVd = Vector_1.Vector.Create(), this.xVd = Vector_1.Vector
            .Create(), this.BVd = Vector_1.Vector.Create(), this.kVd = Vector_1.Vector.Create(), this.S$e = (0,
                puerts_1.$ref)(void 0), this.TraceDebugEnabled = !1, this.utg = void 0, this.gCg = void 0, this
            .uoe = void 0, this.n$t = void 0, this.irg = void 0, this.DXe = 0, this.RXe = 0, this.rrg = 0, this
            .nrg = 0, this.Yng = !0, this.srg = Number.MAX_VALUE, this.arg = Number.MAX_VALUE, this
            .DetectedTargetLegal = !1, this.DetectedTarget = void 0
    }
    ClearObject() {
        return !0
    }
    InitForMotorcycle(t) {
        this.utg = t, this.n$t = t.ActorComponent, this.irg = this.n$t.Actor.CapsuleComponent, this.gCg = UE
            .NewObject(UE.TraceSphereElement.StaticClass()), this.gCg.WorldContextObject = this.n$t.Owner, this.gCg
            .bIsSingle = !1, this.gCg.bIgnoreSelf = !0, this.gCg.AddObjectTypeQuery(QueryTypeDefine_1
                .KuroObjectTypeQuery.WorldStatic), this.gCg.Radius = SPHERE_TRACE_RADIUS, this.uoe = UE.NewObject(UE
                .TraceLineElement.StaticClass()), this.uoe.WorldContextObject = this.n$t.Owner, this.uoe
            .bIsSingle = !0, this.uoe.bIgnoreSelf = !0, this.uoe.AddObjectTypeQuery(QueryTypeDefine_1
                .KuroObjectTypeQuery.WorldStatic)
    }
    DetectEntityByRestrictTags(t, e, i, r = !0) {
        let s = void 0;
        if (Global_1.Global.CharacterController) {
            var h = [];
            if (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(t, e, h), 0 !== h.length) {
                t = (0, puerts_1.$ref)(0), e = (0, puerts_1.$ref)(0);
                Global_1.Global.CharacterController.GetViewportSize(t, e), this.DXe = (0, puerts_1.$unref)(t), this
                    .RXe = (0, puerts_1.$unref)(e), this.rrg = this.DXe / 2, this.nrg = this.RXe / 2, this.srg =
                    Number.MAX_VALUE, this.arg = Number.MAX_VALUE;
                for (const a of h) {
                    var o = a.Entity?.CheckGetComponent(1),
                        _ = a.Entity?.CheckGetComponent(0);
                    o?.Owner?.IsValid() && _ && (r && !LevelGamePlayController_1.LevelGamePlayController
                        .MultiplayerLimitTypeCheck(_.GetEntityOnlineInteractType(), !1) || !LockOnUtils_1
                        .LockOnUtils.IsValidLockOnTarget(a, i, void 0, !0) || !(_ = LockOnUtils_1.LockOnUtils
                            .GetLockOnTargetLocation(o.Owner)) || !this.lrg(_) || this.$9g(_, o.Owner) || this
                        .arg > this.srg || (s = o.Owner, this.srg = this.arg))
                }
            }
        }
        return s
    }
    DetectBestTargetForMotorcycle() {
        if (this.hrg(), this.gCg.SetDrawDebugTrace(this.TraceDebugEnabled ? 1 : 0), this.uoe.SetDrawDebugTrace(this
                .TraceDebugEnabled ? 1 : 0), Global_1.Global.CharacterController) {
            this.QWs.FromConfigVector(this.n$t.ActorLocationProxy);
            var t = (0, puerts_1.$ref)(0),
                e = (0, puerts_1.$ref)(0),
                t = (Global_1.Global.CharacterController.GetViewportSize(t, e), this.DXe = (0, puerts_1.$unref)(t),
                    this.RXe = (0, puerts_1.$unref)(e), this.rrg = this.DXe / 2, this.nrg = this.RXe / 2, this.UVd
                    .FromConfigVector(this.n$t.ActorLocationProxy), this.xVd.FromConfigVector(this.n$t
                        .ActorForwardProxy), this.n$t.ActorGravityDirectProxy),
                e = Vector_1.Vector.DotProduct(this.n$t.ActorForwardProxy, t);
            t.Multiply(e, this.kVd), this.xVd.Subtraction(this.kVd, this.xVd), this.Yng = !0;
            for (const i of GrapplingHookPointComponent_1.GrapplingHookPointComponent
                .MotorcycleDetectableHookPoints) !this.o1h(i) || this.QFg(i) && this.DSg(i) && this.lrg(i
                    .HookLocation.ToUeVector()) && this.yzt(i) && this._rg(i) && this.urg(i) && this.Ogi(i) && this
                .x1h(i) && this.crg(i) && !(this.arg > this.srg) && (this.DetectedTargetLegal = !this.zng(i), this
                    .DetectedTarget = i, this.srg = this.arg)
        }
    }
    hrg() {
        this.srg = Number.MAX_VALUE, this.arg = Number.MAX_VALUE, this.DetectedTargetLegal = !1, this
            .DetectedTarget = void 0
    }
    lrg(t) {
        var e;
        return !!UE.GameplayStatics.D_ProjectWorldToScreen(Global_1.Global.CharacterController, t, this.S$e, !1) &&
            !((t = (0, puerts_1.$unref)(this.S$e))
                .X < 0 || t.X > this.DXe || t.Y < 0 || t.Y > this.RXe || (t = (e = t.X - this.rrg) * e + (e = t.Y -
                    this.nrg) * e) > this.srg || (this.arg = t, 0))
    }
    o1h(t) {
        var e;
        return !!t.Valid && !(t.IsHookDisabled || (e = t.Entity.GetComponent(147), t.DisableInBornState && e
                ?.IsInState(0)) || e?.IsInState(3) || t.Entity.GetComponent(0)
            ?.GetRemoveState() || t.IsInCd)
    }
    QFg(t) {
        return "HookPullSoundBox" !== t.EntityType || !ModelManager_1.ModelManager.GameModeModel.IsMulti ||
            ModelManager_1.ModelManager.PlayerInfoModel.GetId() === ModelManager_1.ModelManager.CreatureModel
            .GetWorldOwner()
    }
    DSg(t) {
        var e = this.utg.InteractingTarget;
        return !(e?.Valid && e.Entity.Id === t.Entity.Id || (e = this.utg.PullingTarget)
            ?.Valid && e.Entity.Id === t.Entity.Id)
    }
    yzt(t) {
        return t.CheckCondition()
    }
    x1h(t) {
        t = t.MatchRoleOption;
        return !t || t.length <= 0 ? !ModelManager_1.ModelManager.SceneTeamModel.IsPhantomTeam :
            SceneTeamController_1.SceneTeamController.IsMatchRoleOption(t)
    }
    _rg(t) {
        return t.UseRangeComponent ? !!t.Entity.GetComponent(93)
            ?.IsOverlappingPlayer() : Vector_1.Vector.DistSquared(t.TriggerLocation, this.QWs) < (0 < t
                .MotorcycleHookMaxRadiusSquared ? t.MotorcycleHookMaxRadiusSquared : t.NormalHookMaxRadiusSquared)
    }
    urg(t) {
        var e = Vector_1.Vector.DistSquared(t.TriggerLocation, this.QWs),
            t = 0 < t.MotorcycleHookMinRadiusSquared ? t.MotorcycleHookMinRadiusSquared : t
            .NormalHookMinRadiusSquared ?? NORMAL_HOOK_MIN_RADIUS_SQUARED;
        return t <= 0 || t < e
    }
    Ogi(t) {
        return t.WasRecentlyRenderOnScreen()
    }
    crg(t) {
        var e = t.MotorInteractConstraintTarget;
        if (e) {
            var i = this.UVd,
                e = ((e === t.Entity ? t.HookLocation : e.GetComponent(1)
                        .ActorLocationProxy)
                    .Subtraction(i, this.BVd), this.n$t.ActorGravityDirectProxy),
                i = Vector_1.Vector.DotProduct(this.BVd, e),
                e = (e.Multiply(i, this.kVd), this.BVd.SubtractionEqual(this.kVd), this.BVd.Normalize(), Vector_1
                    .Vector.DotProduct(this.BVd, this.xVd));
            if (Math.abs(Math.acos(e) * MathUtils_1.MathUtils.RadToDeg) > t.MotorInteractConstraintAngle / 2)
            return !1
        }
        return !0
    }
    zng(t) {
        var e;
        return !(!this.uoe || !this.gCg) && (this.Yng && (TraceElementCommon_1.TraceElementCommon.SetStartLocation(
            this.gCg, this.QWs), TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.uoe, this
            .QWs), this.Yng = !1), "MotorPullInteract" === t.HookInteractType ? (TraceElementCommon_1
            .TraceElementCommon.SetEndLocation(this.uoe, t.TriggerLocation), this.uoe.ActorsToIgnore.Add(t
                .ActorComp.Owner), e = TraceElementCommon_1.TraceElementCommon.LineTrace(this.uoe,
                PROFILE_KEY), this.uoe.ActorsToIgnore.Empty(), e) : (TraceElementCommon_1.TraceElementCommon
            .SetEndLocation(this.gCg, t.TriggerLocation), TraceElementCommon_1.TraceElementCommon
            .ShapeTrace(this.irg, this.gCg, TRACE_TAG_NAME, PROFILE_KEY)))
    }
    $9g(t, e) {
        if (!this.uoe?.IsValid() || !this.n$t || !this.n$t.Owner) return !1;
        var i = 0 < ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(DEBUG_KEY),
            i = (this.uoe.SetDrawDebugTrace(i ? 2 : 0), TraceElementCommon_1.TraceElementCommon.SetStartLocation(
                this.uoe, this.n$t.ActorLocationProxy), TraceElementCommon_1.TraceElementCommon.SetEndLocation(
                this.uoe, t), this.uoe.ActorsToIgnore.Add(e), TraceElementCommon_1.TraceElementCommon.LineTrace(
                this.uoe, PROFILE_KEY));
        if (this.uoe.ActorsToIgnore.Empty(), 0 < ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(
                DEBUG_KEY)) {
            var r = [];
            if (this.uoe.HitResult)
                for (let t = 0, e = this.uoe.HitResult.Actors.Num(); t < e; t++) {
                    var s = this.uoe.HitResult.Actors.Get(t);
                    s?.IsValid() && r.push(s.GetName())
                }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Motor", 72,
                "InteractionTargetSelector.CheckBlockMidwayByLocation", ["Actors", r])
        }
        return i && this.uoe.HitResult.bBlockingHit
    }
}
exports.InteractionTargetSelector = InteractionTargetSelector;
//# sourceMappingURL=InteractionTargetSelector.js.map
