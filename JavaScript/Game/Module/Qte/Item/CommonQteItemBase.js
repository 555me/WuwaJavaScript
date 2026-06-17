"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonQteItemBase = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../../../Core/Common/Info");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
Global_1 = require("../../../Global");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiLayerType_1 = require("../../../Ui/Define/UiLayerType");
UiLayer_1 = require("../../../Ui/UiLayer");
UiManager_1 = require("../../../Ui/UiManager");
SCALE_TOLERATION = .01;
class CommonQteItemBase extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.IsMobile = !1;
        this.IsQteActive = !1;
        this.IsQtePlayStart = !1;
        this.IsQteStart = !1;
        this.IsQteEnd = !1;
        this.IsQteInteractive = !1;
        this.IsQtePause = !1;
        this.TickTimer = void 0;
        this.TickInterval = TimerSystem_1.MIN_TIME;
        this.IsAttaching = !1;
        this.IsKeepRelativeToCamera = !1;
        this.IsUseTargetScreenPos = !1;
        this.OffsetRotator = void 0;
        this.TempRotator = void 0;
        this.IsInitPositionRef = !1;
        this.ScreenPositionRef = void 0;
        this.ViewportSizeX = void 0;
        this.ViewportSizeY = void 0;
        this.UiRootSize = void 0;
        this.PointTransform = void 0;
        this.UiPositionOffset = void 0;
        this.AttachTarget = void 0;
        this.AttachRootItem = void 0;
        this.ScaleCurve = void 0;
        this.ScaleVector = void 0;
        this.TargetLocation = void 0;
        this.iXd = void 0;
        this.oIl = t =>
        {

            this.CommonQteEnd(t)
        };
        this.mFl = () =>
        {

            this.RefreshOnBattleUiVisibleChanged()
        };
        this.esh = () =>
        {

            this.IsQteEnd || (0 === Time_1.Time.TimeDilation ? this.PauseQte() : this.ResumeQte(!0))
        }
    }
    OnRegisterComponent()
    {

        this.IsMobile = Info_1.Info.IsInTouch()
    }
    OnStart()
    {

        var t = UiLayer_1.UiLayer.GetFloatUnit(UiLayerType_1.ELayerType.BattleFloat, 2);
        t && this.GetOriginalItem().SetUIParent(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DisableCustomInputData; this.RootActor.GetName()), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.AddCallback(20; this.mFl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TriggerUiTimeDilation; this.esh), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonQteEnd; this.oIl)
    }
    OnBeforeDestroy()
    {

        var t;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.EnableCacheCustomInputData; this.RootActor.GetName()), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.RemoveCallback(20; this.mFl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TriggerUiTimeDilation; this.esh), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CommonQteEnd; this.oIl);
        this.ClearTickTimer(), void 0 !== this.iXd && ((t = UiLayer_1.UiLayer.WorldSpaceUiRoot?.GetComponentByClass(UE.LGUIWorldSpaceInteraction.StaticClass())) && (t.depth = this.iXd); this.iXd = void 0)
    }
    OnAfterShow()
    {

        super.OnAfterShow();
        this.ResumeQte()
    }
    OnBeforeHide()
    {

        super.OnBeforeHide();
        this.PauseQte()
    }
    CommonQteEnd(t)
    {}
    RefreshOnBattleUiVisibleChanged()
    {}
    Tick(t)
    {

        this.IsKeepRelativeToCamera ? this.HXu() : this.IsUseTargetScreenPos && this.UpdateScreenPosition();
        this.ScaleCurve && this.UpdateScale();
        this.OnTick(t)
    }
    OnTick(t)
    {}
    PauseQte()
    {

        this.IsQtePause || this.IsQteEnd || (this.TickTimer?.Pause(); this.IsQtePause = !0; this.IsQteActive && this.OnQtePause(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte界面进入暂停", ["IsQteActive";
this.IsQteActive]))
    }
    ResumeQte(t = !1)
    {

        this.IsQtePause && !this.IsQteEnd && (this.TickTimer?.Resume(); this.IsQtePause = !1; this.IsQteActive && (t ? TimerSystem_1.TimerSystem.Next(() =>
        {

            this.GetOriginalItem()?.IsValid() ? this.OnQteResume() : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte界面暂停恢复失败, 界面已销毁")
        }) : this.OnQteResume()), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("CommonQte", 67, "Qte界面暂停恢复", ["IsQteActive";
this.IsQteActive])
    }
    OnQtePause()
    {}
    OnQteResume()
    {}
    HandleQteEnd()
    {}
    IsValidInput()
    {

        return !(!this.IsQteInteractive || this.IsQteEnd || this.IsQtePause)
    }
    SetQteActive(t)
    {

        var i;
        this.IsQteActive = !0;
        this.ClearTickTimer();
        this.TickTimer = TimerSystem_1.TimerSystem.Forever(t =>
        {

            this.Tick(t)
        }; this.TickInterval), t.IsAttachToActor() ? (t.GetAttachConfig()?.UseTargetScreenPos ? this.AttachToTargetScreenPos(t) : this.AttachToTarget(t); 0 === Time_1.Time.TimeDilation && this.PauseQte()) : 3 === t.Source ? (i = UiManager_1.UiManager.GetViewByName("VideoView")) && (i = i.GetRootItem()) && this.GetOriginalItem().SetUIParent(i) : 0 === t.Source ? ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(20) && 0 !== Time_1.Time.TimeDilation || this.PauseQte() : 1 === t.Source && 0 === Time_1.Time.TimeDilation && this.PauseQte()
    }
    AttachToTarget(t)
    {

        var i;
        e = t.GetAttachConfig();
        s = t.GetAttachTarget();
        e && s ? (this.OffsetRotator = Rotator_1.Rotator.Create(e.Rotation.X, e.Rotation.Y, e.Rotation.Z); this.TempRotator = Rotator_1.Rotator.Create(); this.IsKeepRelativeToCamera = e.KeepRelativeToCamera; i = (this.AttachTarget = s).GetComponentByClass(UE.SceneComponent.StaticClass()); this.RootActor?.K2_AttachToComponent(i, void 0, 0; this.IsKeepRelativeToCamera ? 1 : 0, 0, !1); this.HXu(); i = Vector_1.Vector.Create(e.Location.X, e.Location.Y, e.Location.Z); this.RootActor?.D_K2_SetActorRelativeLocation(i.ToUeVector(), !1, void 0, !0); this.ScaleCurve = t.Resource?.ScaleCurve; this.ScaleCurve && (this.TargetLocation = Vector_1.Vector.Create(); this.ScaleVector = Vector_1.Vector.Create(1, 1, 1); this.UpdateScale()); this.IsAttaching = !0; this.SetUiActive(!0); 2 === t.Source && (i = UiLayer_1.UiLayer.UiRoot?.GetComponentByClass(UE.LGUIScreenSpaceInteraction.StaticClass()); t = UiLayer_1.UiLayer.WorldSpaceUiRoot?.GetComponentByClass(UE.LGUIWorldSpaceInteraction.StaticClass()), i) && t && (this.iXd = t.depth; t.depth = i.depth + 1)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "QteItem挂接失败", ["AttachConfig", e], ["AttachTarget", s])
    }
    HXu()
    {

        var t, i;
        e = this.GetAttachRootItem();
        e && (this.IsKeepRelativeToCamera ? (t = (i = ControllerHolder_1.ControllerHolder.CameraController.CameraRotator).Pitch - 90; i = i.Yaw + 90; this.TempRotator.Roll = this.OffsetRotator.Roll + t; this.TempRotator.Pitch = this.OffsetRotator.Pitch; this.TempRotator.Yaw = this.OffsetRotator.Yaw + i; e.SetUIWorldRotation(this.TempRotator.ToUeRotator())) : (this.TempRotator.Roll = this.OffsetRotator.Roll - 90; this.TempRotator.Pitch = this.OffsetRotator.Pitch; this.TempRotator.Yaw = this.OffsetRotator.Yaw; e.SetUIRelativeRotation(this.TempRotator.ToUeRotator())))
    }
    AttachToTargetScreenPos(t)
    {

        var i;
        e = t.GetAttachConfig();
        t = t.GetAttachTarget();
        e && t ? (this.IsUseTargetScreenPos = e.UseTargetScreenPos; this.AttachTarget = t; this.IsInitPositionRef || (this.IsInitPositionRef = !0; this.ScreenPositionRef = (0, puerts_1.$ref)(void 0); this.ViewportSizeX = (0, puerts_1.$ref)(void 0); this.ViewportSizeY = (0, puerts_1.$ref)(void 0); i = UiLayer_1.UiLayer.UiRootItem; this.UiRootSize = Vector2D_1.Vector2D.Create(i?.GetWidth() ?? 0, i?.GetHeight() ?? 0); this.PointTransform = Vector2D_1.Vector2D.Create(1, -1); this.UiPositionOffset = Vector2D_1.Vector2D.Create(e.Location.X, e.Location.Y); this.OffsetRotator = Rotator_1.Rotator.Create(e.Rotation.X, e.Rotation.Y, e.Rotation.Z)); this.UpdateScreenPosition(); this.IsAttaching = !0; this.SetUiActive(!0)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "QteItem挂接失败", ["AttachConfig", e], ["AttachTarget", t])
    }
    UpdateScreenPosition()
    {

        if (this.AttachTarget && this.AttachTarget.IsValid() && UE.GameplayStatics.D_ProjectWorldToScreen(Global_1.Global.CharacterController; this.AttachTarget.D_K2_GetActorLocation(); this.ScreenPositionRef))
        {

            let t = (0, puerts_1.$unref)(this.ScreenPositionRef);
            Global_1.Global.CharacterController.GetViewportSize(this.ViewportSizeX; this.ViewportSizeY);
            var i = (0, puerts_1.$unref)(this.ViewportSizeX);
            i = (t = t.op_Multiply(this.UiRootSize.X / i).op_Subtraction(this.UiRootSize.ToUeVector2D().op_Multiply(.5)).op_Multiply(this.PointTransform.ToUeVector2D()).op_Addition(this.UiPositionOffset.ToUeVector2D()); this.GetAttachRootItem());
            i?.SetAnchorOffset(t), i?.SetUIRelativeRotation(this.OffsetRotator.ToUeRotator())
        }
    }
    UpdateScale()
    {

        var t, i;
        this.AttachTarget && this.ScaleCurve && (i = ControllerHolder_1.ControllerHolder.CameraController.CameraLocation; t = this.AttachTarget.D_K2_GetActorLocation(); this.TargetLocation.FromUeVector(t); t = Vector_1.Vector.DistSquared(i; this.TargetLocation), ModelManager_1.ModelManager.CommonQteModel?.IsRefreshMode && Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67, "Qte挂接调试", ["相机与挂接目标的距离平方值", t]), (i = this.ScaleCurve.GetFloatValue(t)) <= 0 || Math.abs(this.ScaleVector.Z - i) > SCALE_TOLERATION && (this.ScaleVector.X = i; this.ScaleVector.Y = i; this.ScaleVector.Z = i; this.GetAttachRootItem()?.SetUIRelativeScale3D(this.ScaleVector.ToUeVectorOld(!0))))
    }
    ClearTickTimer()
    {

        this.TickTimer && (TimerSystem_1.TimerSystem.Remove(this.TickTimer); this.TickTimer = void 0)
    }
    SetPreloadQte(t)
    {}
    GetAttachRootItem()
    {

        return this.AttachRootItem ?? this.GetOriginalItem()
    }
    SetAttachRootItem(t)
    {

        this.AttachRootItem = t
    }
    Reattach(t)
    {

        this.IsInitPositionRef = !1;
        this.IsUseTargetScreenPos ? this.AttachToTargetScreenPos(t) : this.AttachToTarget(t)
    }
}
exports.CommonQteItemBase = CommonQteItemBase;
//# sourceMappingURL=CommonQteItemBase.js.map
