"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CaptureCollectView = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    Global_1 = require("../../../Global"),
    LevelEventCaptureRequest_1 = require("../../../LevelGamePlay/LevelEvents/LevelEventCaptureRequest"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SceneItemCaptureController_1 = require("../../../NewWorld/SceneItem/Controller/SceneItemCaptureController"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    PopupCaptionToggleItem_1 = require("../../../Ui/Common/PopupCaptionToggleItem"),
    InputDistributeController_1 = require("../../../Ui/InputDistribute/InputDistributeController"),
    InputDistributeDefine_1 = require("../../../Ui/InputDistribute/InputDistributeDefine"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    UiProhibitFightInputCenter_1 = require("../../../Ui/InputDistribute/UiProhibit/UiProhibitFightInputCenter"),
    TouchFingerDefine_1 = require("../../../Ui/TouchFinger/TouchFingerDefine"),
    TouchFingerManager_1 = require("../../../Ui/TouchFinger/TouchFingerManager"),
    BattleUiTweenAnimPlayer_1 = require("../../BattleUi/Views/BattleUiTweenAnimPlayer"),
    PhotographController_1 = require("../../Photograph/PhotographController"),
    PhotographDefine_1 = require("../../Photograph/PhotographDefine"),
    QtaDefine_1 = require("../../QuickTimeAction/QtaDefine"),
    PhotographQuickController_1 = require("../PhotographQuickController"),
    CHANGE_FOV_INTERVAL = 100;
class CaptureCollectView extends UiViewBase_1.UiViewBase {
        constructor() {
            super(...arguments), this.vQi = void 0, this.SQi = void 0, this.yQi = 0, this.cSl = !1, this.mSl = !0,
                this.BQd = PhotographDefine_1.MIN_FOV, this.kQd = PhotographDefine_1.MAX_FOV, this.Phm = 1, this
                .lqe = void 0, this.pdC = new PopupCaptionToggleItem_1.PopupCaptionToggleItem, this
                .TweenAnimPlayer = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer, this.hc0 = !1, this.OYp =
                void 0, this.cci = (t, e) => {
                    var i;
                    0 !== e && (i = this.GetSlider(5))
                        .SetValue(i.Value + e * this.Phm, !0)
                }, this.O8i = (t, e) => {
                    0 !== e && Info_1.Info.IsInGamepad() && this.AQi(-e * this.Phm)
                }, this.k8i = (t, e) => {
                    0 !== e && Info_1.Info.IsInGamepad() && this.AQi(-e * this.Phm)
                }, this.Eqt = (t, e) => {
                    2 === e.TouchType && this.Egt(Number(t))
                }, this.NEl = () => {
                    this.dSl(!0)
                }, this.BQi = (t, e = 0) => {
                    t = MathUtils_1.MathUtils.RangeClamp(t, this.BQd, this.kQd, this.kQd, this.BQd);
                    PhotographQuickController_1.PhotographQuickController.SetFov(t)
                }, this.bQi = t => {
                    if (this.cSl = !0, !(1 < TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount())) {
                        t = t.pointerPosition;
                        if (this.SQi) {
                            var e = PhotographQuickController_1.PhotographQuickController.Model.GetHandler();
                            if (!e) return;
                            var i = (t.Y - this.SQi.Y) * this.yQi,
                                r = (this.SQi.X - t.X) * this.yQi;
                            e.AddPitchInput(-i), e.AddYawInput(-r)
                        }
                        this.SQi = t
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
                }, this.dV1 = () => {
                    this.hc0 || (this.fn0?.SetResult(2), this.HYp && this.OYp?.IsValid() && (this.OYp
                        .K2_DestroyActor(), this.OYp = void 0), this.CloseMe())
                }, this.VYp = !1, this.KQi = () => {
                    this.hc0 || (this.hc0 = !0, this.fn0?.SetResult(1), this.VYp ? (this.SetUiActive(!1),
                        PhotographController_1.PhotographController.ScreenShot({
                            ScreenShot: !0,
                            PrepareFullScreenShot: !0,
                            IsHiddenBattleView: !1,
                            HandBookPhotoData: void 0,
                            GachaData: void 0,
                            FragmentMemory: void 0,
                            RoleSkinData: void 0
                        })) : this.Qz0())
                }, this.Bnu = () => {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Camera", 96, "洛瑟菈拍照 结束", ["", this.HYp]), this.xOi =
                        TimerSystem_1.TimerSystem.Delay(() => {
                            this.xOi = void 0, this.lc0()
                        }, 50)
                }, this.xOi = void 0, this.fn0 = void 0, this.HYp = !1, this.Pln = 0, this.$Yp = () => {
                    Time_1.Time.Now - this.Pln < 500 || (this.Pln = Time_1.Time.Now, this.NYp(!this.HYp), this
                        .OYp) || ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_PhotoCutFilterPostProcess_C",
                        () => {
                                this.WYp()
                            })
                }, this.KYp = new UE.FName("CameraClipMaskInt"), this.QYp = -1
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
                [7, UE.UIDraggableComponent],
                [8, UE.UIItem],
                [9, UE.UIItem],
                [10, UE.UIItem],
                [11, UE.UIItem],
                [12, UE.UIItem]
            ], this.BtnBindInfo = [
                [2, this.KQi],
                [3, this.$Yp],
                [4, this.HQi],
                [6, this.jQi]
            ]
        }
        async OnBeforeStartAsync() {
            this.SetQtaParam(this.OpenParam), this.VYp = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.ShouldSaveCaptureCollectFlag, !1) ?? !1, this.lqe =
                new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                    .GetOwner()), this.lqe.SetHelpBtnActive(!1), this.lqe.SetCloseCallBack(this.dV1), await this.pdC
                .CreateThenShowByActorAsync(this.GetItem(1)
                    .GetOwner()), this.pdC.InitToggleState(this.VYp ? 1 : 0), this.pdC.SetClickToggleCallback(t => {
                    this.XYp(1 === t)
                }), this.yQi = CommonParamById_1.configCommonParamById.GetIntConfig("ControlCameraRate") /
                CommonDefine_1.PERCENTAGE_FACTOR, this.BQd = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "CaptureCollectCameraMinFov"), this.kQd = CommonParamById_1.configCommonParamById.GetIntConfig(
                    "CaptureCollectCameraMaxFov"), this.Phm = CommonParamById_1.configCommonParamById
                .GetFloatConfig("CommonCameraZoomSpeed") ?? 1;
            var t = CommonParamById_1.configCommonParamById.GetStringConfig("PhotographDAPath");
            0 !== t?.length && ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.KuroSequenceConsoleCommandDataAsset,
                    t => {
                        UE.KuroSequencePerformanceManager.OpenKuroPerformanceModeInPhotographModel(t)
                    }, 100, this.MemoryTag), CaptureCollectView.YYp && ((t = CaptureCollectView.YYp.deref())
                    ?.IsValid() && t.K2_DestroyActor(), CaptureCollectView.YYp = void 0), this.TweenAnimPlayer
                .InitTweenAnim(8, this.GetItem(8)), this.TweenAnimPlayer.InitTweenAnim(9, this.GetItem(9)), this
                .TweenAnimPlayer.InitTweenAnim(12, this.GetItem(12))
        }
        OnStart() {
            this.zYp(PhotographDefine_1.MAX_LOD_BIAS)
        }
        OnBeforeDestroy() {
            this.GQi(), this.Feo(), PhotographQuickController_1.PhotographQuickController.Reset(), ModelManager_1
                .ModelManager.LoadingModel.IsShowUidView = !0, UE.KuroSequencePerformanceManager
                .CloseKuroPerformanceMode()
        }
        OnAfterDestroy() {
            this.zYp(PhotographDefine_1.DEFAULT_LOD_BIAS), this.OYp?.IsValid() && (CaptureCollectView.YYp =
                new WeakRef(this.OYp)), this.fn0 && (this.fn0.Finish(), this.fn0 = void 0)
        }
        async OnPlayingStartSequenceAsync() {
            await this.TweenAnimPlayer.PlayTweenAnimAsync(8)
        }
        async OnPlayingHideSequenceAsync() {
            this.VYp && await this.TweenAnimPlayer.PlayTweenAnimAsync(9)
        }
        async OnPlayingCloseSequenceAsync() {
            this.VYp && await this.TweenAnimPlayer.PlayTweenAnimAsync(9)
        }
        zYp(t) {
            var e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity;
            e?.Valid && e.GetComponent(128)
                ?.SetLodBias(t)
        }
        OnAddEventListener() {
            var t = this.GetSlider(5),
                e = this.GetButton(4),
                i = this.GetButton(6),
                r = this.GetDraggable(7);
            e.OnPointDownCallBack.Bind(this.qQi), e.OnPointUpCallBack.Bind(this.OQi), e.OnPointCancelCallBack.Bind(
                    this.OQi), i.OnPointDownCallBack.Bind(this.kQi), i.OnPointUpCallBack.Bind(this.VQi), i
                .OnPointCancelCallBack.Bind(this.VQi), t.OnValueChangeCb.Bind(this.BQi), Info_1.Info
                .IsMobileInputModel() && (r.OnPointerDragCallBack.Bind(this.bQi), r.OnPointerBeginDragCallBack.Bind(
                    this.Pgt), r.OnPointerEndDragCallBack.Bind(this.xgt)), r.OnPointerDownCallBack.Bind(this.Pgt), r
                .OnPointerUpCallBack.Bind(this.xgt), Info_1.Info.IsPcInputModel() && InputDistributeController_1
                .InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.WheelAxis, this.cci),
                InputDistributeController_1.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings
                    .UiIncrease, this.O8i), InputDistributeController_1.InputDistributeController.BindAxis(
                    InputMappingsDefine_1.axisMappings.UiReduce, this.k8i), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnPhotographSetVisible, this.NEl), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnScreenShotDone, this.Bnu)
        }
        OnRemoveEventListener() {
            var t = this.GetSlider(5),
                e = this.GetButton(4),
                i = this.GetButton(6),
                r = this.GetDraggable(7);
            e.OnPointDownCallBack.Unbind(), e.OnPointUpCallBack.Unbind(), i.OnPointDownCallBack.Unbind(), i
                .OnPointUpCallBack.Unbind(), t.OnValueChangeCb.Unbind(), Info_1.Info.IsMobileInputModel() && (r
                    .OnPointerDragCallBack.Unbind(), r.OnPointerBeginDragCallBack.Unbind(), r
                    .OnPointerEndDragCallBack.Unbind()), r.OnPointerDownCallBack.Unbind(), r.OnPointerUpCallBack
                .Unbind(), Info_1.Info.IsPcInputModel() && InputDistributeController_1.InputDistributeController
                .UnBindAxis(InputMappingsDefine_1.axisMappings.WheelAxis, this.cci), InputDistributeController_1
                .InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.UiIncrease, this.O8i),
                InputDistributeController_1.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings
                    .UiReduce, this.k8i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnPhotographSetVisible, this.NEl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnScreenShotDone, this.Bnu)
        }
        OnBeforeCreate() {
            PhotographQuickController_1.PhotographQuickController.InitHandlerForCaptureCollect()
        }
        OnBeforeShow() {
            this.GetItem(10)
                .SetUIActive(this.HYp), this.GetItem(11)
                .SetUIActive(!this.HYp), PhotographQuickController_1.PhotographQuickController.Model.GetHandler() &&
                (this.KU0(!0), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag(),
                    Info_1.Info.IsMobileInputModel() && InputDistributeController_1.InputDistributeController
                    .BindTouches([InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1
                        .touchIdMappings.Touch2
                    ], this.Eqt), ControllerHolder_1.ControllerHolder.EyeProtectController.SwitchFilter(!1), this
                    .ZQi(), this.JYp(!0))
        }
        OnAfterHide() {
            this.KU0(!1), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag(), Info_1
                .Info.IsMobileInputModel() && InputDistributeController_1.InputDistributeController.UnBindTouches([
                    InputMappingsDefine_1.touchIdMappings.Touch1, InputMappingsDefine_1.touchIdMappings.Touch2
                ], this.Eqt), ControllerHolder_1.ControllerHolder.MenuController.OpenAllFilter(),
                PhotographQuickController_1.PhotographQuickController.Reset(), this.JYp(!1), this.HYp && this.NYp(!
                    1)
        }
        KU0(t) {
            t ? UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.RegisterExtraRefreshData(this.Info.Name,
                this) : UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.UnRegisterExtraRefreshData(this
                .Info.Name)
        }
        CheckCondition() {
            return !0
        }
        GetDistributeTags() {
            return [InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInputTag,
                InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.ActionInput
                .CharacterSkillInputTag, InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot
                .ActionInputTag, InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.ShortcutKeyTag,
                InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.MouseInputTag,
                InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.NavigationTag,
                InputDistributeDefine_1.inputDistributeTagDefine.InteractionRootTag
            ]
        }
        Egt(t) {
            if (PhotographQuickController_1.PhotographQuickController.Model.GetHandler()) {
                var e = TouchFingerManager_1.TouchFingerManager.GetTouchFingerCount();
                if (!(e <= 1)) {
                    let t = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1
                        .EFingerIndex.One);
                    (t?.IsTouchEmpty() || t?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && ((t =
                            TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(TouchFingerDefine_1
                                .EFingerIndex.Two))
                        ?.IsTouchEmpty() || t?.IsTouchComponentContainTag(PhotographDefine_1.ignoreTouchTag)) && (
                        e = TouchFingerManager_1.TouchFingerManager.GetFingerExpandCloseValue(TouchFingerDefine_1
                            .EFingerIndex.One, TouchFingerDefine_1.EFingerIndex.Two), e = MathUtils_1.MathUtils
                        .RangeClamp(e, PhotographDefine_1.MIN_TOUCH_MOVE_DIFFERENCE, PhotographDefine_1
                            .MAX_TOUCH_MOVE_DIFFERENCE, -1, 1), this.AQi(e))
                }
            }
        }
        dSl(t) {
            this.mSl !== t && (this.mSl = t, ModelManager_1.ModelManager.LoadingModel.IsShowUidView = this.mSl)
        }
        GQi() {
            TimerSystem_1.GameplayTimerSystem.Has(this.vQi) && (TimerSystem_1.GameplayTimerSystem.Remove(this.vQi),
                this.vQi = void 0)
        }
        ZQi() {
            var t, e, i = this.GetSlider(5),
                r = (i.SetMinValue(this.BQd, !1, !1), i.SetMaxValue(this.kQd, !1, !1), PhotographQuickController_1
                    .PhotographQuickController.Model.GetHandler());
            r && (t = r.GetCameraInitializeFov(), e = MathUtils_1.MathUtils.RangeClamp(t, this.BQd, this.kQd, this
                .kQd, this.BQd), i.SetValue(e), r.SetFov(t))
        }
        AQi(t) {
            var e = this.GetSlider(5),
                t = e.GetValue() + t;
            e.SetValue(t, !0)
        }
        XYp(t) {
            LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .ShouldSaveCaptureCollectFlag, t), this.VYp = t
        }
        async Qz0() {
            AudioSystem_1.AudioSystem.PostEvent("play_ui_camera_shot"), await this.TweenAnimPlayer
                .PlayTweenAnimAsync(12), this.IsDestroyOrDestroying || this.lc0()
        }
        lc0() {
            SceneItemCaptureController_1.SceneItemCaptureController.CollectItemsInViewport(),
                LevelEventCaptureRequest_1.LevelEventCaptureRequest.CollectInViewport(), this.HYp && (this.NYp(!1),
                    this.jYp()), this.CloseMe()
        }
        Feo() {
            this.xOi && (TimerSystem_1.TimerSystem.Remove(this.xOi), this.xOi = void 0)
        }
        SetQtaParam(t) {
            this.fn0 = new QtaDefine_1.QtaViewHandler(t)
        }
        JYp(t) {
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(13, 19, !t), t ? (EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.ShowItemTips, !0, ""), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.HideInteractView)) : (EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.ShowItemTips, !1, ""), EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.InteractionViewUpdate))
        }
        WYp() {
            this.OYp = ActorSystem_1.ActorSystem.Get(UE.BP_PhotoCutFilterPostProcess_C.StaticClass(), MathUtils_1
                    .MathUtils.DefaultTransformDouble), this.QYp = this.OYp.CameraClipMaskInt, this.OYp
                .SetUpPostProcess(), this.HYp && !this.hc0 && this.NYp(this.HYp)
        }
        NYp(t) {
            this.HYp = t, this.OYp && (this.GetItem(10)
                .SetUIActive(this.HYp), this.GetItem(11)
                .SetUIActive(!this.HYp), this.OYp.PostProcessMI?.SetScalarParameterValue(this.KYp, t ? this
                    .QYp : 0), this.OYp.IsTickEnd = !1, this.OYp.UseScreenUV = t, this.OYp.SwitchScreenUV(),
                Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Camera", 96, "洛瑟菈拍照 fx", ["", t])
        }
        jYp() {
            var t, e;
            this.OYp && (e = (t = Global_1.Global.CharacterCameraManager)
                .ViewTarget.Target?.GetComponentByClass(UE.CameraComponent.StaticClass())) && (this.OYp
                .UseScreenUV = !1, this.OYp.SwitchScreenUV(), this.OYp.UpdateFxParams(t.D_GetCameraLocation(), t
                    .GetCameraRotation(), e.AspectRatio, e.FieldOfView), this.OYp.SetUpPostProcess(), this.OYp
                .DelayToFadeOut())
        }
    }(exports.CaptureCollectView = CaptureCollectView)
    .YYp = void 0;
//# sourceMappingURL=CaptureCollectView.js.map
