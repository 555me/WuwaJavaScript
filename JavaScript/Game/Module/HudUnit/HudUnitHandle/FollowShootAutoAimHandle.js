"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FollowShootAutoAimHandle = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon"),
    IUtil_1 = require("../../../../UniverseEditor/Interface/IUtil"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    Global_1 = require("../../../Global"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    FollowShooterDrone_1 = require("../../../NewWorld/Character/Common/Component/Abilities/Follow/FollowShooterDrone"),
    FollowUtils_1 = require("../../../NewWorld/Character/Common/Component/Abilities/Follow/FollowUtils"),
    IFollow_1 = require("../../../NewWorld/Character/Common/Component/Abilities/Follow/IFollow"),
    LockOnUtils_1 = require("../../../NewWorld/Character/Common/Component/LockOn/LockOnUtils"),
    FollowShootAutoAimUnit_1 = require("../HudUnit/FollowShootAutoAimUnit"),
    FollowShootOnlyAutoAimUnit_1 = require("../HudUnit/FollowShootOnlyAutoAimUnit"),
    FollowShootVisionCarUnit_1 = require("../HudUnit/FollowShootVisionCarUnit"),
    HudUnitUtils_1 = require("../Utils/HudUnitUtils"),
    HudUnitHandleBase_1 = require("./HudUnitHandleBase"),
    PROFILE_KEY = "FollowShootAutoAimHandle_IsBlock";
class FollowShootAutoAimHandle extends HudUnitHandleBase_1.HudUnitHandleBase {
        constructor() {
            super(...arguments), this.noi = void 0, this.sDe = void 0, this.n$t = void 0, this.BPl = void 0, this
                .jma = new Vector2D_1.Vector2D, this.doh = 0, this.hym = void 0, this.hoi = void 0, this.HFt = 0,
                this.zpe = (t, i) => {
                    this.sDe === i && this.m$e()
                }, this.PFa = t => {
                    if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 17, "FollowShootAutoAim", ["bVisible",
                            t
                        ]), t) {
                        var i = ModelManager_1.ModelManager.BattleUiModel.FormationData?.GetFollowerEntityHandle(),
                            i = (this.iKa(i), ModelManager_1.ModelManager.BattleUiModel.FormationData
                            .GetFollowType());
                        if (i !== this.doh && this.noi && (this.DestroyHudUnit(this.noi), this.noi = void 0), this
                            .doh = i, !this.noi) return void this.Soi()
                    }
                    this.noi && this.noi.SetVisible(t)
                }
        }
        OnInitialize() {
            super.OnInitialize();
            var t = ModelManager_1.ModelManager.BattleUiModel.FormationData?.GetFollowerEntityHandle();
            this.iKa(t)
        }
        iKa(t) {
            t !== this.sDe && (this.m$e(), t?.Valid ? (this.sDe = t, this.n$t = this.sDe.Entity?.GetComponent(1),
                this.BPl = this.sDe.Entity?.GetComponent(239), this.c$e(), this.HGa()) : (this.sDe = void 0,
                this.n$t = void 0, this.BPl = void 0))
        }
        HGa() {}
        OnDestroyed() {
            this.yoi()
        }
        OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SetFollowShootAutoAimVisible, this.PFa)
        }
        OnRemoveEvents() {
            EventSystem_1.EventSystem.RemoveAllTargetUseKey(this), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.SetFollowShootAutoAimVisible, this.PFa)
        }
        c$e() {
            EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, this.sDe, EventDefine_1.EEventName.RemoveEntity,
                this.zpe)
        }
        m$e() {
            EventSystem_1.EventSystem.RemoveWithTargetUseKey(this, this.sDe, EventDefine_1.EEventName.RemoveEntity,
                this.zpe)
        }
        OnTick(t) {
            FollowShootAutoAimHandle.Ult.Start(), this.Pxl(t), this.doi(t), FollowShootAutoAimHandle.Ult.Stop()
        }
        Soi() {
            var t = ModelManager_1.ModelManager.BattleUiModel.FormationData.GetSightResId();
            switch (t && Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 96,
                    "[FollowShootAutoAimHandle]创建AimUnit使用配置的ResId", ["", t]), this.doh) {
                case 3:
                    this.noi = this.NewHudUnitWithReturn(FollowShootAutoAimUnit_1.FollowShootAutoAimUnit, t ||
                        "UiView_SightB", !0, () => {
                            this.HGa()
                        });
                    break;
                case 4:
                    this.noi = this.NewHudUnitWithReturn(FollowShootVisionCarUnit_1.FollowShootVisionCarUnit, t ||
                        "UiView_VisionCarSight", !0, () => {
                            this.noi?.SetActive(!0), this.HGa()
                        });
                    break;
                case 6:
                    this.noi = this.NewHudUnitWithReturn(FollowShootOnlyAutoAimUnit_1.FollowShootOnlyAutoAimUnit,
                        t || "UiView_VisionCarSight", !0, () => {
                            this.noi?.SetActive(!0), this.HGa()
                        });
                    break;
                case 7:
                    this.noi = this.NewHudUnitWithReturn(FollowShootAutoAimUnit_1.FollowShootAutoAimUnit, t ||
                        "UiView_SightB", !0, () => {
                            this.HGa(), this.noi instanceof FollowShootAutoAimUnit_1.FollowShootAutoAimUnit &&
                                this.noi.SetRingAimVisible(!1)
                        });
                    break;
                default:
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("HudUnit", 67,
                        "[FollowShootAutoAimHandle]创建AimUnit失败, followType不合法", ["followType", this.doh])
            }
            this.noi?.SetVisible(!0)
        }
        yoi() {
            this.noi && (this.DestroyHudUnit(this.noi), this.noi = void 0)
        }
        doi(t) {
            var i, o;
            this.noi?.GetVisible() && (t = !!(i = this.BPl?.LockOnTarget) && this.WRl(i, t), o = this.hym
            ?.deref() !== i?.deref(), t && (this.hym = i), this.noi.SetTargetAimVisible(t, o))
        }
        Pxl(t) {
            var o = this.BPl?.FollowShooterConfig?.LockOnConfig;
            if (this.BPl?.GetEnable() && o && o.Enable && !(o.GapTime <= 0)) {
                if (0 < o.ArrayAutoAimConfig.Num()) {
                    let i = !1;
                    for (let t = 0; t < o.ArrayAutoAimConfig.Num(); t++) {
                        var e = o.ArrayAutoAimConfig.Get(t);
                        if (FollowShooterDrone_1.FollowShooterDrone.ShouldUpdateRotationToAimAtLockOnTarget(e, this
                                .BPl.Entity.Id)) {
                            i = !0;
                            break
                        }
                    }
                    if (!i) return void(this.BPl.LockOnTarget = void 0)
                }
                var i = FollowUtils_1.FollowUtils.GetPlayerFollowHandler(this.BPl.PlayerId, IFollow_1
                        .EPlayerFollowerHandlerType.FollowShooter)
                    ?.GetFollowShooterCustomEntityId(o.CustomEntityKey);
                0 === this.HFt && (i = this.Yhc(o, this.n$t.Owner, o.Distance, o.WorldDistanceWeight, o.Radius, o
                        .ScreenDistanceWeight, o.CharacterExtraWeight, o.SceneItemExtraWeight, o
                        .LockOnGameplayTagContainer, o.IgnoreLockOnGameplayTagContainer, this.BPl
                        .LockableCategories, [64, 256], i), this.BPl.LockOnTarget = i ? new WeakRef(i) : void 0),
                    this.HFt += t, this.HFt > o.GapTime * TimeUtil_1.TimeUtil.InverseMillisecond && (this.HFt = 0)
            }
        }
        Coi(t, i, o) {
            if (this.hoi || (this.hoi = UE.NewObject(UE.TraceLineElement.StaticClass()), this.hoi.bIsSingle = !0,
                    this.hoi.bIgnoreSelf = !0, this.hoi.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery
                        .IkGround)), this.hoi.WorldContextObject = t, TraceElementCommon_1.TraceElementCommon
                .SetStartLocation(this.hoi, i), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.hoi, o),
                TraceElementCommon_1.TraceElementCommon.LineTrace(this.hoi, PROFILE_KEY)) return this.hoi.HitResult
        }
        WRl(t, i) {
            var t = t.deref();
            return !(!t?.IsValid() || !(t = LockOnUtils_1.LockOnUtils.GetLockOnTargetLocation(t)) || !HudUnitUtils_1
                .HudUnitUtils.PositionUtil.ProjectWorldToScreen(t, this.jma) || (this.noi?.SetTargetItemOffset(
                    this.jma.X, this.jma.Y), 0))
        }
        Yhc(i, o, e, s, r, n, l, h, t, a, _, u, m) {
            let v = Number.MIN_VALUE,
                U = void 0;
            var d = o.D_K2_GetActorLocation();
            if (void 0 !== m) {
                m = ModelManager_1.ModelManager.BulletModel.GetBulletSetByAttacker(m);
                if (!m) return;
                let t = e;
                for (const k of m) {
                    var c = k.GetBulletInfo()
                        .BulletRowName;
                    if (i.CustomBulletTargetRowNameSet.Contains(c)) {
                        c = k.CheckGetComponent(183);
                        if (c) {
                            const e = d.op_Subtraction(c.ActorLocation)
                                .Size();
                            e < t && (t = e, U = k.CheckGetComponent(183)
                                ?.Owner)
                        }
                    }
                }
                if (U) return U
            }
            m = [];
            ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(e, 511, m);
            for (const O of m)
                if (LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(O, t, a)) {
                    let t = 0;
                    var f = O.Entity.GetComponent(0),
                        w = O.Entity.GetComponent(1)
                        .Owner;
                    switch (f?.GetEntityType()) {
                        case Protocol_1.Aki.Protocol.kks.Proto_Player:
                        case Protocol_1.Aki.Protocol.kks.Proto_Npc:
                            continue;
                        case Protocol_1.Aki.Protocol.kks.Proto_SceneItem:
                            if (void 0 === O.Entity.GetComponent(168) || 7 !== f.GetBaseInfo()
                                .Camp) continue;
                            t = h;
                            break;
                        case Protocol_1.Aki.Protocol.kks.Proto_Animal:
                        case Protocol_1.Aki.Protocol.kks.Proto_Monster:
                            var A = O.Entity.GetComponent(2);
                            if (A && LockOnUtils_1.LockOnUtils.CheckFriendCamp(A.Actor.Camp)) continue;
                            t = l
                    }
                    if (this.Jhc(_, f?.GetBaseInfo()
                            ?.Category)) {
                        var C = LockOnUtils_1.LockOnUtils.GetLockOnTargetLocation(w);
                        if (C) {
                            var E = HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(C, this.jma),
                                S = this.jma.Size();
                            if (E && !(r < S)) {
                                E = this.Coi(o, d, C);
                                if (E?.bBlockingHit) {
                                    var E = E.Actors.Get(0),
                                        F = ModelManager_1.ModelManager.CreatureModel.GetEntityActorByChildActor(E);
                                    if (w !== E && w !== F) continue
                                }
                                E = (1 - d.op_Subtraction(C)
                                    .Size() / e) * s + (1 - S / r) * n + t;
                                E < v || (v = E, U = w)
                            }
                        }
                    }
                } if (u && 0 < u.length) {
                var p = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(Global_1.Global.BaseCharacter, UE
                        .GamePartitionSubsystem.StaticClass())
                    ?.GetGamePartition(0);
                if (p?.IsValid())
                    for (const L of u) {
                        var M = p.RangeQuery(d, e, L);
                        for (let t = 0, i = M.Num(); t < i; ++t) {
                            var g, y, H, q = M.Get(t)
                                .Actor;
                            q?.IsValid() && !q.bHidden && (H = LockOnUtils_1.LockOnUtils.GetLockOnTargetLocation(
                                q)) && (y = HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(H, this
                                    .jma), g = this.jma.Size(), !y || r < g || (y = d.op_Subtraction(H)
                                    .Size(), (H = MathUtils_1.MathUtils.Clamp((1 - y / e) * s, 0, 1) +
                                        MathUtils_1.MathUtils.Clamp((1 - g / r) * n, 0, 1)) < v) || (v = H, U =
                                    q))
                        }
                    }
            }
            return U
        }
        Jhc(t, i) {
            if (!t || 0 === t.length) return !0;
            if (void 0 !== i)
                for (const o of t)
                    if ((0, IUtil_1.matchCategory)(o, i)) return !0;
            return !1
        }
    }(exports.FollowShootAutoAimHandle = FollowShootAutoAimHandle)
    .Ult = Stats_1.Stat.Create("[BattleView]FollowShootAimHandleTick");
//# sourceMappingURL=FollowShootAutoAimHandle.js.map
