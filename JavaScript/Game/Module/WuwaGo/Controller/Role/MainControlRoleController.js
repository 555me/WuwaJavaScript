"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MainControlRoleController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine"),
    Rotator_1 = require("../../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    Global_1 = require("../../../../Global"),
    ScreenPositionTraceCapability_1 = require(
        "../../../../LevelGamePlay/SplineConstrainedDrag/Capability/ScreenPositionTraceCapability"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    WuWaGoPullRodEntity_1 = require("../../Model/GameplayEntity/WuWaGoPullRodEntity"),
    WuWaGoFactory_1 = require("../../WuWaGoFactory"),
    WuWaGoGlobal_1 = require("../../WuWaGoGlobal"),
    WuWaGoUtil_1 = require("../../WuWaGoUtil"),
    GameplayEntityActionExecutor_1 = require("../GameplayEntity/GameplayEntityActionExecutor"),
    ClimbCapability_1 = require("./Capability/ClimbCapability"),
    MoveCapability_1 = require("./Capability/MoveCapability"),
    WuWaGoRoleController_1 = require("./WuWaGoRoleController");
class MainControlRoleController extends WuWaGoRoleController_1.WuWaGoRoleController {
        constructor(t, i, e) {
            super(t, i, e), this.En0 = void 0, this.cd0 = void 0, this.In0 = void 0, this.Tn0 = void 0, this.E$0 = !
                1, this.I$0 = !1, this.R$0 = void 0, this._4p = new UE.KuroHitResult, this.L$0 = Vector_1.Vector
                .Create(), this.p00 = Vector_1.Vector.Create(), this.w$0 = new Set, this.SR0 = void 0, this.MR0 = 0,
                this.ER0 = 0, this.IR0 = void 0, this.TR0 = 0, this.RR0 = 0, this.LR0 = [], this.wR0 = Vector_1
                .Vector.Create(), this.bR0 = Vector_1.Vector.Create(), this.PR0 = Vector_1.Vector.Create(), this
                .AR0 = Vector_1.Vector.Create(), this.UR0 = Vector_1.Vector.Create(), this.w90 = void 0, this.bn0 =
                () => {
                    this.In0?.SetResult()
                }, this.b$0 = (t, i, e) => {
                    this.Nqe(e)
                }, this.P$0 = (t, i) => {
                    this.GameMode.IsRollbackRestoring || ((t = this.A$0(t, i)) ? this.U$0(t) : Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "玩家点击未命中 LinkGrid"))
                }, this.D$0 = (t, i) => {
                    this.GameMode.IsRollbackRestoring || (i = 0 === (t = this.A$0(t, i))
                        ?.Id ? void 0 : t, this.kR0(i), this.qR0(i))
                }, this.x$0 = t => {
                    var i;
                    this.GameMode.IsRollbackRestoring || (i = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(
                        this.Role.StandGridId)) && this.Tn0?.length && (t = this.B$0(t, i)) && this.U$0(t)
                }, this.k$0 = () => {
                    var t;
                    this.GameMode.IsRollbackRestoring || (t = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(
                        this.Role.StandGridId)) && this.v00(t) && this.G$0(t)
                }, this.jR0 = async t => (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "执行动作", [
                        "hitGrid", t.Coordinate
                    ]), t.IsOccupied && !await this.TryAttackOnGrid(t) ? (Log_1.Log.CheckError() && Log_1.Log
                        .Error("WuWaGo", 18, "攻击失败"), 0) : (await this.fd0(t) || await this.En0.MoveToGrid(t),
                        2)), this.En0 = new MoveCapability_1.MoveCapability(t), this.cd0 = new ClimbCapability_1
                    .ClimbCapability(t), this.R$0 = new ScreenPositionTraceCapability_1
                    .ScreenPositionTraceCapability, this.R$0.GetLineTrace(!1, QueryTypeDefine_1.KuroTraceTypeQuery
                        .AcrossBlock), this.R$0.Activate()
        }
        OnCreate() {
            return !!super.OnCreate() && (this.Role.AddStandGridChangedListener(this.b$0), !0)
        }
        OnDestroy() {
            this.Role.RemoveStandGridChangedListener(this.b$0), this.F$0(!1), this.R$0?.Deactivate(), this.R$0 =
                void 0, this.DR0(!0), this.b90("Destroy"), this.cd0.ExitClimbIdle(), this.In0?.SetResult(), this
                .In0 = void 0, this.Tn0 = void 0;
            for (const t of this.LR0) t?.IsValid() && WuWaGoFactory_1.WuWaGoFactory.DestroyApplique(t);
            this.LR0.length = 0, super.OnDestroy()
        }
        async OnExecuteAction() {
            this.Tn0 = this.Pn0(), await this.gd0(), this.GameMode.BeginPlayerActionTracking(), this.In0 =
                new CustomPromise_1.CustomPromise, this.F$0(!0), await this.In0?.Promise, this.F$0(!1), this.DR0(!
                0), this.xR0()
        }
        OnBeforeAttack(t) {
            this.En0.FaceTowardsGrid(t)
        }
        Nqe(t) {
            var i, e;
            this.GameMode.IsCinematicPlaying || (i = ModelManager_1.ModelManager.WuWaGoModel?.GameData) && (i = i
                .ProgressTotalGridCount, e = t?.EntityType, !t || e !== IComponent_1.EWuWaGoEntityType
                .SaveGrid && e !== IComponent_1.EWuWaGoEntityType.EndGrid || (e = !this.w$0.has(t.Id), this.w$0
                    .add(t.Id), e && ControllerHolder_1.ControllerHolder.WuWaGoController
                    .NotifyArrivedSavePoint(t)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnWuWaGoProgressUpdate, this.w$0.size, i))
        }
        F$0(t) {
            this.E$0 !== t && (this.E$0 = t, this.Role.IsAcceptingInput = t, this.GameMode
                .NotifyMainControlInputAcceptingChanged(t), t ? (EventSystem_1.EventSystem.Add(EventDefine_1
                        .EEventName.OnWuWaGoUserPickScreen, this.P$0), EventSystem_1.EventSystem.Add(
                        EventDefine_1.EEventName.OnWuWaGoUserPreviewScreen, this.D$0), EventSystem_1.EventSystem
                    .Add(EventDefine_1.EEventName.OnWuWaGoUserPickDirection, this.x$0), EventSystem_1
                    .EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoUserUseInteraction, this.k$0)) : (
                    EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoUserPickScreen, this.P$0),
                    EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoUserPreviewScreen, this
                        .D$0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                        .OnWuWaGoUserPickDirection, this.x$0), EventSystem_1.EventSystem.Remove(EventDefine_1
                        .EEventName.OnWuWaGoUserUseInteraction, this.k$0)), this.N$0())
        }
        async U$0(t) {
            await this.V$0(async () => this.jR0(t))
        }
        async V$0(i) {
            if (this.E$0) {
                this.b90("RunPlayerInputAction"), this.F$0(!1), this.xR0(), this.DR0(!1);
                let t = 0;
                try {
                    t = await i()
                } finally {
                    0 === t ? this.GameMode.ResetPlayerActionCaptures() : 1 === t && this.GameMode
                        .FlushPendingPlayerActionTracking()
                }
                2 === t ? this.bn0() : (await this.gd0(), this.F$0(!0))
            }
        }
        async fd0(t) {
            var i, e = ModelManager_1.ModelManager.WuWaGoModel.GetGridById(this.Role.StandGridId);
            return !!e && !(t.IsOccupied && t.OccupiedUnitId !== this.Role.Id || (e = "Vertical" === e.GridShape,
                i = "Vertical" === t.GridShape, !e && i ? (await this.cd0.GroundToWall(t), 0) : e && !i ? (
                    await this.cd0.WallToGround(t), 0) : !e || !i || (await this.cd0.MoveOnWall(t), 0)))
        }
        async G$0(e) {
            await this.V$0(async () => {
                var t, i = this.S00(e);
                return i ? (t = this.P90(i), i = GameplayEntityActionExecutor_1
                    .GameplayEntityActionExecutor.ExecutePullRodImmediately(this.GameMode, i),
                    await Promise.all([t, i]), this.Tn0 = this.Pn0(), 1) : (Log_1.Log
                .CheckError() && Log_1.Log.Error("WuWaGo", 18, "拉杆实体不存在", ["gridId", e.Id]), 0)
            })
        }
        async PlayHintMoveAsync(t) {
            var i, e = ModelManager_1.ModelManager.WuWaGoModel;
            e && ((i = Vector_1.Vector.Create())
                .DeepCopy(t), (e = e.GetGrid(i)) ? await this.jR0(e) : Log_1.Log.CheckError() && Log_1.Log
                .Error("WuWaGo", 18, "播片提示步未命中格", ["coordinate", t.ToString()]))
        }
        async PlayHintInteractAsync() {
            var t, i = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId);
            i && this.v00(i) && (i = this.S00(i)) && (t = this.P90(i), i = GameplayEntityActionExecutor_1
                .GameplayEntityActionExecutor.ExecutePullRodImmediately(this.GameMode, i), await Promise.all([t,
                    i
                ]))
        }
        async P90(t) {
            var i = WuWaGoGlobal_1.WuWaGoGlobal.GetMainControlPullRodMontageByState(t.State);
            if (i) {
                var e = ModelManager_1.ModelManager.WuWaGoModel?.GameData.OriginTransform,
                    o = (this.Role.IsActorValid() && t.IsActorValid() && e && (o = t
                    .GetFacingTargetWorldPosition()) && (WuWaGoUtil_1.WuWaGoUtil.ComputeFaceTowardsRotations(this
                                .Role, o, e, MainControlRoleController.nz0, MainControlRoleController.sz0), this
                            .Role.SetActorWorldRotation(MainControlRoleController.nz0), this.Role.SetRotator(
                                MainControlRoleController.sz0)), "关卡.Common.状态.常态" === t.State ? "Open" :
                        "关卡.Common.状态.激活" === t.State ? "Close" : "Unknown");
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "播放主控拉杆交互动画", ["state", t.State], ["action",
                    o
                ], ["montage", i.GetName()]), this.b90("ReplayPullRodMontage"), this.w90 = i;
                try {
                    await WuWaGoUtil_1.WuWaGoUtil.PlayMontageOnActor(this.Role, i)
                } finally {
                    this.w90 === i && (this.w90 = void 0)
                }
            } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "当前拉杆状态未配置对应主控交互动画，跳过播放", ["state", t
                .State
            ])
        }
        b90(t) {
            var i, e = this.w90;
            e && (i = WuWaGoUtil_1.WuWaGoUtil.GetActorAnimInstance(this.Role, "StopPullRodInteractMontage"), this
                .w90 = void 0, i) && (i.GetCurrentActiveMontage() === e || i.Montage_IsPlaying(e)) && (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "打断主控拉杆交互动画", ["reason", t], ["montage", e
                    .GetName()
                ]), i.Montage_Stop(MainControlRoleController.U90, e))
        }
        N$0() {
            var t = this.H$0();
            t !== this.I$0 && (this.I$0 = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnWuWaGoInteractionAvailable, t))
        }
        H$0() {
            var t;
            return !!this.E$0 && !!(t = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role
                .StandGridId)) && this.v00(t)
        }
        A$0(t, i) {
            if (this.R$0 && this.Tn0?.length) {
                var e = (ModelManager_1.ModelManager.WuWaGoModel?.GameData)
                    ?.OriginTransform;
                if (e) {
                    this.L$0.Set(t, i, 0);
                    t = (0, puerts_1.$ref)(this._4p);
                    if (this.R$0.GetHitResultAtScreenPosition(this.L$0, t, "WuWaGo.Raycast")) {
                        var o = (0, puerts_1.$unref)(t),
                            r = o.Actors.Num();
                        for (let t = 0; t < r; t++) {
                            var a = o.Actors.Get(t);
                            if (a?.IsValid() && (a.IsA(UE.BP_WuWaGo_LandBox_C.StaticClass()) || a.IsA(UE
                                    .BP_WuWaGo_WallBox_C.StaticClass()) || this.$$0(a))) {
                                WuWaGoUtil_1.WuWaGoUtil.ConvertWorldPositionToCoordinate(e, Vector_1.Vector.Create(a
                                        .D_K2_GetActorLocation()), this.p00), WuWaGoUtil_1.WuWaGoUtil
                                    .SnapVectorToHalf(this.p00);
                                a = this.Tn0.find(t => t.Coordinate.Equals(this.p00));
                                if (a) return a
                            }
                        }
                    }
                }
            }
        }
        B$0(t, r) {
            if (this.Tn0?.length && Global_1.Global.CharacterController) {
                var a = ModelManager_1.ModelManager.WuWaGoModel?.GameData?.OriginTransform;
                if (a) {
                    let e = 0,
                        o = 0;
                    switch (t) {
                        case 0:
                            o = -1;
                            break;
                        case 1:
                            o = 1;
                            break;
                        case 2:
                            e = -1;
                            break;
                        case 3:
                            e = 1;
                            break;
                        default:
                            return
                    }
                    var s, n, h, l = this.W$0(r, a);
                    if (l) {
                        let t = void 0,
                            i = 0;
                        for (const _ of this.Tn0) _.Id !== r.Id && (s = this.W$0(_, a)) && (h = s.X - l.X, s = s.Y -
                            l.Y, (n = Math.sqrt(h * h + s * s)) < 1 || (h = (h * e + s * o) / n) > i && (i = h,
                                t = _));
                        return t
                    }
                }
            }
        }
        W$0(t, i) {
            var e = Global_1.Global.CharacterController;
            if (e) {
                i = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(i, t.Coordinate)
                    .ToUeVector(), t = new UE.Vector2D, t = (0, puerts_1.$ref)(t);
                if (UE.GameplayStatics.D_ProjectWorldToScreen(e, i, t, !1)) return {
                    X: (e = (0, puerts_1.$unref)(t))
                        .X,
                    Y: e.Y
                }
            }
        }
        fA0(i) {
            if (i?.IsValid()) {
                let t = i.GetAttachParentActor();
                if (void 0 !== t && void 0 !== (t = t.GetAttachParentActor()) && t.IsA(UE.BP_BaseItem_C
                    .StaticClass())) return t
            }
        }
        $$0(t) {
            return void 0 !== this.fA0(t)
        }
        kR0(t) {
            t !== this.SR0 && (this.GR0(!0), t) && (this.SR0 = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "WuWaGo", 18, "UpdateGridHoverEffect", ["grid", t.Coordinate]), this.OR0(t))
        }
        async OR0(t) {
            var i, e, o = WuWaGoGlobal_1.WuWaGoGlobal.Setting;
            o?.IsValid() && t.Applique?.IsValid() && (i = ModelManager_1.ModelManager.WuWaGoModel?.GameData)
                ?.OriginTransform && (o = o.GridHoverEffect.ToAssetPathName(), e = ++this.ER0, o =
                    await WuWaGoUtil_1.WuWaGoUtil.PlayEffectAtCoordinate(o, i.OriginTransform, t.Coordinate, t
                        .Rotator, t.Applique), e !== this.ER0 || this.SR0 !== t ? EffectSystem_1.EffectSystem
                    .StopEffectById(o, "WuWaGo.Hover.Outdated", !0) : this.MR0 = o)
        }
        GR0(t) {
            this.ER0++, EffectSystem_1.EffectSystem.IsValid(this.MR0) && EffectSystem_1.EffectSystem.StopEffectById(
                this.MR0, "WuWaGo.Hover.Clear", t), this.MR0 = 0, this.SR0 = void 0
        }
        qR0(t) {
            t = this.FR0(t);
            t !== this.IR0 && (this.NR0(!0), t) && (this.IR0 = t, this.VR0(t))
        }
        async VR0(t) {
            var i, e, o, r, a = WuWaGoGlobal_1.WuWaGoGlobal.Setting;
            a?.IsValid() && (i = t.GetActorAsObject(), t.IsActorValid()) && i && (e = ModelManager_1.ModelManager
                    .WuWaGoModel?.GameData)
                ?.OriginTransform && (a = a.GridHoverRedArrowEffect.ToAssetPathName(), o = 2 * t
                    .GetCapsuleHalfHeight(), r = ++this.RR0, a = await WuWaGoUtil_1.WuWaGoUtil
                    .PlayEffectAtCoordinate(a, e.OriginTransform, t.Coordinate, t.Rotator, i, o), r !== this.RR0 ||
                    this.IR0 !== t ? EffectSystem_1.EffectSystem.StopEffectById(a, "WuWaGo.RedArrow.Outdated", !0) :
                    this.TR0 = a)
        }
        NR0(t) {
            this.RR0++, EffectSystem_1.EffectSystem.IsValid(this.TR0) && EffectSystem_1.EffectSystem.StopEffectById(
                this.TR0, "WuWaGo.RedArrow.Clear", t), this.TR0 = 0, this.IR0 = void 0
        }
        DR0(t) {
            this.GR0(t), this.NR0(t)
        }
        FR0(t) {
            if (t) {
                t = this.GetHostileRoleOnGrid(t);
                if (t && t.IsMonster && this.CanAttackTarget(t)) return t
            }
        }
        Pn0() {
            var t = ModelManager_1.ModelManager.WuWaGoModel,
                i = t.GetGridById(this.Role.StandGridId);
            if (i) {
                var e = [],
                    o = Vector_1.Vector.Create();
                for (const a of i.LinkedDirections) {
                    i.Coordinate.Addition(a, o);
                    var r = t.GetGrid(o);
                    r && r.IsBidirectionalLinkedTo(i) && e.push(r)
                }
                return e
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "FindLinkGrid：当前所在的Grid不存在", ["StandGridId",
                this.Role.StandGridId
            ])
        }
        async gd0() {
            var t = ModelManager_1.ModelManager.WuWaGoModel,
                e = t.GetGridById(this.Role.StandGridId);
            if (e) {
                var o = t.GameData,
                    r = [];
                if (this.Tn0?.length)
                    for (const _ of this.Tn0) _.Id !== this.Role.StandGridId && (r.push({
                        Position: WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(o
                            .OriginTransform, _.Coordinate),
                        Rotator: this.HR0(_, e, o.OriginTransform, Rotator_1.Rotator.Create())
                    }), r.push({
                        Position: WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(o
                            .OriginTransform, e.Coordinate),
                        Rotator: this.HR0(e, _, o.OriginTransform, Rotator_1.Rotator.Create())
                    }));
                let i = 0;
                for (; i < r.length && i < this.LR0.length; i++) {
                    var a, s = this.LR0[i];
                    s?.IsValid() && (a = r[i], s.D_K2_SetActorLocationAndRotation(a.Position.ToUeVector(), a.Rotator
                        .ToUeRotator(), !1, void 0, !0), s.SetActorHiddenInGame(!1))
                }
                var n = [];
                for (let t = i; t < r.length; t++) {
                    var h = r[t];
                    n.push(WuWaGoFactory_1.WuWaGoFactory.CreateCanMoveTipsApplique(h.Position, h.Rotator, o
                        .PlaneMeshCache))
                }
                if (n.length)
                    for (const u of await Promise.all(n)) u?.IsValid() && this.LR0.push(u);
                for (let t = r.length; t < this.LR0.length; t++) {
                    var l = this.LR0[t];
                    l?.IsValid() && l.SetActorHiddenInGame(!0)
                }
            } else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "ShowLinkGrids：当前所在的Grid不存在", [
                "StandGridId", this.Role.StandGridId
            ]), this.xR0()
        }
        xR0() {
            for (const t of this.LR0) t?.IsValid() && t.SetActorHiddenInGame(!0)
        }
        HR0(t, i, e, o) {
            if (WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(e, t.Coordinate, this.AR0), WuWaGoUtil_1
                .WuWaGoUtil.GetWorldPositionByCoordinate(e, i.Coordinate, this.UR0), this.UR0.Subtraction(this.AR0,
                    this.wR0), "Horizontal" === t.GridShape) this.bR0.DeepCopy(Vector_1.Vector.UpVector);
            else {
                i = t.WallFrame;
                if (!i) return WuWaGoUtil_1.WuWaGoUtil.GetWorldRotator(e, t.GetLinkRotator(), o);
                this.bR0.Set(-i.WallNormalX * i.OwnerSign, -i.WallNormalY * i.OwnerSign, 0)
            }
            e.GetRotation()
                .RotateVector(this.bR0, this.PR0);
            i = this.wR0.DotProduct(this.PR0);
            if (this.wR0.X -= this.PR0.X * i, this.wR0.Y -= this.PR0.Y * i, this.wR0.Z -= this.PR0.Z * i, this.wR0
                .IsNearlyZero()) return WuWaGoUtil_1.WuWaGoUtil.GetWorldRotator(e, t.GetLinkRotator(), o);
            this.wR0.Normalize();
            i = UE.KismetMathLibrary.MakeRotFromXZ(this.wR0.ToUeVectorOld(), this.PR0.ToUeVectorOld());
            return o.Set(i.Pitch, i.Yaw, i.Roll), o
        }
        OnRollbackRestore() {
            this.F$0(!1), this.DR0(!0), this.xR0(), this.Role.IsClimbing ? this.cd0.EnterClimbIdle() : this.cd0
                .ExitClimbIdle(), this.Tn0 = void 0, this.In0?.SetResult(), this.In0 = void 0
        }
        S00(t) {
            t = ModelManager_1.ModelManager.WuWaGoModel.GameData.GetGameplayEntityByGrid(t, IComponent_1
                .EWuWaGoEntityType.PullRod);
            return t instanceof WuWaGoPullRodEntity_1.WuWaGoPullRodEntity ? t : void 0
        }
        v00(t) {
            return ModelManager_1.ModelManager.WuWaGoModel.GameData.GetGameplayEntityByGrid(t, IComponent_1
                .EWuWaGoEntityType.PullRod) instanceof WuWaGoPullRodEntity_1.WuWaGoPullRodEntity
        }
    }(exports.MainControlRoleController = MainControlRoleController)
    .nz0 = Rotator_1.Rotator.Create(), MainControlRoleController.sz0 = Rotator_1.Rotator.Create(),
    MainControlRoleController.U90 = .1;
//# sourceMappingURL=MainControlRoleController.js.map
