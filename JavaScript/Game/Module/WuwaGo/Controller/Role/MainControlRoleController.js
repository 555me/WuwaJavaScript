"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MainControlRoleController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../../Core/Define/QueryTypeDefine");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
Global_1 = require("../../../../Global");
ScreenPositionTraceCapability_1 = require("../../../../LevelGamePlay/SplineConstrainedDrag/Capability/ScreenPositionTraceCapability");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
WuWaGoPullRodEntity_1 = require("../../Model/GameplayEntity/WuWaGoPullRodEntity");
WuWaGoFactory_1 = require("../../WuWaGoFactory");
WuWaGoGlobal_1 = require("../../WuWaGoGlobal");
WuWaGoUtil_1 = require("../../WuWaGoUtil");
GameplayEntityActionExecutor_1 = require("../GameplayEntity/GameplayEntityActionExecutor");
ClimbCapability_1 = require("./Capability/ClimbCapability");
MoveCapability_1 = require("./Capability/MoveCapability");
WuWaGoRoleController_1 = require("./WuWaGoRoleController");
class MainControlRoleController extends WuWaGoRoleController_1.WuWaGoRoleController
{
    constructor(t, i, e)
    {
        super(t, i, e);
        this.Pn0 = void 0;
        this.vd0 = void 0;
        this.An0 = void 0;
        this.Un0 = void 0;
        this.BW0 = !1;
        this.kW0 = !1;
        this.qW0 = void 0;
        this.m4p = new UE.KuroHitResult;
        this.OW0 = Vector_1.Vector.Create();
        this.T00 = Vector_1.Vector.Create();
        this.ZR0 = void 0;
        this.eL0 = 0;
        this.tL0 = 0;
        this.iL0 = void 0;
        this.rL0 = 0;
        this.oL0 = 0;
        this.nL0 = [];
        this.sL0 = Vector_1.Vector.Create();
        this.aL0 = Vector_1.Vector.Create();
        this.hL0 = Vector_1.Vector.Create();
        this.lL0 = Vector_1.Vector.Create();
        this._L0 = Vector_1.Vector.Create();
        this.UH0 = void 0;
        this.kn0 = () =>
        {
            this.An0?.SetResult()
        };
        this.pSv = (t, i, e) =>
        {
            this.Nqe(e);
            this.ns0(e)
        };
        this.VW0 = (t, i) =>
        {
            this.GameMode.IsRollbackRestoring || ((t = this.HW0(t, i)) ? this.jW0(t) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "玩家点击未命中 LinkGrid"))
        };
        this.$W0 = (t, i) =>
        {
            this.GameMode.IsRollbackRestoring || (i = 0 === (t = this.HW0(t, i))?.Id ? void 0 : t; this.mL0(i); this.gL0(i))
        };
        this.WW0 = (t, i) =>
        {
            var e;
            this.GameMode.IsRollbackRestoring || (e = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId)) && this.Un0?.length && (t = this.KW0(t, i, e)) && this.jW0(t)
        };
        this.QW0 = () =>
        {
            var t;
            this.GameMode.IsRollbackRestoring || (t = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId)) && this.R00(t) && this.XW0(t)
        };
        this.ML0 = async t => (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "执行动作", ["hitGrid", t.Coordinate]), t.IsOccupied && !await this.TryAttackOnGrid(t) ? (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "攻击失败"), 0) : (await this.Ed0(t) || await this.Pn0.MoveToGrid(t), 2));
        this.Pn0 = new MoveCapability_1.MoveCapability(t);
        this.vd0 = new ClimbCapability_1.ClimbCapability(t);
        this.qW0 = new ScreenPositionTraceCapability_1.ScreenPositionTraceCapability;
        this.qW0.GetLineTrace(!1, QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock);
        this.qW0.Activate()
    }
    OnCreate()
    {
        return !!super.OnCreate() && (this.Role.AddStandGridChangedListener(this.pSv), !0)
    }
    OnDestroy()
    {
        this.Role.RemoveStandGridChangedListener(this.pSv);
        this.JW0(!1);
        this.qW0?.Deactivate();
        this.qW0 = void 0;
        this.uL0(!0);
        this.DH0("Destroy");
        this.vd0.ExitClimbIdle();
        this.An0?.SetResult();
        this.An0 = void 0;
        this.Un0 = void 0;
        for (const t of this.nL0) t?.IsValid() && WuWaGoFactory_1.WuWaGoFactory.DestroyApplique(t);
        this.nL0.length = 0, super.OnDestroy()
    }
    async OnExecuteAction()
    {
        this.Un0 = this.qn0(), await this.Md0();
        this.GameMode.BeginPlayerActionTracking();
        this.An0 = new CustomPromise_1.CustomPromise;
        this.JW0(!0), await this.An0?.Promise;
        this.JW0(!1);
        this.uL0(!0);
        this.cL0()
    }
    async OnBeforeAttack(t)
    {
        await super.OnBeforeAttack(t);
        this.Pn0.FaceTowardsGrid(t)
    }
    Nqe(t)
    {
        var i, e, o;
        this.GameMode.IsCinematicPlaying || (i = ModelManager_1.ModelManager.WuWaGoModel?.GameData) && (e = i.ProgressTotalGridCount; o = t?.EntityType, !t || o !== IComponent_1.EWuWaGoEntityType.SaveGrid && o !== IComponent_1.EWuWaGoEntityType.EndGrid || (o = !i.VisitedProgressGridIds.has(t.Id), i.VisitedProgressGridIds.add(t.Id), o && ControllerHolder_1.ControllerHolder.WuWaGoController.NotifyArrivedSavePoint(t)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoProgressUpdate, i.VisitedProgressGridIds.size, e))
    }
    ns0(t)
    {
        t?.EntityType === IComponent_1.EWuWaGoEntityType.EndGrid && ControllerHolder_1.ControllerHolder.WuWaGoController.EndGameplay(!0)
    }
    JW0(t)
    {
        this.BW0 !== t && (this.BW0 = t; this.Role.IsAcceptingInput = t; this.GameMode.NotifyMainControlInputAcceptingChanged(t), t ? (EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoUserPickScreen; this.VW0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoUserPreviewScreen; this.$W0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoUserPickDirection; this.WW0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnWuWaGoUserUseInteraction; this.QW0)) : (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoUserPickScreen; this.VW0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoUserPreviewScreen; this.$W0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoUserPickDirection; this.WW0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnWuWaGoUserUseInteraction; this.QW0)); this.ZW0())
    }
    SetInputAcceptingFromExternal(t)
    {
        this.JW0(t)
    }
    async jW0(t)
    {
        await this.eK0(async () => this.ML0(t))
    }
    async eK0(i)
    {
        if (this.BW0)
        {
            this.DH0("RunPlayerInputAction");
            this.JW0(!1);
            this.cL0();
            this.uL0(!1);
            let t = 0;
            try
            {
                t = await i()
            }
            finally
            {
                0 === t ? this.GameMode.ResetPlayerActionCaptures() : 1 === t && this.GameMode.FlushPendingPlayerActionTracking()
            }
            2 === t ? this.kn0() : (await this.Md0(); this.JW0(!0))
        }
    }
    async Ed0(t)
    {
        var i;
        e = ModelManager_1.ModelManager.WuWaGoModel.GetGridById(this.Role.StandGridId);
        return !!e && !(t.IsOccupied && t.OccupiedUnitId !== this.Role.Id || (e = "Vertical" === e.GridShape; i = "Vertical" === t.GridShape, !e && i ? (await this.vd0.GroundToWall(t), 0) : e && !i ? (await this.vd0.WallToGround(t), 0) : !e || !i || (await this.vd0.MoveOnWall(t), 0)))
    }
    async XW0(e)
    {
        await this.eK0(async () =>
        {
            var t;
            i = this.w00(e);
            return i ? (t = this.xH0(i); i = GameplayEntityActionExecutor_1.GameplayEntityActionExecutor.ExecutePullRodImmediately(this.GameMode, i), await Promise.all([t, i]); this.Un0 = this.qn0(), 1) : (Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "拉杆实体不存在", ["gridId", e.Id]), 0)
        })
    }
    async PlayHintMoveAsync(t)
    {
        var i;
        e = ModelManager_1.ModelManager.WuWaGoModel;
        e && ((i = Vector_1.Vector.Create()).DeepCopy(t), (e = e.GetGrid(i)) ? e.Id !== this.Role.StandGridId && await this.ML0(e) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "播片提示步未命中格", ["coordinate", t.ToString()]))
    }
    async PlayHintInteractAsync()
    {
        var t;
        i = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId);
        i && this.R00(i) && (i = this.w00(i)) && (t = this.xH0(i); i = GameplayEntityActionExecutor_1.GameplayEntityActionExecutor.ExecutePullRodImmediately(this.GameMode, i), await Promise.all([t, i]))
    }
    async xH0(t)
    {
        var i = WuWaGoGlobal_1.WuWaGoGlobal.GetMainControlPullRodMontageByState(t.State);
        if (i)
        {
            var e = ModelManager_1.ModelManager.WuWaGoModel?.GameData.OriginTransform;
            o = (this.Role.IsActorValid() && t.IsActorValid() && e && (o = t.GetFacingTargetWorldPosition()) && (WuWaGoUtil_1.WuWaGoUtil.ComputeFaceTowardsRotations(this.Role, o, e, MainControlRoleController.ZZ0, MainControlRoleController.eev); this.Role.SetActorWorldRotation(MainControlRoleController.ZZ0); this.Role.SetRotator(MainControlRoleController.eev)), "关卡.Common.状态.常态" === t.State ? "Open" : "关卡.Common.状态.激活" === t.State ? "Close" : "Unknown");
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "播放主控拉杆交互动画", ["state", t.State], ["action", o], ["montage";
i.GetName()]);
            this.DH0("ReplayPullRodMontage");
            this.UH0 = i;
            try
            {
                await WuWaGoUtil_1.WuWaGoUtil.PlayMontageOnActor(this.Role, i)
            }
            finally
            {
                this.UH0 === i && (this.UH0 = void 0)
            }
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "当前拉杆状态未配置对应主控交互动画，跳过播放", ["state", t.State])
    }
    DH0(t)
    {
        var i;
        e = this.UH0;
        e && (i = WuWaGoUtil_1.WuWaGoUtil.GetActorAnimInstance(this.Role, "StopPullRodInteractMontage"); this.UH0 = void 0, i) && (i.GetCurrentActiveMontage() === e || i.Montage_IsPlaying(e)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "打断主控拉杆交互动画", ["reason", t], ["montage";
e.GetName()]), i.Montage_Stop(MainControlRoleController.kH0, e))
    }
    ZW0()
    {
        var t = this.tK0();
        t !== this.kW0 && (this.kW0 = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoInteractionAvailable, t))
    }
    tK0()
    {
        var t;
        return !!this.BW0 && !!(t = ModelManager_1.ModelManager.WuWaGoModel?.GetGridById(this.Role.StandGridId)) && this.R00(t)
    }
    HW0(t, i)
    {
        if (this.qW0 && this.Un0?.length)
        {
            var e = (ModelManager_1.ModelManager.WuWaGoModel?.GameData)?.OriginTransform;
            if (e)
            {
                this.OW0.Set(t, i, 0);
                t = (0, puerts_1.$ref)(this.m4p);
                if (this.qW0.GetHitResultAtScreenPosition(this.OW0, t, "WuWaGo.Raycast"))
                {
                    var o = (0, puerts_1.$unref)(t);
                    r = o.Actors.Num();
                    for (let t = 0; t < r; t++)
                    {
                        var a = o.Actors.Get(t);
                        if (a?.IsValid() && (a.IsA(UE.BP_WuWaGo_LandBox_C.StaticClass()) || a.IsA(UE.BP_WuWaGo_WallBox_C.StaticClass()) || this.rK0(a)))
                        {
                            WuWaGoUtil_1.WuWaGoUtil.ConvertWorldPositionToCoordinate(e, Vector_1.Vector.Create(a.D_K2_GetActorLocation()); this.T00), WuWaGoUtil_1.WuWaGoUtil.SnapVectorToHalf(this.T00);
                            a = this.Un0.find(t => t.Coordinate.Equals(this.T00));
                            if (a) return a
                        }
                    }
                }
            }
        }
    }
    KW0(t, i, e)
    {
        if (this.Un0?.length)
        {
            var o = Math.sqrt(t * t + i * i);
            if (!(o < .001))
            {
                var r = t / o;
                a = i / o;
                s = ModelManager_1.ModelManager.WuWaGoModel?.GameData?.OriginTransform;
                if (s)
                {
                    var n, h, l;
                    _ = this.oK0(e, s);
                    if (_)
                    {
                        let t = void 0;
                        i = 0;
                        for (const u of this.Un0) u.Id !== e.Id && (n = this.oK0(u, s)) && (l = n.X - _.X; n = n.Y - _.Y, (h = Math.sqrt(l * l + n * n)) < 1 || (l = (l * r + n * a) / h) > i && (i = l; t = u));
                        return t
                    }
                }
            }
        }
    }
    oK0(t, i)
    {
        var e = Global_1.Global.CharacterController;
        if (e)
        {
            i = WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(i, t.Coordinate).ToUeVector();
            t = new UE.Vector2D;
            t = (0, puerts_1.$ref)(t);
            if (UE.GameplayStatics.D_ProjectWorldToScreen(e, i, t, !1)) return {
                X: (e = (0, puerts_1.$unref)(t)).X,
                Y: e.Y
            }
        }
    }
    QA0(i)
    {
        if (i?.IsValid())
        {
            let t = i.GetAttachParentActor();
            if (void 0 !== t && void 0 !== (t = t.GetAttachParentActor()) && t.IsA(UE.BP_BaseItem_C.StaticClass())) return t
        }
    }
    rK0(t)
    {
        return void 0 !== this.QA0(t)
    }
    mL0(t)
    {
        t !== this.ZR0 && (this.fL0(!0), t) && (this.ZR0 = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "UpdateGridHoverEffect", ["grid", t.Coordinate]); this.CL0(t))
    }
    async CL0(t)
    {
        var i, e;
        o = WuWaGoGlobal_1.WuWaGoGlobal.Setting;
        o?.IsValid() && t.Applique?.IsValid() && (i = ModelManager_1.ModelManager.WuWaGoModel?.GameData)?.OriginTransform && (o = o.GridHoverEffect.ToAssetPathName(); e = ++this.tL0; o = await WuWaGoUtil_1.WuWaGoUtil.PlayEffectAtCoordinate(o, i.OriginTransform, t.Coordinate, t.Rotator, t.Applique), e !== this.tL0 || this.ZR0 !== t ? EffectSystem_1.EffectSystem.StopEffectById(o, "WuWaGo.Hover.Outdated", !0) : this.eL0 = o)
    }
    fL0(t)
    {
        this.tL0++, EffectSystem_1.EffectSystem.IsValid(this.eL0) && EffectSystem_1.EffectSystem.StopEffectById(this.eL0, "WuWaGo.Hover.Clear", t);
        this.eL0 = 0;
        this.ZR0 = void 0
    }
    gL0(t)
    {
        t = this.pL0(t);
        t !== this.iL0 && (this.vL0(!0), t) && (this.iL0 = t; this.yL0(t))
    }
    async yL0(t)
    {
        var i, e, o, r;
        a = WuWaGoGlobal_1.WuWaGoGlobal.Setting;
        a?.IsValid() && (i = t.GetActorAsObject(), t.IsActorValid()) && i && (e = ModelManager_1.ModelManager.WuWaGoModel?.GameData)?.OriginTransform && (a = a.GridHoverRedArrowEffect.ToAssetPathName(); o = 2 * t.GetCapsuleHalfHeight(); r = ++this.oL0; a = await WuWaGoUtil_1.WuWaGoUtil.PlayEffectAtCoordinate(a, e.OriginTransform, t.Coordinate, t.Rotator, i, o), r !== this.oL0 || this.iL0 !== t ? EffectSystem_1.EffectSystem.StopEffectById(a, "WuWaGo.RedArrow.Outdated", !0) : this.rL0 = a)
    }
    vL0(t)
    {
        this.oL0++, EffectSystem_1.EffectSystem.IsValid(this.rL0) && EffectSystem_1.EffectSystem.StopEffectById(this.rL0, "WuWaGo.RedArrow.Clear", t);
        this.rL0 = 0;
        this.iL0 = void 0
    }
    uL0(t)
    {
        this.fL0(t);
        this.vL0(t)
    }
    pL0(t)
    {
        if (t)
        {
            t = this.GetHostileRoleOnGrid(t);
            if (t && t.IsMonster && this.CanAttackTarget(t)) return t
        }
    }
    qn0()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel;
        i = t.GetGridById(this.Role.StandGridId);
        if (i)
        {
            var e = [];
            o = Vector_1.Vector.Create();
            for (const a of i.LinkedDirections)
            {
                i.Coordinate.Addition(a, o);
                var r = t.GetGrid(o);
                r && r.IsBidirectionalLinkedTo(i) && e.push(r)
            }
            return e
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "FindLinkGrid：当前所在的Grid不存在", ["StandGridId";
this.Role.StandGridId])
    }
    async Md0()
    {
        var t = ModelManager_1.ModelManager.WuWaGoModel;
        e = t.GetGridById(this.Role.StandGridId);
        if (e)
        {
            var o = t.GameData;
            r = [];
            if (this.Un0?.length)
                for (const _ of this.Un0) _.Id !== this.Role.StandGridId && (r.push(
                {
                    Position: WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(o.OriginTransform, _.Coordinate),
                    Rotator: this.SL0(_, e, o.OriginTransform, Rotator_1.Rotator.Create())
                }), r.push(
                {
                    Position: WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(o.OriginTransform, e.Coordinate),
                    Rotator: this.SL0(e, _, o.OriginTransform, Rotator_1.Rotator.Create())
                }));
            let i = 0;
            for (; i < r.length && i < this.nL0.length; i++)
            {
                var a;
                s = this.nL0[i];
                s?.IsValid() && (a = r[i], s.D_K2_SetActorLocationAndRotation(a.Position.ToUeVector(), a.Rotator.ToUeRotator(), !1, void 0, !0); s.SetActorHiddenInGame(!1))
            }
            var n = [];
            for (let t = i; t < r.length; t++)
            {
                var h = r[t];
                n.push(WuWaGoFactory_1.WuWaGoFactory.CreateCanMoveTipsApplique(h.Position, h.Rotator, o.PlaneMeshCache))
            }
            if (n.length)
                for (const u of await Promise.all(n)) u?.IsValid() && this.nL0.push(u);
            for (let t = r.length; t < this.nL0.length; t++)
            {
                var l = this.nL0[t];
                l?.IsValid() && l.SetActorHiddenInGame(!0)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "ShowLinkGrids：当前所在的Grid不存在", ["StandGridId";
this.Role.StandGridId]);
        this.cL0()
    }
    cL0()
    {
        for (const t of this.nL0) t?.IsValid() && t.SetActorHiddenInGame(!0)
    }
    SL0(t, i, e, o)
    {
        if (WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(e, t.Coordinate; this.lL0), WuWaGoUtil_1.WuWaGoUtil.GetWorldPositionByCoordinate(e, i.Coordinate; this._L0); this._L0.Subtraction(this.lL0; this.sL0), "Horizontal" === t.GridShape) this.aL0.DeepCopy(Vector_1.Vector.UpVector);
        else
        {
            i = t.WallFrame;
            if (!i) return WuWaGoUtil_1.WuWaGoUtil.GetWorldRotator(e; t.GetLinkRotator(), o);
            this.aL0.Set(-i.WallNormalX * i.OwnerSign, -i.WallNormalY * i.OwnerSign, 0)
        }
        e.GetRotation().RotateVector(this.aL0; this.hL0);
        i = this.sL0.DotProduct(this.hL0);
        if (this.sL0.X -= this.hL0.X * i; this.sL0.Y -= this.hL0.Y * i; this.sL0.Z -= this.hL0.Z * i; this.sL0.IsNearlyZero()) return WuWaGoUtil_1.WuWaGoUtil.GetWorldRotator(e; t.GetLinkRotator(), o);
        this.sL0.Normalize();
        i = UE.KismetMathLibrary.MakeRotFromXZ(this.sL0.ToUeVectorOld(); this.hL0.ToUeVectorOld());
        return o.Set(i.Pitch, i.Yaw, i.Roll), o
    }
    OnRollbackRestore()
    {
        super.OnRollbackRestore();
        this.JW0(!1);
        this.uL0(!0);
        this.cL0();
        this.Role.IsClimbing ? this.vd0.EnterClimbIdle() : this.vd0.ExitClimbIdle();
        this.Un0 = void 0;
        this.An0?.SetResult();
        this.An0 = void 0
    }
    w00(t)
    {
        t = ModelManager_1.ModelManager.WuWaGoModel.GameData.GetGameplayEntityByGrid(t, IComponent_1.EWuWaGoEntityType.PullRod);
        return t instanceof WuWaGoPullRodEntity_1.WuWaGoPullRodEntity ? t : void 0
    }
    R00(t)
    {
        return ModelManager_1.ModelManager.WuWaGoModel.GameData.GetGameplayEntityByGrid(t, IComponent_1.EWuWaGoEntityType.PullRod) instanceof WuWaGoPullRodEntity_1.WuWaGoPullRodEntity
    }
}(exports.MainControlRoleController = MainControlRoleController).ZZ0 = Rotator_1.Rotator.Create();
MainControlRoleController.eev = Rotator_1.Rotator.Create();
MainControlRoleController.kH0 = .1;
//# sourceMappingURL=MainControlRoleController.js.map
