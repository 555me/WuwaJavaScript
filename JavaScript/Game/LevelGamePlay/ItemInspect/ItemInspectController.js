"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemInspectController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
MathCommon_1 = require("../../../Core/Utils/Math/MathCommon");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Transform_1 = require("../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
SceneInteractionManager_1 = require("../../Render/Scene/Interaction/SceneInteractionManager");
UiManager_1 = require("../../Ui/UiManager");
ItemInspectRangeChecker_1 = require("./ItemInspectRangeChecker");
ItemInspectPointManagerCreator_1 = require("./Point/ItemInspectPointManagerCreator");
PROFILE_KEY = "ItemInspectCheckVisible";
DRAG_HIT_PROFILE_KEY = "ItemInspectDragHitTest";
ITEM_ROTATION_TOLERANCE = .1;
FOCUS_ROTATION_TOLERANCE = .1;
DEFAULT_DRAG_CHECK_DISTANCE = 50;
DRAG_GAMEPAD_SCREEN_SPEED_RATIO = .8;
DRAG_POINTER_FOLLOW_SPEED = 30;
DRAG_PLANE_DEPTH_MIN = 1;
DRAG_POINTER_TRACE_DISTANCE = 5e4;
DRAG_SNAP_DURATION_SECOND = .5;
class ItemInspectController extends ControllerBase_1.ControllerBase
{
    static Vsy(e)
    {
        var a, t, r;
        o = ModelManager_1.ModelManager.ItemInspectModel;
        n = o.DragItemActor;
        _ = o.DragTargetActor;
        n?.IsValid() && _?.IsValid() && (a = n.D_K2_GetActorLocation(); _ = _.D_K2_GetActorLocation(); this.Hsy.FromUeVector(_); this.jsy.FromUeVector(a); this.Hsy.SubtractionEqual(this.jsy); r = Global_1.Global.CharacterCameraManager; this.$sy.FromUeVector(r.D_GetActorForwardVector()); t = this.Hsy.DotProduct(this.$sy); t = this.Hsy.SizeSquared() - t * t; t = Math.sqrt(Math.max(t, 0)); r = r.D_GetCameraLocation(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("LevelPlay", 27, `物品检视，拖拽调试[${e}]`, ["拖拽物", UE.KismetSystemLibrary.GetPathName(n)], ["拖拽物位置", `${a.X.toFixed(1)},${a.Y.toFixed(1)},` + a.Z.toFixed(1)], ["目标点位置", `${_.X.toFixed(1)},${_.Y.toFixed(1)},` + _.Z.toFixed(1)], ["平面距离", t.toFixed(2)], ["判定距离", o.DragCheckDistance], ["平面深度", o.DragPlaneDepth.toFixed(1)], ["相机位置", `${r.X.toFixed(1)},${r.Y.toFixed(1)},` + r.Z.toFixed(1)], ["相机朝向", `${this.$sy.X.toFixed(2)},${this.$sy.Y.toFixed(2)},` + this.$sy.Z.toFixed(2)], ["拖拽物近期被渲染", n.WasRecentlyRendered(.2)])
    }
    static BindItemInspectActor(e)
    {
        e.IsValid() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "绑定物品检视Actor", ["Actor";
e.GetName()]); ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor = e)
    }
    static TriggerRangeDebug()
    {
        ModelManager_1.ModelManager.ItemInspectModel.OpenRangeDebug = !ModelManager_1.ModelManager.ItemInspectModel.OpenRangeDebug
    }
    static OpenItemInspect(r, e, a)
    {
        this.Wsy = !1;
        var t = r.RangeCheckConfig;
        o = t.CenterOffset;
        n = Global_1.Global.CharacterCameraManager;
        _ = Vector_1.Vector.Create(n.D_GetCameraLocation());
        o = (_.X += o.X ?? 0, _.Y += o.Y ?? 0, _.Z += o.Z ?? 0, ItemInspectRangeChecker_1.ItemInspectRangeChecker.Create(t.Type,
        {
            Height: t.Height,
            Radius: t.Radius
        }, _; n.GetCameraRotation()));
        t = (0, ItemInspectPointManagerCreator_1.createPointManager)(r.InteractPointsConfig);
        o && t ? ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor?.IsValid() ? ((_ = UE.NewObject(UE.TraceLineElement.StaticClass())).WorldContextObject = GlobalData_1.GlobalData.World; _.bIsSingle = !0, _.AddObjectTypeQuery(QueryTypeDefine_1.KuroObjectTypeQuery.WorldDynamic); n = r.TextUiConfig, ModelManager_1.ModelManager.ItemInspectModel.InitData(n.Type, r.RotateSpeed, o, t, r.ItemInteractFinishEffect, _, a), (o = ModelManager_1.ModelManager.ItemInspectModel.GetViewName()) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "物品检视玩法开始"), ControllerHolder_1.ControllerHolder.SequenceController.PauseSequence("ItemInspect"), e?.(o), UiManager_1.UiManager.OpenViewByPlot(o, n, () =>
        {
            ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor && (ModelManager_1.ModelManager.ItemInspectModel.OpenViewReady(); this.cCy())
        }); this.u0d(() =>
        {
            var e, a;
            t = ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor;
            t?.IsValid() && (e = t.D_K2_GetActorLocation(); a = 0; a = SceneInteractionManager_1.SceneInteractionManager.Get().CreateSceneInteractionLevel(r.PrefabPath, 0, e, t.K2_GetActorRotation(), () =>
            {
                this.EId(!0), ModelManager_1.ModelManager.ItemInspectModel.LoadPrefabReady(), TimerSystem_1.TimerSystem.Next(() =>
                {
                    var e = ModelManager_1.ModelManager.ItemInspectModel.CurItemId;
                    e = (this.sQu(e), SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionMainActor(e));
                    e?.IsValid() && ModelManager_1.ModelManager.ItemInspectModel.TargetQuat.FromUeQuat(e.K2_GetActorQuaternion());
                    this.cCy()
                })
            }, !0, !1); ModelManager_1.ModelManager.ItemInspectModel.CurItemId = a ?? 0, (t = Transform_1.Transform.Create()).SetLocation(e), (a = ActorSystem_1.ActorSystem.Get(UE.StaticMeshActor.StaticClass(), t.ToUeTransform())).SetActorHiddenInGame(!0); ModelManager_1.ModelManager.ItemInspectModel.DarkStageActor = a, GlobalData_1.GlobalData.IsPlayInEditor && a.SetActorLabel("ItemInspectDarkStage"); this.i0d().finally(() =>
            {
                var e = ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageAlpha();
                a = ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageBlendTime();
                this.r0d(0, e, a)
            }))
        })) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "物品检视界面类型未实现，开启失败"), a?.(!1), ModelManager_1.ModelManager.ItemInspectModel.ClearData())) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "物品检视未绑定原物品，开启失败"), a?.(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 49, "物品检视配置不合法，开启失败"), a?.(!1))
    }
    static FinishItemInspect(a)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "物品检视玩法结束");
        var e = ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageAlpha();
        t = ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageBlendTime();
        this.r0d(e, 0, t, () =>
        {
            var e = ModelManager_1.ModelManager.ItemInspectModel.CurItemId;
            SceneInteractionManager_1.SceneInteractionManager.Get().ToggleSceneInteractionVisible(e, !1, !0, void 0, "FinishItemInspect"), SceneInteractionManager_1.SceneInteractionManager.Get().DestroySceneInteraction(e);
            this.EId(!1), ModelManager_1.ModelManager.ItemInspectModel.GetFinishCallback()?.(a), ModelManager_1.ModelManager.ItemInspectModel.ClearData(), ControllerHolder_1.ControllerHolder.SequenceController.ResumeSequence("ItemInspect", !0)
        })
    }
    static InterruptItemInspect()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "物品检视玩法中断");
        var e = ModelManager_1.ModelManager.ItemInspectModel.GetViewName();
        e = (e && UiManager_1.UiManager.IsViewOpen(e) && UiManager_1.UiManager.CloseView(e), ModelManager_1.ModelManager.ItemInspectModel.CurItemId);
        0 < e && (SceneInteractionManager_1.SceneInteractionManager.Get().ToggleSceneInteractionVisible(e, !1, !0, void 0, "FinishItemInspect"), SceneInteractionManager_1.SceneInteractionManager.Get().DestroySceneInteraction(e));
        this.EId(!1), ModelManager_1.ModelManager.ItemInspectModel.GetFinishCallback()?.(!0), ModelManager_1.ModelManager.ItemInspectModel.ClearData(), ControllerHolder_1.ControllerHolder.SequenceController.ResumeSequence("ItemInspect", !0)
    }
    static EId(a)
    {
        var e = ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor;
        if (e?.IsValid())
        {
            e.SetActorHiddenInGame(a);
            var t = (0, puerts_1.$ref)(void 0);
            r = (e.GetAttachedActorDescendants(t, !0), (0, puerts_1.$unref)(t));
            o = r.Num();
            for (let e = 0; e < o; e++)
            {
                var n = r.Get(e);
                n.IsValid() && n.SetActorHiddenInGame(a)
            }
        }
    }
    static u0d(a)
    {
        ModelManager_1.ModelManager.ItemInspectModel.IsInitGlobalConfig() ? a() : ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_ItemInspectGlobalConfig_C", () =>
        {
            ResourceSystem_1.ResourceSystem.LoadAsync("/Game/Aki/Data/Level/ItemInspect/DA_ItemInspectGlobalConfig.DA_ItemInspectGlobalConfig", UE.BP_ItemInspectGlobalConfig_C; e =>
            {
                e?.IsValid() && (ModelManager_1.ModelManager.ItemInspectModel.InitGlobalConfig(e), a())
            })
        })
    }
    static async i0d()
    {
        var e = ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageMeshPath();
        if ("" !== e)
        {
            const t = new CustomPromise_1.CustomPromise;
            if (ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.StaticMesh; e =>
                {
                    var a;
                    e?.IsValid() && (a = ModelManager_1.ModelManager.ItemInspectModel.DarkStageActor)?.IsValid() ? (a.StaticMeshComponent.SetMobility(2), a.StaticMeshComponent.SetStaticMesh(e), a.StaticMeshComponent.SetEnableGravity(!1); t.SetResult(!0)) : t.SetResult(!1)
                }), await t.Promise)
            {
                e = ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageMaterialPath();
                if ("" !== e)
                {
                    const r = new CustomPromise_1.CustomPromise;
                    ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.MaterialInstance; e =>
                    {
                        var a, t;
                        e?.IsValid() && (a = ModelManager_1.ModelManager.ItemInspectModel.DarkStageActor)?.IsValid() && (e = a.StaticMeshComponent.CreateDynamicMaterialInstance(0, e))?.IsValid() && (ModelManager_1.ModelManager.ItemInspectModel.DarkStageMaterial = e; t = ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageScreenDepth(); e.SetScalarParameterValue(new UE.FName("ScreenDepth"), t); e.SetScalarParameterValue(new UE.FName("Base_Alpha_Multiply"), 0); a.SetActorHiddenInGame(!1));
                        r.SetResult()
                    }), await r.Promise
                }
            }
        }
    }
    static r0d(o, n, _, i)
    {
        ModelManager_1.ModelManager.ItemInspectModel.DarkStageBlendTimer && (ModelManager_1.ModelManager.ItemInspectModel.DarkStageBlendTimer.Remove(); ModelManager_1.ModelManager.ItemInspectModel.DarkStageBlendTimer = void 0);
        const l = new UE.FName("Base_Alpha_Multiply");
        var e;
        if (_ <= 0)(e = ModelManager_1.ModelManager.ItemInspectModel.DarkStageMaterial)?.IsValid() && e.SetScalarParameterValue(l, n), i?.();
        else
        {
            let r = 0;
            ModelManager_1.ModelManager.ItemInspectModel.DarkStageBlendTimer = TimerSystem_1.TimerSystem.Forever(e =>
            {
                var a;
                t = ModelManager_1.ModelManager.ItemInspectModel.DarkStageMaterial;
                (!t?.IsValid() || (e = (r += e) / _; a = MathUtils_1.MathUtils.Lerp(o, n, MathUtils_1.MathUtils.Clamp(e, 0, 1)); t.SetScalarParameterValue(l, a), 1 <= e)) && (ModelManager_1.ModelManager.ItemInspectModel.DarkStageBlendTimer?.Remove(); ModelManager_1.ModelManager.ItemInspectModel.DarkStageBlendTimer = void 0, i?.())
            }, ModelManager_1.ModelManager.ItemInspectModel.GetDarkStageBlendInterval())
        }
    }
    static InteractPoint(a, t)
    {
        if (this.IsStageInteractionEnabled())
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "物品检视，执行交互效果开始");
            this.hzu();
            this.ResetRotateInput();
            const n = ModelManager_1.ModelManager.ItemInspectModel.GetPointManager();
            var e = () =>
            {
                if (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 49, "物品检视，执行交互效果结束"), n.CheckPoint(a))
                {
                    const e = ModelManager_1.ModelManager.ItemInspectModel;
                    e.SetStageLifecycleLocked(!0);
                    this.hzu();
                    this.ResetRotateInput(), e.ResetDragRuntime(), TimerSystem_1.TimerSystem.Next(() =>
                    {
                        e.GetPointManager() === n && this.dCy(t)
                    })
                }
                else t()
            };
            r = n.GetPoint(a);
            o = r?.EffectConfigs;
            !o || o.length <= 0 ? e() : ModelManager_1.ModelManager.ItemInspectModel.GetEffectCenter().ExecuteEffects(o, r.IsChecked, r.ProtectTime, e)
        }
        else Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "物品检视，阶段生命周期中忽略交互点请求", ["TagId", a]), t()
    }
    static EnterInitialStage(e)
    {
        ModelManager_1.ModelManager.ItemInspectModel.RequestEnterInitialStage(e);
        this.cCy()
    }
    static IsStageInteractionEnabled()
    {
        var e = ModelManager_1.ModelManager.ItemInspectModel;
        return e.IsInspectReady() && !e.IsStageLifecycleLocked()
    }
    static cCy()
    {
        var e = ModelManager_1.ModelManager.ItemInspectModel;
        e.IsInspectReady() && e.IsPendingEnterInitialStage() && (e = e.ConsumeEnterInitialStageRequest()) && this.mCy(e)
    }
    static mCy(e)
    {
        const a = ModelManager_1.ModelManager.ItemInspectModel;
        t = a.GetPointManager();
        var r, o;
        t ? (a.SetStageLifecycleLocked(!0); this.hzu(); this.ResetRotateInput(), a.ResetDragRuntime(); r = () =>
        {
            a.GetPointManager() === t && (t.ActivateCurrentStage(); a.SetStageLifecycleLocked(!1); this.sQu(a.CurItemId), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "物品检视，阶段开始生命周期结束", ["是否拖拽阶段";
this.IsCurrentStageDragInteraction()]), e())
        }, !(o = t.GetCurrentStageEnterEffects()) || o.length <= 0 ? r() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "物品检视，执行阶段开始效果", ["效果数量", o.length]); a.GetEffectCenter().ExecuteEffects(o, !1, 0, r))) : e()
    }
    static dCy(e)
    {
        const a = ModelManager_1.ModelManager.ItemInspectModel.GetPointManager();
        if (a)
        {
            const r = a.HasNextStage();
            var t = () =>
            {
                r ? a.AdvanceToNextStage() ? (this.Ksy(); this.mCy(e)) : e() : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "物品检视，最终阶段结束并完成回正"), e())
            };
            !r || a.ShouldResetAfterCurrentStageEnd() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "物品检视，阶段结束开始回正", ["是否最终阶段", !r]); this.ResetItemRotation(t)) : t()
        }
    }
    static ReceiveRotateInput(e; a = !1)
    {
        this.IsStageInteractionEnabled() && (ModelManager_1.ModelManager.ItemInspectModel.InputDirect.DeepCopy(e), ModelManager_1.ModelManager.ItemInspectModel.InputDirect.MultiplyEqual(a ? ModelManager_1.ModelManager.ItemInspectModel.GetGamePadSensitivity() : ModelManager_1.ModelManager.ItemInspectModel.GetDragSensitivity()))
    }
    static ResetRotateInput()
    {
        ModelManager_1.ModelManager.ItemInspectModel.InputDirect.Reset()
    }
    static IsCurrentStageDragInteraction()
    {
        return !!this.IsStageInteractionEnabled() && "Drag" === ModelManager_1.ModelManager.ItemInspectModel.GetPointManager()?.GetCurrentStageInteractionType()
    }
    static IsDragInteractionActive()
    {
        var e = ModelManager_1.ModelManager.ItemInspectModel;
        return e.IsDragging || e.IsDragSnapping || e.IsDragSucceed
    }
    static GetCurrentDragTargetLocation()
    {
        var e = ModelManager_1.ModelManager.ItemInspectModel;
        if (e.IsInspectReady() && this.IsCurrentStageDragInteraction())
        {
            if (e.DragTargetActor?.IsValid() || !this.Wsy && this.Qsy()) return e.DragTargetActor.D_K2_GetActorLocation();
            this.Wsy = !e.DragTargetActor?.IsValid()
        }
    }
    static ReceiveDragGamepadInput(e, a)
    {
        ModelManager_1.ModelManager.ItemInspectModel.DragGamepadInput.Set(e, a)
    }
    static BeginDragInteraction(e, a)
    {
        var t = ModelManager_1.ModelManager.ItemInspectModel;
        return !(!this.IsCurrentStageDragInteraction() || t.IsDragging || t.IsDragSnapping || t.IsDragSucceed || !this.Qsy() || !this.F0y(e, a)) && this.N0y(e, a)
    }
    static N0y(e, a)
    {
        var t = ModelManager_1.ModelManager.ItemInspectModel;
        r = t.DragItemActor;
        if (!this.IsCurrentStageDragInteraction() || t.IsDragging || t.IsDragSnapping || t.IsDragSucceed || !r?.IsValid()) return !1;
        t.DragStartLocation.FromUeVector(r.D_K2_GetActorLocation());
        r = Global_1.Global.CharacterCameraManager;
        return this.$sy.FromUeVector(r.D_GetActorForwardVector());
        this.Hsy.DeepCopy(t.DragStartLocation);
        this.jsy.FromUeVector(r.D_GetCameraLocation());
        this.Hsy.SubtractionEqual(this.jsy);
        t.DragPlaneDepth = Math.max(this.Hsy.DotProduct(this.$sy), DRAG_PLANE_DEPTH_MIN), t.DragScreenPos.Set(e, a), t.DragTargetScreenPos.Set(e, a);
        t.IsDragging = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "物品检视，开始拖拽", ["目标TagId", t.DragTargetTagId]);
        this.Vsy("开始拖拽"), !0
    }
    static F0y(e, a)
    {
        var t = ModelManager_1.ModelManager.ItemInspectModel;
        r = t.DragItemActor;
        t = t.GetLineElement();
        o = Global_1.Global.CharacterController;
        if (!r?.IsValid() || !t || !o) return !1;
        if (!this.ray(o, e, a; this.nay)) return !1;
        this.Hsy.FromUeVector(Global_1.Global.CharacterCameraManager.D_GetCameraLocation());
        this.jsy.DeepCopy(this.nay);
        this.jsy.MultiplyEqual(DRAG_POINTER_TRACE_DISTANCE);
        this.jsy.AdditionEqual(this.Hsy), TraceElementCommon_1.TraceElementCommon.SetStartLocation(t; this.Hsy), TraceElementCommon_1.TraceElementCommon.SetEndLocation(t; this.jsy);
        o = TraceElementCommon_1.TraceElementCommon.LineTrace(t, DRAG_HIT_PROFILE_KEY);
        e = t.HitResult;
        return o && !0 === e?.bBlockingHit && 0 < e.Actors.Num() && e.Actors.Get(0) === r
    }
    static UpdateDragInteractionByPointer(e, a)
    {
        var t = ModelManager_1.ModelManager.ItemInspectModel;
        t.IsDragging && !t.IsDragSucceed && t.DragTargetScreenPos.Set(e, a)
    }
    static EndDragInteraction()
    {
        var e;
        a = ModelManager_1.ModelManager.ItemInspectModel;
        a.IsDragging && (this.Ysy(a.DragTargetScreenPos.X, a.DragTargetScreenPos.Y), a.IsDragging) && (a.IsDragging = !1, a.IsDragSucceed || (e = a.DragItemActor)?.IsValid() && e.D_K2_SetActorLocation(a.DragStartLocation.ToUeVector(), !1, void 0, !1))
    }
    static zsy()
    {
        Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "物品检视，拖拽对象已失效，取消本次拖拽"), ModelManager_1.ModelManager.ItemInspectModel.ResetDragRuntime()
    }
    static Ksy()
    {
        this.ResetRotateInput();
        this.Wsy = !1, ModelManager_1.ModelManager.ItemInspectModel.ResetDragRuntime(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "物品检视，阶段切换", ["新阶段是否拖拽", "Drag" === ModelManager_1.ModelManager.ItemInspectModel.GetPointManager()?.GetCurrentStageInteractionType()])
    }
    static Qsy()
    {
        var e = ModelManager_1.ModelManager.ItemInspectModel;
        if (!e.DragItemActor?.IsValid() || !e.DragTargetActor?.IsValid())
        {
            var t = e.GetPointManager()?.GetCurrentStageDragPoint();
            r = t?.InteractionConfig;
            if (!t || "Drag" !== r?.Type) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "物品检视，当前阶段没有可用的拖拽交互点配置"), !1;
            var o = e.CurItemId;
            n = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(r.DragItemTag);
            if (!n) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "物品检视，拖拽物Tag无效", ["TagId", r.DragItemTag]), !1;
            var n = SceneInteractionManager_1.SceneInteractionManager.Get().GetRefSceneInteractionActorsByTag(o, n);
            _ = n?.Num() ?? 0;
            if (!n || _ <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "物品检视，按Tag找不到拖拽物Actor，请检查关卡配置", ["TagId", r.DragItemTag]), !1;
            1 < _ && Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "物品检视，按Tag找到多个拖拽物Actor，取第一个", ["TagId", r.DragItemTag]);
            _ = n.Get(0);
            if (!_?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "物品检视，拖拽物Actor无效"), !1;
            let a = void 0;
            var i = SceneInteractionManager_1.SceneInteractionManager.Get().GetPartCollisionActorsNum(o) ?? 0;
            for (let e = 0; e < i; e++)
            {
                var l = SceneInteractionManager_1.SceneInteractionManager.Get().GetPartCollisionActor(o, e);
                if (l?.IsValid())
                    if (SceneInteractionManager_1.SceneInteractionManager.Get().GetPartCollisionActorTag(o, l)?.TagId === t.TagId)
                    {
                        a = l;
                        break
                    }
            }
            if (!a) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "物品检视，找不到拖拽目标交互点Actor", ["TagId", t.TagId]), !1;
            e.DragItemActor = _;
            e.DragTargetActor = a;
            e.DragTargetTagId = t.TagId;
            e.DragCheckDistance = r.CheckDistance ?? DEFAULT_DRAG_CHECK_DISTANCE
        }
        return !0
    }
    static Jsy(e)
    {
        var a = ModelManager_1.ModelManager.ItemInspectModel;
        if (!a.IsDragSucceed)
        {
            var t = a.DragGamepadInput;
            if (!t.IsNearlyZero(MathUtils_1.MathUtils.SmallNumber))
            {
                var r = Global_1.Global.CharacterController;
                if (r)
                {
                    if (!a.IsDragging)
                    {
                        if (!this.Qsy()) return;
                        if (this.Hsy.FromUeVector(a.DragItemActor.D_K2_GetActorLocation()), !UE.GameplayStatics.D_ProjectWorldToScreen(r; this.Hsy.ToUeVector(); this.Zsy)) return;
                        var o = (0, puerts_1.$unref)(this.Zsy);
                        if (this.N0y(o.X, o.Y), !a.IsDragging) return
                    }
                    r.GetViewportSize(this.eay; this.tay);
                    var o = (0, puerts_1.$unref)(this.eay);
                    r = (0, puerts_1.$unref)(this.tay);
                    n = r * DRAG_GAMEPAD_SCREEN_SPEED_RATIO;
                    e = e * MathUtils_1.MathUtils.MillisecondToSecond;
                    a = a.DragTargetScreenPos;
                    a.X = MathUtils_1.MathUtils.Clamp(a.X + t.X * n * e, 0, o);
                    a.Y = MathUtils_1.MathUtils.Clamp(a.Y - t.Y * n * e, 0, r)
                }
            }
        }
    }
    static gCy(e)
    {
        var a;
        t = ModelManager_1.ModelManager.ItemInspectModel;
        t.IsDragging && (e = MathUtils_1.MathUtils.Clamp(DRAG_POINTER_FOLLOW_SPEED * e * MathUtils_1.MathUtils.MillisecondToSecond, 0, 1); a = t.DragScreenPos; t = t.DragTargetScreenPos; this.Ysy(MathUtils_1.MathUtils.Lerp(a.X, t.X, e), MathUtils_1.MathUtils.Lerp(a.Y, t.Y, e)))
    }
    static Ysy(e, a)
    {
        var t, r;
        o = ModelManager_1.ModelManager.ItemInspectModel;
        n = o.DragItemActor;
        n?.IsValid() ? (t = Global_1.Global.CharacterController) && ((r = o.DragScreenPos).X === e && r.Y === a ? this.iay() : (r = this.ray(t, r.X, r.Y; this.oay); t = this.ray(t, e, a; this.nay), r && t && (r = Global_1.Global.CharacterCameraManager; this.$sy.FromUeVector(r.D_GetActorForwardVector()); t = this.oay.DotProduct(this.$sy); r = this.nay.DotProduct(this.$sy), t <= MathUtils_1.MathUtils.SmallNumber || r <= MathUtils_1.MathUtils.SmallNumber || (o.DragScreenPos.Set(e, a); this.nay.MultiplyEqual(o.DragPlaneDepth / r); this.oay.MultiplyEqual(o.DragPlaneDepth / t); this.nay.SubtractionEqual(this.oay); this.Hsy.FromUeVector(n.D_K2_GetActorLocation()); this.Hsy.AdditionEqual(this.nay), n.D_K2_SetActorLocation(this.Hsy.ToUeVector(), !1, void 0, !1); this.iay())))) : this.zsy()
    }
    static ray(e, a, t, r)
    {
        this.say.Set(a, t);
        a = (0, puerts_1.$ref)(this.aay);
        t = (0, puerts_1.$ref)(this.hay);
        return !!UE.GameplayStatics.DeprojectScreenToWorld(e; this.say, a, t) && (r.FromUeVector((0, puerts_1.$unref)(t)), !0)
    }
    static iay()
    {
        var e = ModelManager_1.ModelManager.ItemInspectModel;
        if (!e.IsDragging || e.IsDragSucceed) return !1;
        var a = e.DragItemActor;
        t = e.DragTargetActor;
        if (!a?.IsValid() || !t?.IsValid()) return this.zsy(), !1;
        this.Hsy.FromUeVector(t.D_K2_GetActorLocation());
        this.jsy.FromUeVector(a.D_K2_GetActorLocation());
        this.Hsy.SubtractionEqual(this.jsy);
        var t = Global_1.Global.CharacterCameraManager;
        t = (this.$sy.FromUeVector(t.D_GetActorForwardVector()); this.Hsy.DotProduct(this.$sy));
        t = this.Hsy.SizeSquared() - t * t;
        r = e.DragCheckDistance;
        return !(r * r < t || (this.Vsy("判定通过"); e.IsDragging = !1; e.IsDragSnapping = !0; e.DragSnapElapsedSecond = 0, e.DragSnapStartLocation.FromUeVector(a.D_K2_GetActorLocation()), e.DragGamepadInput.Reset(), 0))
    }
    static lay(e)
    {
        var a = ModelManager_1.ModelManager.ItemInspectModel;
        t = a.DragItemActor;
        r = a.DragTargetActor;
        t?.IsValid() && r?.IsValid() ? (a.DragSnapElapsedSecond += e * MathUtils_1.MathUtils.MillisecondToSecond; e = MathUtils_1.MathUtils.Clamp(a.DragSnapElapsedSecond / DRAG_SNAP_DURATION_SECOND, 0, 1); this.Hsy.FromUeVector(r.D_K2_GetActorLocation()); this.Hsy.SubtractionEqual(a.DragSnapStartLocation); this.Hsy.MultiplyEqual(e); this.Hsy.AdditionEqual(a.DragSnapStartLocation), t.D_K2_SetActorLocation(this.Hsy.ToUeVector(), !1, void 0, !1), e < 1 || (a.IsDragSnapping = !1; a.IsDragSucceed = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "物品检视，拖拽交互成功", ["TagId", a.DragTargetTagId]), (r = a.OnDragInteractSuccess) ? r(a.DragTargetTagId) : this.InteractPoint(a.DragTargetTagId, () =>
        {}))) : this.zsy()
    }
    static ResetItemRotation(e)
    {
        ModelManager_1.ModelManager.ItemInspectModel.ResettingItem = !0;
        ModelManager_1.ModelManager.ItemInspectModel.OnResetItemRotationFinish = e
    }
    static PlayFinishEffect(e)
    {
        var a = ModelManager_1.ModelManager.ItemInspectModel.GetFinishEffect();
        a ? ModelManager_1.ModelManager.ItemInspectModel.GetEffectCenter().ExecuteEffects(a.EffectList, !1, a.ProtectTime ?? 0, e) : e?.()
    }
    static UpdateItemInspect(e)
    {
        var a;
        !ModelManager_1.ModelManager.ItemInspectModel.IsInspectReady() || (a = ModelManager_1.ModelManager.ItemInspectModel.CurItemId) <= 0 || (GlobalData_1.GlobalData.IsPlayInEditor && ModelManager_1.ModelManager.ItemInspectModel.OpenRangeDebug && this.RSd(), ModelManager_1.ModelManager.ItemInspectModel.FocusRotating ? (this.XEC(a, e); this.sQu(a)) : ModelManager_1.ModelManager.ItemInspectModel.ResettingItem ? (this.JWc(a, e); this.sQu(a)) : ModelManager_1.ModelManager.ItemInspectModel.IsStageLifecycleLocked() ? this.hzu() : this.IsCurrentStageDragInteraction() ? ModelManager_1.ModelManager.ItemInspectModel.IsDragSnapping ? this.lay(e) : (this.Jsy(e); this.gCy(e)) : this.aQu(a, e) && this.sQu(a))
    }
    static RSd()
    {
        ModelManager_1.ModelManager.ItemInspectModel.GetRangeChecker()?.DebugDraw()
    }
    static aQu(e, t)
    {
        e = SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionMainActor(e);
        if (!e?.IsValid()) return !1;
        var t = t * MathUtils_1.MathUtils.MillisecondToSecond;
        r = ModelManager_1.ModelManager.ItemInspectModel.GetInputSeedLimit();
        a = ModelManager_1.ModelManager.ItemInspectModel.GetRotateInterpSpeed();
        o = ModelManager_1.ModelManager.ItemInspectModel.InputDirect;
        n = ModelManager_1.ModelManager.ItemInspectModel.TargetQuat;
        _ = ModelManager_1.ModelManager.ItemInspectModel.TempQuat;
        if (!o.IsNearlyZero())
        {
            var i = ModelManager_1.ModelManager.ItemInspectModel.TempVector;
            l = Global_1.Global.CharacterCameraManager;
            let e = t * o.X;
            a = t * o.Y;
            Math.abs(e) > r && (e = Math.sign(e) * r), Math.abs(a) > r && (a = Math.sign(a) * r), i.FromUeVector(l.D_GetActorUpVector()), Quat_1.Quat.ConstructorByAxisAngle(i, e * MathCommon_1.MathCommon.DegToRad, _), _.Multiply(n, n), i.FromUeVector(l.D_GetActorRightVector()), Quat_1.Quat.ConstructorByAxisAngle(i, a * MathCommon_1.MathCommon.DegToRad, _), _.Multiply(n, n)
        }
        o = ModelManager_1.ModelManager.ItemInspectModel.TempRotator, o.FromUeRotator(e.K2_GetActorRotation());
        r = ModelManager_1.ModelManager.ItemInspectModel.TempRotator2;
        return n.Rotator(r), !o.Equals(r, ITEM_ROTATION_TOLERANCE) && (_.FromUeQuat(e.K2_GetActorQuaternion()), Quat_1.Quat.Slerp(_, n, MathUtils_1.MathUtils.Clamp(a * t, 0, 1), _), _.Rotator(r), e.K2_SetActorRotation(r.ToUeRotator(), !1), !0)
    }
    static JWc(e, a)
    {
        var t, r, o;
        e = SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionMainActor(e);
        n = ModelManager_1.ModelManager.ItemInspectModel.OriginItemActor;
        e?.IsValid() && n?.IsValid() ? ((t = ModelManager_1.ModelManager.ItemInspectModel.TempQuat).FromUeQuat(e.K2_GetActorQuaternion()), (r = ModelManager_1.ModelManager.ItemInspectModel.TargetQuat).FromUeQuat(n.K2_GetActorQuaternion()); n = ModelManager_1.ModelManager.ItemInspectModel.TempRotator2, Quat_1.Quat.AngularDistance(t, r) <= ITEM_ROTATION_TOLERANCE * MathCommon_1.MathCommon.DegToRad ? (r.Rotator(n), e.K2_SetActorRotation(n.ToUeRotator(), !1); ModelManager_1.ModelManager.ItemInspectModel.ResettingItem = !1, ModelManager_1.ModelManager.ItemInspectModel.OnResetItemRotationFinish?.()) : (o = ModelManager_1.ModelManager.ItemInspectModel.GetResetItemRotationSpeed(), Quat_1.Quat.Slerp(t, r, o <= 0 ? 1 : MathUtils_1.MathUtils.Clamp(o * a * MathUtils_1.MathUtils.MillisecondToSecond, 0, 1), t), t.Rotator(n), e.K2_SetActorRotation(n.ToUeRotator(), !1))) : (ModelManager_1.ModelManager.ItemInspectModel.ResettingItem = !1, ModelManager_1.ModelManager.ItemInspectModel.OnResetItemRotationFinish?.())
    }
    static ExecuteFocusRotation(e, a, t)
    {
        if (e)
        {
            const r = ModelManager_1.ModelManager.ItemInspectModel.TempRotator2;
            r.Set(e.Y ?? 0, e.Z ?? 0, e.X ?? 0), r.Quaternion(ModelManager_1.ModelManager.ItemInspectModel.FocusTargetQuat);
            ModelManager_1.ModelManager.ItemInspectModel.FocusRotationElapsedTime = 0;
            ModelManager_1.ModelManager.ItemInspectModel.FocusRotationSpeed = 5;
            ModelManager_1.ModelManager.ItemInspectModel.FocusRotationSpeedCurve = void 0;
            ModelManager_1.ModelManager.ItemInspectModel.OnFocusRotationFinish = t, a ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，加载聚焦旋转速度曲线", ["曲线路径", a]), ResourceSystem_1.ResourceSystem.LoadAsync(a, UE.CurveFloat; e =>
            {
                e?.IsValid() ? (ModelManager_1.ModelManager.ItemInspectModel.FocusRotationSpeedCurve = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，速度曲线加载成功，开始聚焦旋转", ["目标角度", r.ToString()])) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 7, "物品检视，速度曲线加载失败，使用默认速度");
                ModelManager_1.ModelManager.ItemInspectModel.FocusRotating = !0
            })) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，开始聚焦旋转（使用默认速度）", ["目标角度", r.ToString()]); ModelManager_1.ModelManager.ItemInspectModel.FocusRotating = !0)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 7, "物品检视，聚焦旋转配置无效"), t()
    }
    static XEC(a, t)
    {
        a = SceneInteractionManager_1.SceneInteractionManager.Get().GetSceneInteractionMainActor(a);
        if (a?.IsValid())
        {
            var r = ModelManager_1.ModelManager.ItemInspectModel.TempRotator;
            o = (r.FromUeRotator(a.K2_GetActorRotation()), ModelManager_1.ModelManager.ItemInspectModel.TempRotator2);
            if (ModelManager_1.ModelManager.ItemInspectModel.FocusTargetQuat.Rotator(o), r.Equals(o, FOCUS_ROTATION_TOLERANCE)) ModelManager_1.ModelManager.ItemInspectModel.FocusTargetQuat.Rotator(o), a.K2_SetActorRotation(o.ToUeRotator(), !1);
            ModelManager_1.ModelManager.ItemInspectModel.FocusRotating = !1, o.Quaternion(ModelManager_1.ModelManager.ItemInspectModel.TargetQuat), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 7, "物品检视，聚焦旋转完成");
            ModelManager_1.ModelManager.ItemInspectModel.FocusRotationElapsedTime = 0;
            ModelManager_1.ModelManager.ItemInspectModel.FocusRotationSpeedCurve = void 0;
            n = ModelManager_1.ModelManager.ItemInspectModel.OnFocusRotationFinish;
            ModelManager_1.ModelManager.ItemInspectModel.OnFocusRotationFinish = void 0, n?.();
            else
            {
                var n = t * MathUtils_1.MathUtils.MillisecondToSecond;
                ModelManager_1.ModelManager.ItemInspectModel.FocusRotationElapsedTime += n;
                let e = ModelManager_1.ModelManager.ItemInspectModel.FocusRotationSpeed;
                t = ModelManager_1.ModelManager.ItemInspectModel.FocusRotationSpeedCurve;
                t?.IsValid() && (e = t.GetFloatValue(ModelManager_1.ModelManager.ItemInspectModel.FocusRotationElapsedTime)) < .1 && (e = .5), MathUtils_1.MathUtils.RotatorInterpTo(r, o, n, e, o), a.K2_SetActorRotation(o.ToUeRotator(), !1)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 7, "物品检视，聚焦旋转失败：主Actor无效");
        ModelManager_1.ModelManager.ItemInspectModel.FocusRotating = !1, ModelManager_1.ModelManager.ItemInspectModel.OnFocusRotationFinish?.();
        ModelManager_1.ModelManager.ItemInspectModel.OnFocusRotationFinish = void 0
    }
    static sQu(a)
    {
        if (ModelManager_1.ModelManager.ItemInspectModel.IsStageLifecycleLocked()) this.hzu();
        else if (this.IsCurrentStageDragInteraction()) this.hzu();
        else
        {
            var t = SceneInteractionManager_1.SceneInteractionManager.Get().GetPartCollisionActorsNum(a) ?? 0;
            if (!(t <= 0))
            {
                this.hzu();
                var r = ModelManager_1.ModelManager.ItemInspectModel.VisiblePoints;
                o = ModelManager_1.ModelManager.ItemInspectModel.VisiblePointsPool;
                n = ModelManager_1.ModelManager.ItemInspectModel.GetPointManager();
                _ = ModelManager_1.ModelManager.ItemInspectModel.GetRangeChecker();
                i = Global_1.Global.CharacterCameraManager.D_GetCameraLocation();
                l = ModelManager_1.ModelManager.ItemInspectModel.GetLineElement();
                for (let e = 0; e < t; e++)
                {
                    var M = SceneInteractionManager_1.SceneInteractionManager.Get().GetPartCollisionActor(a, e);
                    if (M?.IsValid())
                    {
                        var s = SceneInteractionManager_1.SceneInteractionManager.Get().GetPartCollisionActorTag(a, M);
                        if (s)
                        {
                            var s = s.TagId;
                            g = n.GetPoint(s);
                            if (g?.IsActive)
                            {
                                M = M.D_K2_GetActorLocation();
                                if (_.IsPointInside(M))
                                {
                                    if (!g.CancelTrace && l)
                                        if (TraceElementCommon_1.TraceElementCommon.SetStartLocation(l, M), TraceElementCommon_1.TraceElementCommon.SetEndLocation(l, i), TraceElementCommon_1.TraceElementCommon.LineTrace(l, PROFILE_KEY) && l.HitResult?.bBlockingHit) continue;
                                    let e = o.pop();
                                    e ? (e.TagId = s, e.Location.FromUeVector(M); e.IsChecked = g.IsChecked) : e = {
                                        TagId: s,
                                        Location: Vector_1.Vector.Create(M),
                                        IsChecked: g.IsChecked
                                    }, r.push(e)
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    static hzu()
    {
        var a = ModelManager_1.ModelManager.ItemInspectModel.VisiblePoints;
        t = ModelManager_1.ModelManager.ItemInspectModel.VisiblePointsPool;
        r = a.length;
        for (let e = 0; e < r; e++)
        {
            var o = a.pop();
            o && t.push(o)
        }
    }
}(exports.ItemInspectController = ItemInspectController).say = new UE.Vector2D;
ItemInspectController.aay = new UE.Vector;
ItemInspectController.hay = new UE.Vector;
ItemInspectController.oay = Vector_1.Vector.Create();
ItemInspectController.nay = Vector_1.Vector.Create(), ItemInspectController.$sy = Vector_1.Vector.Create();
ItemInspectController.Hsy = Vector_1.Vector.Create();
ItemInspectController.jsy = Vector_1.Vector.Create();
ItemInspectController.Zsy = (0, puerts_1.$ref)(void 0);
ItemInspectController.eay = (0, puerts_1.$ref)(void 0);
ItemInspectController.tay = (0, puerts_1.$ref)(void 0);
ItemInspectController.Wsy = !1;
//# sourceMappingURL=ItemInspectController.js.map
