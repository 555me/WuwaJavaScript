"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CaptureCollectView = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    CameraController_1 = require("../../../Camera/CameraController"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    LevelEventCaptureRequest_1 = require("../../../LevelGamePlay/LevelEvents/LevelEventCaptureRequest"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SceneItemCaptureController_1 = require("../../../NewWorld/SceneItem/Controller/SceneItemCaptureController"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    PopupCaptionToggleItem_1 = require("../../../Ui/Common/PopupCaptionToggleItem"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    TouchFingerDefine_1 = require("../../../Ui/TouchFinger/TouchFingerDefine"),
    TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager"),
    PhotographController_1 = require("../../Photograph/PhotographController"),
    PhotographDefine_1 = require("../../Photograph/PhotographDefine"),
    QtaDefine_1 = require("../../QuickTimeAction/QtaDefine"),
    PhotographQuickController_1 = require("../PhotographQuickController"),
    CHANGE_FOV_INTERVAL = 100;
class CaptureCollectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.vQi = void 0, this.SQi = void 0, this.yQi = 0, this.cSl = !1, this.mSl = !0, this.BQd = PhotographDefine_1.MIN_FOV, this.kQd = PhotographDefine_1.MAX_FOV, this.Phm = 1, this.lqe = void 0, this.pdC = new PopupCaptionToggleItem_1.PopupCaptionToggleItem, this.G4p = !1, this.O4p = void 0, this.N8i = e => {
            0 !== e.scrollAxisValue && this.AQi(e.scrollAxisValue * this.Phm)
        }, this.O8i = (e, t) => {
            0 !== t && Info_1.Info.IsInGamepad() && this.AQi(-t)
        }, this.k8i = (e, t) => {
            0 !== t && Info_1.Info.IsInGamepad() && this.AQi(-t)
        }, this.Eqt = (e, t) => {
            t = t.TouchType, e = Number(e);
            2 === t && this.Egt(e)
        }, this.NEl = () => {
            this.dSl(!0)
        }, this.BQi = (e, t = 0) => {
            e = MathUtils_1.MathUtils.RangeClamp(e, this.BQd, this.kQd, this.kQd, this.BQd);
            PhotographQuickController_1.PhotographQuickController.SetFov(e)
        }, this.bQi = e => {
            if (this.cSl = !0, !(1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount())) {
                e = e.pointerPosition;
                if (this.SQi) {
                    var t = PhotographQuickController_1.PhotographQuickController.Model.GetHandler();
                    if (!t) return;
                    var i = (e.Y - this.SQi.Y) * this.yQi,
                        r = (this.SQi.X - e.X) * this.yQi;
                    t.AddPitchInput(-i), t.AddYawInput(-r)
                }
                this.SQi = e
            }
        }, this.Pgt = () => {
            this.cSl = !1
        }, this.xgt = () => {
            this.SQi = void 0, this.cSl || this.dSl(!0)
        }, this.qQi = () => {
            this.GQi(), this.vQi = TimerSystem_1.GameplayTimerSystem.Forever(this.NQi, CHANGE_FOV_INTERVAL)
        }, this.OQi = () => {
            this.GQi()
        }, this.kQi = () => {
            this.GQi(), this.vQi = TimerSystem_1.GameplayTimerSystem.Forever(this.FQi, CHANGE_FOV_INTERVAL)
        }, this.VQi = () => {
            this.GQi()
        }, this.NQi = () => {
            this.AQi(1)
        }, this.FQi = () => {
            this.AQi(-1)
        }, this.HQi = () => {
            this.AQi(1)
        }, this.jQi = () => {
            this.AQi(-1)
        }, this.MEd = e => {
            this.F4p(e)
        }, this.dV1 = () => {
            this.N4p(!1), this.CloseMe()
        }, this.V4p = !1, this.KQi = () => {
            this.V4p ? PhotographController_1.PhotographController.ScreenShot({
                ScreenShot: !0,
                PrepareFullScreenShot: !0,
                IsHiddenBattleView: !1,
                HandBookPhotoData: void 0,
                GachaData: void 0,
                FragmentMemory: void 0,
                RoleSkinData: void 0
            }) : this.Bnu()
        }, this.Bnu = () => {
            this.G4p = !0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 96, "洛瑟菈拍照 结束", ["", this.H4p]), SceneItemCaptureController_1.SceneItemCaptureController.CollectItemsInViewport(), LevelEventCaptureRequest_1.LevelEventCaptureRequest.CollectInViewport(), this.N4p(!1), this.H4p && this.j4p(), this.CloseMe()
        }, this.OQp = void 0, this.H4p = !1, this.Pln = 0, this.$4p = () => {
            Time_1.Time.Now - this.Pln < 500 ? this.Pln = Time_1.Time.Now : (this.H4p = !this.H4p, this.O4p ? this.N4p(this.H4p) : ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_PhotoCutFilterPostProcess_C", () => {
                this.W4p()
            }))
        }, this.K4p = new UE.FName("CameraClipMaskInt"), this.Q4p = -1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UISliderComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIDraggableComponent]
        ], this.BtnBindInfo = [
            [2, this.KQi],
            [3, this.$4p],
            [4, this.HQi],
            [6, this.jQi]
        ]
    }
    async OnBeforeStartAsync() {
        this.V4p = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.ShouldSaveCaptureCollectFlag, !1) ?? !1, this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.lqe.SetHelpBtnActive(!1), this.lqe.SetCloseCallBack(this.dV1), await this.pdC.CreateThenShowByActorAsync(this.GetItem(1).GetOwner()), this.pdC.InitToggleState(this.V4p ? 1 : 0), this.pdC.SetClickToggleCallback(e => {
            this.X4p(1 === e)
        }), this.yQi = CommonParamById_1.configCommonParamById.GetIntConfig("ControlCameraRate") / CommonDefine_1.PERCENTAGE_FACTOR;
        var e = CommonParamById_1.configCommonParamById.GetStringConfig("PhotographDAPath");
        0 !== e?.length && ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.KuroSequenceConsoleCommandDataAsset, e => {
            UE.KuroSequencePerformanceManager.OpenKuroPerformanceModeInPhotographModel(e)
        }, 100, this.MemoryTag), CaptureCollectView.Y4p && ((e = CaptureCollectView.Y4p.deref())?.IsValid() && e.K2_DestroyActor(), CaptureCollectView.Y4p = void 0)
    }
    OnStart() {
        this.z4p(PhotographDefine_1.MAX_LOD_BIAS)
    }
    OnBeforeDestroy() {
        this.GQi(), PhotographQuickController_1.PhotographQuickController.Reset(), ModelManager_1.ModelManager.LoadingModel.IsShowUidView = !0, UE.KuroSequencePerformanceManager.CloseKuroPerformanceMode()
    }
    OnAfterDestroy() {
        this.z4p(PhotographDefine_1.DEFAULT_LOD_BIAS), this.O4p?.IsValid() && (CaptureCollectView.Y4p = new WeakRef(this.O4p)), this.OQp && (this.OQp.Finish(1), this.OQp = void 0)
    }
    z4p(e) {
        var t = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
        t?.Valid && t.GetComponent(127)?.SetLodBias(e)
    }
    OnAddEventListener() {
        var e = this.GetSlider(5),
            t = this.GetButton(4),
            i = this.GetButton(6),
            r = this.GetDraggable(7);
        t.OnPointDownCallBack.Bind(this.qQi), t.OnPointUpCallBack.Bind(this.OQi), t.OnPointCancelCallBack.Bind(this.OQi), i.OnPointDownCallBack.Bind(this.kQi), i.OnPointUpCallBack.Bind(this.VQi), i.OnPointCancelCallBack.Bind(this.VQi), e.OnValueChangeCb.Bind(this.BQi), r.OnPointerDragCallBack.Bind(this.bQi), r.OnPointerBeginDragCallBack.Bind(this.Pgt), r.OnPointerEndDragCallBack.Bind(this.xgt), r.OnPointerDownCallBack.Bind(this.Pgt), r.OnPointerUpCallBack.Bind(this.xgt), r.OnPointerScrollCallBack.Bind(this.N8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiIncrease, this.O8i), InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.UiReduce, this.k8i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPhotographSetVisible, this.NEl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeFovByOption, this.MEd), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnScreenShotDone, this.Bnu)
    }
    OnRemoveEventListener() {
        var e = this.GetSlider(5),
            t = this.GetButton(4),
            i = this.GetButton(6),
            r = this.GetDraggable(7);
        t.OnPointDownCallBack.Unbind(), t.OnPointUpCallBack.Unbind(), i.OnPointDownCallBack.Unbind(), i.OnPointUpCallBack.Unbind(), e.OnValueChangeCb.Unbind(), r.OnPointerDragCallBack.Unbind(), r.OnPointerBeginDragCallBack.Unbind(), r.OnPointerEndDragCallBack.Unbind(), r.OnPointerDownCallBack.Unbind(), r.OnPointerUpCallBack.Unbind(), r.OnPointerScrollCallBack.Unbind(), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiIncrease, this.O8i), InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiReduce, this.k8i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPhotographSetVisible, this.NEl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeFovByOption, this.MEd), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnScreenShotDone, this.Bnu)
    }
    OnBeforeCreate() {
        PhotographQuickController_1.PhotographQuickController.InitHandlerForCaptureCollect()
    }
    OnBeforeShow() {
        PhotographQuickController_1.PhotographQuickController.Model.GetHandler() && (InputDistributeController_1.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2], this.Eqt), ControllerHolder_1.ControllerHolder.EyeProtectController.SwitchFilter(!1), this.ZQi(), this.J4p(!0))
    }
    OnAfterHide() {
        InputDistributeController_1.InputDistributeController.UnBindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2], this.Eqt), ControllerHolder_1.ControllerHolder.MenuController.OpenAllFilter(), PhotographQuickController_1.PhotographQuickController.Reset(), this.J4p(!1)
    }
    Egt(e) {
        if (PhotographQuickController_1.PhotographQuickController.Model.GetHandler()) {
            var t = TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount();
            if (!(t <= 1)) {
                let e = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1.EFingerIndex.One);
                (e?.IsTouchEmpty() || e?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && ((e = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1.EFingerIndex.Two))?.IsTouchEmpty() || e?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && (t = TouchFingerManager_1.TouchFingerManager.GetFingerExpandCloseValue(TouchFingerDefine_1.EFingerIndex.One, TouchFingerDefine_1.EFingerIndex.Two), t = MathUtils_1.MathUtils.RangeClamp(t, PhotographDefine_1.MIN_TOUCH_MOVE_DIFFERENCE, PhotographDefine_1.MAX_TOUCH_MOVE_DIFFERENCE, -1, 1), this.AQi(t))
            }
        }
    }
    dSl(e) {
        this.mSl !== e && (this.mSl = e, ModelManager_1.ModelManager.LoadingModel.IsShowUidView = this.mSl)
    }
    GQi() {
        TimerSystem_1.GameplayTimerSystem.Has(this.vQi) && (TimerSystem_1.GameplayTimerSystem.Remove(this.vQi), this.vQi = void 0)
    }
    ZQi() {
        var e = this.GetSlider(5);
        e.SetMinValue(this.BQd, !1, !1), e.SetMaxValue(this.kQd, !1, !1), this.F4p()
    }
    F4p(e, t) {
        var i = PhotographQuickController_1.PhotographQuickController.Model.GetHandler();
        if (i) {
            var r = this.GetSlider(5);
            if (e)
                if (t) {
                    const o = MathUtils_1.MathUtils.RangeClamp(e, this.BQd, this.kQd, this.kQd, this.BQd);
                    r.SetValue(o), void i.SetFov(e)
                } else r.SetValue(e);
            else {
                t = i.GetCameraInitializeFov();
                const o = MathUtils_1.MathUtils.RangeClamp(t, this.BQd, this.kQd, this.kQd, this.BQd);
                r.SetValue(o), i.SetFov(t)
            }
        }
    }
    AQi(e) {
        var t = this.GetSlider(5),
            e = t.GetValue() + e;
        t.SetValue(e, !0)
    }
    X4p(e) {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.ShouldSaveCaptureCollectFlag, e), this.V4p = e
    }
    SetQtaFinishCallback(e, t) {
        this.OQp = new QtaDefine_1.QtaViewHandler(e, t)
    }
    J4p(e) {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(13, 19, !e), e ? (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShowItemTips, !0, "Collect"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShowItemTips, !0, "VisionItem"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.HideInteractView)) : (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShowItemTips, !1, ""), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.InteractionViewUpdate))
    }
    W4p() {
        this.O4p = ActorSystem_1.ActorSystem.Get(UE.BP_PhotoCutFilterPostProcess_C.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble), this.Q4p = this.O4p.CameraClipMaskInt, this.O4p.SetUpPostProcess(), this.H4p && !this.G4p && this.N4p(this.H4p)
    }
    N4p(e) {
        this.O4p && (this.O4p.PostProcessMI?.SetScalarParameterValue(this.K4p, this.Q4p), this.O4p.IsTickEnd = !1, this.O4p.UseScreenUV = e, this.O4p.SwitchScreenUV(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Camera", 96, "洛瑟菈拍照 fx", ["", e])
    }
    j4p() {
        var e, t;
        this.O4p && (t = (e = CameraController_1.CameraController.GetPlayerCameraManager())?.AnimCameraActor?.CameraComponent) && (this.O4p.UseScreenUV = !1, this.O4p.SwitchScreenUV(), this.O4p.UpdateFxParams(e.D_GetCameraLocation(), e.GetCameraRotation(), t.AspectRatio, t.FieldOfView), this.O4p.SetUpPostProcess(), this.O4p.DelayToFadeOut())
    }
}(exports.CaptureCollectView = CaptureCollectView).Y4p = void 0;
//# sourceMappingURL=CaptureCollectView.js.map