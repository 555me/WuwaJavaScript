"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GamepadControlMouse = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    GlobalData_1 = require("../../../GlobalData"),
    LguiEventSystemManager_1 = require("../../../Ui/LguiEventSystem/LguiEventSystemManager"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    TsUiNavigationBehaviorListener_1 = require("../New/TsUiNavigationBehaviorListener"),
    UiNavigationGlobalData_1 = require("../New/UiNavigationGlobalData"),
    MOVE_SPEED_INTERVAL = 20,
    TWEEN_TIME = .3,
    BASE_FPS = 60;
class GamepadControlMouse {
    constructor(t, i) {
        this.fIa = void 0, this.pIa = void 0, this.fLt = void 0, this.vIa = void 0, this.MIa = 0, this.SIa = 0, this
            .Pbm = 0, this.Abm = 0, this.EIa = 0, this.yIa = 0, this.IIa = !1, this.u3i = !1, this.TIa = void 0,
            this.$pt = void 0, this.U9_ = 1, this.AdsorbedListener = void 0, this.HitListener = void 0, this
            .GuideUiListener = void 0, this.IsDragging = !1, this.ViewportPosition = Vector2D_1.Vector2D.Create(),
            this.LockUseDrag = !1, this.LIa = Vector2D_1.Vector2D.Create(), this.TCa = void 0, this.uGo = void 0,
            this.DIa = Vector2D_1.Vector2D.Create(), this.gEm = Vector2D_1.Vector2D.Create(), this.YFo = t => {
                this.DIa.Set(t.X, t.Y), this.Q_t.Set(this.DIa.X, this.DIa.Y), this.RIa()
            }, this.lqt = () => {
                var t = Info_1.Info.IsInGamepad();
                LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystemActor?.SetIsOverrideMousePosition(t),
                    this.vIa.SetAlpha(t ? 1 : 0), this.muC(), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                        "UiNavigation", 10, "UiNavigation:GamepadControlMouse 输入类型方式变化", ["是否开启", t], ["当前操作类型",
                            Info_1.Info.InputControllerType
                        ])
            }, this.vIa = t, this.vIa.SetAlpha(Info_1.Info.IsInGamepad() ? 1 : 0), this.$pt =
            new LevelSequencePlayer_1.LevelSequencePlayer(t), this.TIa = i, this.pIa = LguiEventSystemManager_1
            .LguiEventSystemManager.GetPointerEventData(0), this.fLt = UiLayer_1.UiLayer.UiRootItem
            .GetCanvasScaler(), this.U9_ = this.fLt.Canvas.GetCanvasScale(), this.MIa = UiLayer_1.UiLayer.UiRootItem
            .GetWidth() / 2, this.SIa = UiLayer_1.UiLayer.UiRootItem.GetHeight() / 2;
        t = UiLayer_1.UiLayer.UiRootItem.GetRenderCanvas()
            .GetViewportSize();
        this.Pbm = t.X, this.Abm = t.Y, this.uGo = (0, puerts_1.toManualReleaseDelegate)(this.YFo)
    }
    get Q_t() {
        var t;
        return this.fIa || (t = this.pIa.pointerPosition, this.fIa = Vector2D_1.Vector2D.Create(t.X, t.Y)), this.fIa
    }
    get AIa() {
        return 0 !== this.EIa || 0 !== this.yIa
    }
    UIa() {
        var t;
        return this.fLt ? (t = this.pev(this.Q_t.X, this.Q_t.Y), Vector2D_1.Vector2D.Create(t.X - this.MIa, t.Y -
            this.SIa)) : this.Q_t
    }
    pev(t, i) {
        var e = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World),
            s = e.X > this.Pbm ? (e.X - this.Pbm) / 2 : 0,
            e = e.Y > this.Abm ? (e.Y - this.Abm) / 2 : 0;
        return this.fLt.ConvertPositionFromViewportToLGUICanvas(new UE.Vector2D(t - s, i - e))
    }
    RIa() {
        var t = this.UIa();
        let i = 0,
            e = 0;
        t.X > this.MIa ? (i = t.X - this.MIa, t.X = this.MIa, this.Q_t.X = MathUtils_1.MathUtils.Clamp(this.Q_t.X -
                this.yIa, 0, this.Pbm)) : t.X < -this.MIa && (i = t.X + this.MIa, t.X = -this.MIa, this.Q_t.X =
                MathUtils_1.MathUtils.Clamp(this.Q_t.X - this.yIa, 0, this.Pbm)), t.Y > this.SIa ? (e = t.Y - this
                .SIa, t.Y = this.SIa, this.Q_t.Y = MathUtils_1.MathUtils.Clamp(this.Q_t.Y + this.EIa, 0, this.Abm)
                ) : t.Y < -this.SIa && (e = t.Y + this.SIa, t.Y = -this.SIa, this.Q_t.Y = MathUtils_1.MathUtils
                .Clamp(this.Q_t.Y + this.EIa, 0, this.Abm)), this.vIa.SetAnchorOffset(t.ToUeVector2D()),
            LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystemActor?.OverrideMousePosition(this.Q_t
                .ToUeVector2D()), 0 === i && 0 === e || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .GamepadMoveOverScreen, i, e)
    }
    bKl() {
        var t = this.vIa.GetPositionInViewPort(!0);
        this.pIa.pointerPosition = new UE.Vector(t.X, t.Y, 0)
    }
    D9_(t) {
        this.AIa && (t = TimeUtil_1.TimeUtil.InverseMillisecond / t, t = BASE_FPS / t, this.EIa *= t, this.yIa *= t,
            (t = this.pIa?.pointerPosition ?? Vector2D_1.Vector2D.Create())
            .Y -= this.EIa, t.X += this.yIa, this.Q_t.Set(t.X, t.Y))
    }
    xIa() {
        this.AIa && (this.xCa(), this.IIa = !1, this.RIa(), LguiEventSystemManager_1.LguiEventSystemManager
            .LguiEventSystemActor?.SwitchToNavigationInputType())
    }
    muC() {
        var t = this.pIa?.pointerPosition ?? Vector2D_1.Vector2D.Create();
        this.Q_t.Set(t.X, t.Y), this.xCa(), this.RIa(), LguiEventSystemManager_1.LguiEventSystemManager
            .LguiEventSystemActor?.SwitchToNavigationInputType()
    }
    ISf() {
        var t = LguiEventSystemManager_1.LguiEventSystemManager.GetNowHitComponent();
        let i = void 0;
        t && (t = t.GetOwner()
                ?.GetComponentByClass(TsUiNavigationBehaviorListener_1.default.StaticClass())) && (i = t), this
            .HitListener !== i && this.TIa.MarkRefreshHotKeyDirty(), this.HitListener = i
    }
    xCa() {
        this.TCa && (this.TCa.Kill(), this.TCa = void 0)
    }
    PIa(t, i) {
        var e = i.RootUIComp.GetPositionInViewportWithPivot(!0, i.AdsorbedPivot),
            s = this.pev(e.X, e.Y);
        return this.LIa.Set(e.X, e.Y), this.gEm.Set(s.X, s.Y), !(Math.abs(this.gEm.X - t.X) > i.AdsorbedDistance ||
            Math.abs(this.gEm.Y - t.Y) > i.AdsorbedDistance || Vector2D_1.Vector2D.Distance(this.gEm, t) > i
            .AdsorbedDistance)
    }
    wIa(t) {
        var i = Vector2D_1.Vector2D.Create(t);
        for (const e of this.TIa.GetPanelConfigMap()
                .values())
            for (const s of e.GetPanelHandle()
                    .GetListenerSet()
                    .values())
                if (s.OpenAdsorbed && s.IsCanFocus() && s.IsInLoopScrollDisplayByGridActor() && s
                    .IsInDynScrollDisplay() && this.PIa(i, s)) return s
    }
    ypf(t) {
        if (t && t.IsUseDrag)
            for (const i of this.TIa.GetPanelConfigMap()
                    .values())
                if (i.GetPanelHandle()
                    .GetListenerSet()
                    .has(t)) return !0;
        return !1
    }
    BIa() {
        var t;
        this.AIa || this.IIa || (this.IIa = !0, t = this.pev(this.Q_t.X, this.Q_t.Y), (t = this.wIa(t)) !== this
            .AdsorbedListener && (this.AdsorbedListener = t, this.TIa.MarkRefreshHotKeyDirty()), this
            .AdsorbedListener && (this.xCa(), this.TCa = UE.LTweenBPLibrary.Vector2To(GlobalData_1.GlobalData
                .World, this.uGo, this.Q_t.ToUeVector2D(), this.LIa.ToUeVector2D(!0), TWEEN_TIME)))
    }
    MoveForwardByGamepad(t) {
        this.EIa = t * MOVE_SPEED_INTERVAL * this.U9_
    }
    MoveRightByGamepad(t) {
        this.yIa = t * MOVE_SPEED_INTERVAL * this.U9_
    }
    TriggerByGamepad(t) {
        t ? (this.$pt.StopSequenceByKey("Release"), this.$pt.PlaySequencePurely("Press")) : (this.$pt
            .StopSequenceByKey("Press"), this.$pt.PlaySequencePurely("Release"))
    }
    CanOverridePosition(t) {
        var i = t && Info_1.Info.IsInGamepad();
        LguiEventSystemManager_1.LguiEventSystemManager.LguiEventSystemActor?.SetIsOverrideMousePosition(i), this
            .vIa.SetAlpha(i ? 1 : 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10,
                "UiNavigation:GamepadControlMouse 手柄控制鼠标功能", ["是否开启", i], ["当前操作类型", Info_1.Info
                    .InputControllerType]), this.u3i !== t && ((this.u3i = t) ? (this.bKl(), EventSystem_1
                    .EventSystem.Add(EventDefine_1.EEventName.InputControllerChange, this.lqt)) : EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.lqt))
    }
    UpdateMousePositionByItem(t) {
        t = t.GetPositionInViewportWithPivot(!0, new UE.Vector2D(.5, .5));
        this.Q_t.Set(t.X, t.Y), this.xCa(), this.RIa(), LguiEventSystemManager_1.LguiEventSystemManager
            .LguiEventSystemActor?.SwitchToNavigationInputType()
    }
    UpdateMousePositionForGuide(t) {
        this.GuideUiListener = t.GetOwner()
            ?.GetComponentByClass(TsUiNavigationBehaviorListener_1.default.StaticClass()), this
            .UpdateMousePositionByItem(t), this.TIa.MarkRefreshHotKeyDirty()
    }
    ResetNavigationFocusForGuide() {
        this.GuideUiListener = void 0
    }
    IsNearlyListenerUseDrag() {
        return !this.LockUseDrag && !!this.ypf(this.HitListener)
    }
    SetLockUseDragState(t) {
        this.LockUseDrag = t
    }
    GetHitComponentListener() {
        return this.HitListener
    }
    GetGuideUiListener() {
        return this.GuideUiListener
    }
    GetAdsorbedListener() {
        return this.AdsorbedListener
    }
    NotifyNavigationMousePositionDragState(t) {
        this.IsDragging !== t && this.TIa.MarkRefreshHotKeyDirty(), this.IsDragging = t
    }
    IsNavigationMousePositionDragging() {
        return this.IsDragging
    }
    GetMouseViewportPosition() {
        return this.ViewportPosition.FromUeVector2D(this.vIa.GetPositionInViewPort(!0)), this.ViewportPosition
    }
    Clear() {
        this.CanOverridePosition(!1), this.xCa(), this.$pt.Clear(), (0, puerts_1.releaseManualReleaseDelegate)(this
            .YFo)
    }
    Tick(t) {
        !Info_1.Info.IsInGamepad() || UiNavigationGlobalData_1.UiNavigationGlobalData.IsBlockNavigation || (this
            .D9_(t), this.xIa(), this.BIa(), this.ISf())
    }
}
exports.GamepadControlMouse = GamepadControlMouse;
//# sourceMappingURL=GamepadControlMouse.js.map
