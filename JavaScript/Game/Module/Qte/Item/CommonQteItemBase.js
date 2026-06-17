"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteItemBase = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiLayerType_1 = require("../../../Ui/Define/UiLayerType"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    SCALE_TOLERATION = .01;
class CommonQteItemBase extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.IsMobile = !1, this.IsQteActive = !1, this.IsQtePlayStart = !1, this
            .IsQteStart = !1, this.IsQteEnd = !1, this.IsQteInteractive = !1, this.IsQtePause = !1, this
            .HasBindAction = !1, this.QteAction = "", this.QteHandle = -1, this.CommonQteContext = void 0, this
            .IsBindEvents = !1, this.TickTimer = void 0, this.TickInterval = TimerSystem_1.MIN_TIME, this
            .IsAttaching = !1, this.IsKeepRelativeToCamera = !1, this.IsUseTargetScreenPos = !1, this
            .OffsetRotator = void 0, this.TempRotator = void 0, this.IsInitPositionRef = !1, this
            .ScreenPositionRef = void 0, this.ViewportSizeX = void 0, this.ViewportSizeY = void 0, this
            .UiRootSize = void 0, this.PointTransform = void 0, this.UiPositionOffset = void 0, this
            .AttachTarget = void 0, this.AttachRootItem = void 0, this.ScaleCurve = void 0, this.ScaleVector =
            void 0, this.TargetLocation = void 0, this.iXd = void 0, this.OnInputCallback = (t, i) => {
                this.IsValidInput() ? 0 === i ? this.OnInputPress() : 1 === i && this.OnInputRelease() : Log_1
                    .Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "通用Qte输入无效")
            }, this.jj_ = (t, i) => {
                Info_1.Info.IsInGamepad() && ModelManager_1.ModelManager.SkillButtonUiModel?.GamepadData
                    ?.SwitchInteractData.IsSwitchInteractOpen && 2 === ModelManager_1.ModelManager
                    .SkillButtonUiModel?.GamepadData?.SwitchInteractData.State && this.QteAction ===
                    InputMappingsDefine_1.actionMappings.幻象1 && this.OnInputCallback(this.QteAction, i)
            }, this.oIl = t => {
                this.QteHandle === t && this.HandleQteEnd()
            }, this.mFl = () => {
                var t;
                this.CommonQteContext && !this.IsAttaching && 0 === this.CommonQteContext.Source && (t =
                    ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(20), this
                    .GetActive() !== t) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
                    "Qte界面跟随战斗界面显隐变化", ["visible", t]), this.SetActive(t))
            }, this.esh = () => {
                this.IsQteEnd || (0 === Time_1.Time.TimeDilation ? this.PauseQte() : this.ResumeQte(!0))
            }
    }
    OnRegisterComponent() {
        this.IsMobile = Info_1.Info.IsInTouch()
    }
    OnStart() {
        var t = UiLayer_1.UiLayer.GetFloatUnit(UiLayerType_1.ELayerType.BattleFloat, 2);
        t && this.GetOriginalItem()
            .SetUIParent(t)
    }
    OnBeforeDestroy() {
        var t;
        this.Nmt(), this.UnbindAction(), !this.IsQteEnd && this.CommonQteContext?.IsActive() &&
            ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.CommonQteContext.HandleId),
            this.CommonQteContext = void 0, this.QteHandle = -1, this.QteAction = "", this.ClearTickTimer(),
            void 0 !== this.iXd && ((t = UiLayer_1.UiLayer.WorldSpaceUiRoot?.GetComponentByClass(UE
                .LGUIWorldSpaceInteraction.StaticClass())) && (t.depth = this.iXd), this.iXd = void 0)
    }
    BindAction() {
        this.HasBindAction || (this.HasBindAction = !0, !this.IsMobile && this.IsUseBaseAction() && (this
            .QteAction ? (InputDistributeController_1.InputDistributeController.BindActionIgnoreLimit(
                    this.QteAction, this.OnInputCallback), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "CommonQte", 67, "通用QTE绑定Action", ["Action", this.QteAction]), this.QteAction ===
                InputMappingsDefine_1.actionMappings.幻象1 && InputDistributeController_1
                .InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings
                    .通用交互, this.jj_)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
                "BindAction失败, QteAction为空")), this.OnBindAction())
    }
    UnbindAction() {
        this.HasBindAction && (this.HasBindAction = !1, !this.IsMobile && this.IsUseBaseAction() && (this
            .QteAction ? (InputDistributeController_1.InputDistributeController.UnBindActionIgnoreLimit(
                    this.QteAction, this.OnInputCallback), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "CommonQte", 67, "通用QTE解绑Action", ["Action", this.QteAction]), this.QteAction ===
                InputMappingsDefine_1.actionMappings.幻象1 && InputDistributeController_1
                .InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings
                    .通用交互, this.jj_)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
                "UnbindAction失败, QteAction为空")), this.OnUnbindAction())
    }
    OnBindAction() {}
    OnUnbindAction() {}
    IsUseBaseAction() {
        return !0
    }
    OnInputPress() {}
    OnInputRelease() {}
    OnInputTest() {
        this.OnInputPress()
    }
    OnAfterShow() {
        super.OnAfterShow(), this.ResumeQte()
    }
    OnBeforeHide() {
        super.OnBeforeHide(), this.PauseQte()
    }
    yWe() {
        this.IsBindEvents || (this.IsBindEvents = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .DisableCustomInputData, this.RootActor.GetName()), ModelManager_1.ModelManager
            .BattleUiModel.ChildViewData.AddCallback(20, this.mFl), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.TriggerUiTimeDilation, this.esh), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CommonQteEnd, this.oIl))
    }
    Nmt() {
        this.IsBindEvents && (this.IsBindEvents = !1, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .EnableCacheCustomInputData, this.RootActor.GetName()), ModelManager_1.ModelManager
            .BattleUiModel.ChildViewData.RemoveCallback(20, this.mFl), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.TriggerUiTimeDilation, this.esh), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.CommonQteEnd, this.oIl))
    }
    Tick(t) {
        this.IsKeepRelativeToCamera ? this.HXu() : this.IsUseTargetScreenPos && this.UpdateScreenPosition(),
            this.ScaleCurve && this.UpdateScale(), this.OnTick(t)
    }
    OnTick(t) {
        this.GetOriginalItem()
            ?.IsValid() ? !this.IsQteStart || this.IsQteEnd || this.IsQtePause || (!this.CommonQteContext ||
                this.CommonQteContext.IsInvalid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
                        "Qte界面Context已无效, 强制关闭界面", ["State", this.CommonQteContext?.State]), this
                .HandleQteEnd()) : (this.CommonQteContext.UpdateTime(t), this.CommonQteContext && this
                    .OnTickQteItem(t), ModelManager_1.ModelManager.CommonQteModel?.IsRefreshMode && this
                    .RefreshUiOffset())) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
                    "Item已销毁, 强制停止Qte"), !this.CommonQteContext || this.CommonQteContext.IsInvalid() ? this
                .HandleQteEnd() : ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this
                    .CommonQteContext.HandleId))
    }
    OnTickQteItem(t) {}
    PauseQte() {
        this.IsQtePause || this.IsQteEnd || (this.TickTimer?.Pause(), this.IsQtePause = !0, this.IsQteActive &&
            this.OnQtePause(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte界面进入暂停", [
                "IsQteActive", this.IsQteActive
            ]))
    }
    ResumeQte(t = !1) {
        this.IsQtePause && !this.IsQteEnd && (this.TickTimer?.Resume(), this.IsQtePause = !1, this
            .IsQteActive && (t ? TimerSystem_1.TimerSystem.Next(() => {
                this.GetOriginalItem()
                    ?.IsValid() ? this.OnQteResume() : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "CommonQte", 67, "Qte界面暂停恢复失败, 界面已销毁")
            }) : this.OnQteResume()), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("CommonQte", 67,
            "Qte界面暂停恢复", ["IsQteActive", this.IsQteActive])
    }
    OnQtePause() {
        this.CommonQteContext && ControllerHolder_1.ControllerHolder.CommonQteController.PauseQte(this
            .CommonQteContext.HandleId), this.UnbindAction()
    }
    OnQteResume() {
        this.CommonQteContext && ControllerHolder_1.ControllerHolder.CommonQteController.ResumeQte(this
                .CommonQteContext.HandleId), this.IsQteActive && this.BindAction(), this.IsQtePlayStart || this
            .PlayQteStart()
    }
    HandleQteEnd() {
        this.IsQteEnd || (this.IsQteEnd = !0, this.OnHandleQteEnd(), this.UnbindAction(), this.ClearTickTimer())
    }
    OnHandleQteEnd() {}
    IsValidInput() {
        return !(!this.IsQteInteractive || this.IsQteEnd || this.IsQtePause)
    }
    PlayQteStart() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonQte", 67, "[CommonQteItemBase] PlayQteStart"), this
            .IsQtePlayStart || !this.IsQteActive || this.IsQteEnd || this.IsQtePause || !this.CommonQteContext ?
            Log_1.Log.CheckInfo() && Log_1.Log.Info("CommonQte", 67, "[CommonQteItemBase] PlayQteStart Failed",
                ["IsQtePlayStart", this.IsQtePlayStart], ["IsQteActive", this.IsQteActive], ["IsQteEnd", this
                    .IsQteEnd
                ], ["IsQtePause", this.IsQtePause], ["CommonQteContext", !!this.CommonQteContext]) : (this
                .IsQtePlayStart = !0, this.OnPlayQteStart(), ControllerHolder_1.ControllerHolder
                .CommonQteController.SetExpiredTimer(this.CommonQteContext))
    }
    OnPlayQteStart() {}
    SetQteContext(t) {
        var i;
        this.IsContextMatched(t) && (this.QteHandle = t.HandleId, (i = (this.CommonQteContext = t)
                .GetAction()) && (this.QteAction = i, this.OnRefreshActionUi(i)), this.IsQteInteractive = !
            1, (i = t.GetUiConfig()) ? this.IsQteInteractive = 0 === i.InteractiveTiming : Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "获取Qte UI配置失败", ["QteId", t.QteId]), this
            .TryApplyQteUiConfig(i), this.TryApplyQteIcon(t), this.RefreshUiOffset(), this.SetQteActive(t),
            this.PlayQteStart())
    }
    IsContextMatched(t) {
        return !0
    }
    OnRefreshActionUi(t) {}
    TryApplyQteUiConfig(t) {}
    TryApplyQteIcon(t) {
        var i = t.Resource?.Icon;
        i ? this.OnRefreshIcon(i) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "获取Qte图标失败", [
            "QteId", t.QteId
        ])
    }
    OnRefreshIcon(t) {}
    SetQteActive(t) {
        var i;
        this.IsQteActive = !0, this.ClearTickTimer(), this.TickTimer = TimerSystem_1.TimerSystem.Forever(t => {
                this.Tick(t)
            }, this.TickInterval), t.IsAttachToActor() ? (t.GetAttachConfig()
                ?.UseTargetScreenPos ? this.AttachToTargetScreenPos(t) : this.AttachToTarget(t), 0 === Time_1
                .Time.TimeDilation && this.PauseQte()) : 3 === t.Source ? (i = UiManager_1.UiManager
                .GetViewByName("VideoView")) && (i = i.GetRootItem()) && this.GetOriginalItem()
            .SetUIParent(i) : 0 === t.Source ? (i = ModelManager_1.ModelManager.BattleUiModel.ChildViewData
                .GetChildVisible(20), this.GetActive() !== i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "CommonQte", 67, "Qte界面跟随战斗界面显隐变化", ["visible", i]), this.SetActive(i)), i && 0 !== Time_1
                .Time.TimeDilation || this.PauseQte()) : 1 === t.Source && 0 === Time_1.Time.TimeDilation &&
            this.PauseQte(), this.yWe(), this.IsQtePause || this.BindAction()
    }
    AttachToTarget(t) {
        var i, e = t.GetAttachConfig(),
            s = t.GetAttachTarget();
        e && s ? (this.OffsetRotator = Rotator_1.Rotator.Create(e.Rotation.X, e.Rotation.Y, e.Rotation.Z), this
            .TempRotator = Rotator_1.Rotator.Create(), this.IsKeepRelativeToCamera = e.KeepRelativeToCamera,
            i = (this.AttachTarget = s)
            .GetComponentByClass(UE.SceneComponent.StaticClass()), this.RootActor?.K2_AttachToComponent(i,
                void 0, 0, this.IsKeepRelativeToCamera ? 1 : 0, 0, !1), this.HXu(), i = Vector_1.Vector
            .Create(e.Location.X, e.Location.Y, e.Location.Z), this.RootActor
            ?.D_K2_SetActorRelativeLocation(i.ToUeVector(), !1, void 0, !0), this.ScaleCurve = t.Resource
            ?.ScaleCurve, this.ScaleCurve && (this.TargetLocation = Vector_1.Vector.Create(), this
                .ScaleVector = Vector_1.Vector.Create(1, 1, 1), this.UpdateScale()), this.IsAttaching = !0,
            this.SetUiActive(!0), 2 === t.Source && (i = UiLayer_1.UiLayer.UiRoot?.GetComponentByClass(UE
                    .LGUIScreenSpaceInteraction.StaticClass()), t = UiLayer_1.UiLayer.WorldSpaceUiRoot
                ?.GetComponentByClass(UE.LGUIWorldSpaceInteraction.StaticClass()), i) && t && (this.iXd = t
                .depth, t.depth = i.depth + 1)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
            "QteItem挂接失败", ["AttachConfig", e], ["AttachTarget", s])
    }
    HXu() {
        var t, i, e = this.GetAttachRootItem();
        e && (this.IsKeepRelativeToCamera ? (t = (i = ControllerHolder_1.ControllerHolder.CameraController
                .MainModel.CameraRotator)
            .Pitch - 90, i = i.Yaw + 90, this.TempRotator.Roll = this.OffsetRotator.Roll + t, this
            .TempRotator.Pitch = this.OffsetRotator.Pitch, this.TempRotator.Yaw = this.OffsetRotator
            .Yaw + i, e.SetUIWorldRotation(this.TempRotator.ToUeRotator())) : (this.TempRotator.Roll =
            this.OffsetRotator.Roll - 90, this.TempRotator.Pitch = this.OffsetRotator.Pitch, this
            .TempRotator.Yaw = this.OffsetRotator.Yaw, e.SetUIRelativeRotation(this.TempRotator
                .ToUeRotator())))
    }
    AttachToTargetScreenPos(t) {
        var i, e = t.GetAttachConfig(),
            t = t.GetAttachTarget();
        e && t ? (this.IsUseTargetScreenPos = e.UseTargetScreenPos, this.AttachTarget = t, this
            .IsInitPositionRef || (this.IsInitPositionRef = !0, this.ScreenPositionRef = (0, puerts_1.$ref)(
                    void 0), this.ViewportSizeX = (0, puerts_1.$ref)(void 0), this.ViewportSizeY = (0,
                    puerts_1.$ref)(void 0), i = UiLayer_1.UiLayer.UiRootItem, this.UiRootSize = Vector2D_1
                .Vector2D.Create(i?.GetWidth() ?? 0, i?.GetHeight() ?? 0), this.PointTransform = Vector2D_1
                .Vector2D.Create(1, -1), this.UiPositionOffset = Vector2D_1.Vector2D.Create(e.Location.X, e
                    .Location.Y), this.OffsetRotator = Rotator_1.Rotator.Create(e.Rotation.X, e.Rotation.Y,
                    e.Rotation.Z)), this.UpdateScreenPosition(), this.IsAttaching = !0, this.SetUiActive(!0)
            ) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "QteItem挂接失败", ["AttachConfig",
            e], ["AttachTarget", t])
    }
    UpdateScreenPosition() {
        if (this.AttachTarget && this.AttachTarget.IsValid() && UE.GameplayStatics.D_ProjectWorldToScreen(
                Global_1.Global.CharacterController, this.AttachTarget.D_K2_GetActorLocation(), this
                .ScreenPositionRef)) {
            let t = (0, puerts_1.$unref)(this.ScreenPositionRef);
            Global_1.Global.CharacterController.GetViewportSize(this.ViewportSizeX, this.ViewportSizeY);
            var i = (0, puerts_1.$unref)(this.ViewportSizeX),
                i = (t = t.op_Multiply(this.UiRootSize.X / i)
                    .op_Subtraction(this.UiRootSize.ToUeVector2D()
                        .op_Multiply(.5))
                    .op_Multiply(this.PointTransform.ToUeVector2D())
                    .op_Addition(this.UiPositionOffset.ToUeVector2D()), this.GetAttachRootItem());
            i?.SetAnchorOffset(t), i?.SetUIRelativeRotation(this.OffsetRotator.ToUeRotator())
        }
    }
    UpdateScale() {
        var t, i;
        this.AttachTarget && this.ScaleCurve && (i = ControllerHolder_1.ControllerHolder.CameraController
            .MainModel.CameraLocation, t = this.AttachTarget.D_K2_GetActorLocation(), this.TargetLocation
            .FromUeVector(t), t = Vector_1.Vector.DistSquared(i, this.TargetLocation), ModelManager_1
            .ModelManager.CommonQteModel?.IsRefreshMode && Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "CommonQte", 67, "Qte挂接调试", ["相机与挂接目标的距离平方值", t]), (i = this.ScaleCurve.GetFloatValue(t)) <=
            0 || Math.abs(this.ScaleVector.Z - i) > SCALE_TOLERATION && (this.ScaleVector.X = i, this
                .ScaleVector.Y = i, this.ScaleVector.Z = i, this.GetAttachRootItem()
                ?.SetUIRelativeScale3D(this.ScaleVector.ToUeVectorOld(!0))))
    }
    ClearTickTimer() {
        this.TickTimer && (TimerSystem_1.TimerSystem.Remove(this.TickTimer), this.TickTimer = void 0)
    }
    SetPreloadQte(t) {}
    GetAttachRootItem() {
        return this.AttachRootItem ?? this.GetOriginalItem()
    }
    SetAttachRootItem(t) {
        this.AttachRootItem = t
    }
    Reattach(t) {
        this.IsInitPositionRef = !1, this.IsUseTargetScreenPos ? this.AttachToTargetScreenPos(t) : this
            .AttachToTarget(t)
    }
    RefreshUiOffset() {}
}
exports.CommonQteItemBase = CommonQteItemBase;
//# sourceMappingURL=CommonQteItemBase.js.map
