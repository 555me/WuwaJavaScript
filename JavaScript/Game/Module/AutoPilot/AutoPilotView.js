"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotView = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonDefine_1 = require("../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    TickSystem_1 = require("../../../Core/Tick/TickSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    InputExtraShowCursorCenter_1 = require("../../Ui/Input/InputExtraShowCursorCenter"),
    InputManager_1 = require("../../Ui/Input/InputManager"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    AutoPilotDefine_1 = require("./AutoPilotDefine"),
    AutoPilotStateView_1 = require("./AutoPilotStateView");
class AutoPilotView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eeg = void 0, this.sKe = TickSystem_1.TickSystem.InvalidId, this.i7m = void 0,
            this.vKt = void 0, this.o7m = void 0, this.s7m = void 0, this.a7m = void 0, this.PhotoBtn = void 0,
            this.IsMovieModeHideUi = !1, this.zxf = !1, this.Jxf = 0, this.Zxf = 0, this.eBf = 0, this.tBf = 0,
            this.Xkf = !1, this.Zgf = !1, this.J_ = e => {
                ModelManager_1.ModelManager.AutoPilotModel?.GetIsCanShowSkipBtn() && this.Ykf(), this.zkf(),
                    this.aBf(e)
            }, this.$Ht = () => {
                this.HandleClickSkipBtn()
            }, this.DSi = () => {
                this.tkf()
            }, this.p7m = () => {
                this.EnterMovieMode()
            }, this.v7m = () => {
                ModelManager_1.ModelManager.AutoPilotModel?.GetIsInMovieMode() || this.ExitMovieMode()
            }, this.rBf = () => {
                this.zxf = !0
            }, this.oBf = () => {
                this.zxf = !1
            }, this.tHf = async () => {
                    ModelManager_1.ModelManager.ShipTogetherModel?.RiderSharingState && (ModelManager_1
                            .ModelManager.AutoPilotModel.ExitMovieModeWithRideShareQuitPromise =
                            new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem.Emit(EventDefine_1
                                .EEventName.OnMovieMotorRideSharingModeChangeRequest, !1, !1),
                            await ModelManager_1.ModelManager.AutoPilotModel
                            .ExitMovieModeWithRideShareQuitPromise.Promise) && await TimerSystem_1
                        .GameplayTimerSystem.Wait(ModelManager_1.ModelManager.ShipTogetherModel
                            .MotorSharingRideBlackScreenQuit * MathUtils_1.MathUtils.SecondToMillisecond)
                }, this.OnClickPhotoBtn = () => {
                    ControllerHolder_1.ControllerHolder.PhotographController.ScreenShot({
                        ScreenShot: !0,
                        PrepareFullScreenShot: !1,
                        IsHiddenBattleView: !0,
                        HandBookPhotoData: void 0,
                        GachaData: void 0,
                        FragmentMemory: void 0,
                        RoleSkinData: void 0
                    })
                }, this.E7m = (e, t) => !!ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode() || e !==
                InputMappingsDefine_1.actionMappings.地图, this.I7m = (e, t) => {
                    0 !== t && ControllerHolder_1.ControllerHolder.AutoPilotController.ExitAutoPilot(
                        "ExitAutoPilotByInput")
                }, this.n0f = e => {
                    ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode() || (this.nBf(e.Progress), this
                        .RootItem?.SetAlpha(1 - e.Progress), ModelManager_1.ModelManager.BattleUiModel
                        .SetBattleUiAlpha(1 - e.Progress))
                }, this.a0f = e => {
                    this.h0f(e)
                }, this.$Ge = (e, t) => {
                    "MotorcycleTogetherView" === e && (ModelManager_1.ModelManager.MovieModeModel?.UnFreezeUi(
                        "EnterRideShareMode"), this.UpdateRideShareProgress(0))
                }
    }
    set B7m(e) {
        this.Xkf !== e && (this.Xkf = e, this.k7m(), e) && EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnGuideTriggerEvent, "ShowAutoPilotMovieBtn")
    }
    get B7m() {
        return this.Xkf
    }
    set zgf(e) {
        this.Zgf !== e && (this.Zgf = e, this.Jkf())
    }
    get zgf() {
        return this.Zgf
    }
    async OnBeforeStartAsync() {
        this.eeg = new AutoPilotStateView_1.AutoPilotStateView, await this.eeg.CreateByResourceIdAsync(
            "UiItem_MotorAutoCruise", this.RootItem), this.AddChild(this.eeg)
    }
    OnStart() {
        this.v0t(), this.InitUi(), this.RefreshUiVisible(), this.Ore()
    }
    InitUi() {
        this.l0f(), this.A7m(), this.D7m(), this.U7m(), this.x7m(), EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.OnAutoPilotTrackMarkVisibleChanged, !0)
    }
    Ore() {
        InputManager_1.InputManager.RegisterLockShortcutKeyReason("AutoPilotView", this.E7m), ModelManager_1
            .ModelManager.AutoPilotModel.IsAllowExitByMove && (ControllerHolder_1.ControllerHolder
                .InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.MotorMoveForward, this
                    .I7m), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(
                    InputMappingsDefine_1.axisMappings.MotorMoveRight, this.I7m)), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.MovieModeAspectOffsetUpdate, this.n0f), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.MovieModeHideUiChange, this.a0f), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.CloseView, this.$Ge), InputExtraShowCursorCenter_1
            .InputExtraShowCursorCenter.RegisterExtraRefreshData("AutoPilotView", this)
    }
    kre() {
        InputManager_1.InputManager.RemoveLockShortcutKeyReason("AutoPilotView"), ModelManager_1.ModelManager
            .AutoPilotModel.IsAllowExitByMove && (ControllerHolder_1.ControllerHolder.InputDistributeController
                .UnBindAxis(InputMappingsDefine_1.axisMappings.MotorMoveForward, this.I7m), ControllerHolder_1
                .ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings
                    .MotorMoveRight, this.I7m)), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .MovieModeAspectOffsetUpdate, this.n0f), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.MovieModeHideUiChange, this.a0f), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.CloseView, this.$Ge), InputExtraShowCursorCenter_1.InputExtraShowCursorCenter
            .UnRegisterExtraRefreshData("AutoPilotView")
    }
    l0f() {
        this.vKt = this.GetButton(this.GetSkipBtnCompId()), this.vKt && (ModelManager_1.ModelManager
            .AutoPilotModel.GetIsCanShowSkipBtn() ? this.vKt.OnClickCallBack.Bind(this.$Ht) : this.vKt
            .RootUIComp.SetUIActive(!1))
    }
    U7m() {
        this.s7m = this.GetButton(this.GetRideShareBtnCompId()), this.s7m?.OnPointDownCallBack.Bind(this.rBf),
            this.s7m?.OnPointUpCallBack.Bind(this.oBf), this.s7m?.OnPointExitCallBack.Bind(this.oBf), this.Zxf =
            CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotMovieModeRideShareLongPressTime") ??
            1, this.Zxf *= CommonDefine_1.MILLIONSECOND_PER_SECOND
    }
    A7m() {
        this.a7m = this.GetButton(this.GetExitBtnCompId()), this.a7m && this.a7m.OnClickCallBack.Bind(this.DSi)
    }
    D7m() {
        this.o7m = this.GetButton(this.GetMovieBtnCompId()), this.o7m?.OnPointDownCallBack.Bind(this.p7m), this
            .o7m?.OnPointUpCallBack.Bind(this.v7m), this.o7m?.OnPointExitCallBack.Bind(this.v7m), this.i7m =
            this.GetTexture(this.GetMovieBtnProgressCompId()), this.nBf(0), this.eBf = CommonParamById_1
            .configCommonParamById.GetIntConfig("EnterMovieModeTimeThreshold") ?? 1, this.tBf =
            CommonParamById_1.configCommonParamById.GetIntConfig("ExitMovieModeTimeThreshold") ?? 1
    }
    x7m() {
        this.PhotoBtn = this.GetButton(this.GetPhotoBtnCompId()), this.PhotoBtn?.OnClickCallBack.Bind(this
            .OnClickPhotoBtn)
    }
    v0t() {
        this.sKe = TickSystem_1.TickSystem.Add(this.J_, "AutoPilotView", 0, !0, void 0, !0)
            .Id
    }
    OnBeforeShow() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this.sKe), this
            .UpdateRideShareProgress(0)
    }
    OnAfterHide() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.sKe)
    }
    async tkf() {
        ModelManager_1.ModelManager.AutoPilotModel?.GetIsInMovieMode() ? await this.ExitMovieMode() :
            ControllerHolder_1.ControllerHolder.AutoPilotController.ExitAutoPilot("OnClickExitBtn")
    }
    o0f() {
        ControllerHolder_1.ControllerHolder.MovieModeController.ResetMovieModeHideUi(!0), ModelManager_1
            .ModelManager.MovieModeModel?.FreezeUi("EnterRideShareMode"), ModelManager_1.ModelManager
            .ShipTogetherModel.IsInMovieRideSharingMode ? this.u0f() : this.c0f()
    }
    async c0f() {
        await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(0, 3,
                "AutoPilotView_OpenRideShareViewWithRequest", ModelManager_1.ModelManager.ShipTogetherModel
                ?.MotorSharingRideBlackScreenLoad), await this.m0f(), await this.d0f(), await ControllerHolder_1
            .ControllerHolder.LevelLoadingController.WaitCloseLoading(0,
                "AutoPilotView_OpenRideShareViewWithRequest"), this.L_g()
    }
    async u0f() {
        ControllerHolder_1.ControllerHolder.MovieModeController.IsPlayingSpecialMovieCamera(ModelManager_1
                .ModelManager.ShipTogetherModel.MotorSharingMovieCameraConfig) || (await ControllerHolder_1
                .ControllerHolder.LevelLoadingController.WaitOpenLoading(0, 3,
                    "AutoPilotView_OpenRideShareView", ModelManager_1.ModelManager.ShipTogetherModel
                    ?.MotorSharingRideBlackScreenLoad), await this.d0f(), await ControllerHolder_1
                .ControllerHolder.LevelLoadingController.WaitCloseLoading(0, "AutoPilotView_OpenRideShareView")
                ), this.L_g()
    }
    L_g() {
        UiManager_1.UiManager.OpenView("MotorcycleTogetherView", void 0, e => {
            e || (ModelManager_1.ModelManager.MovieModeModel?.UnFreezeUi("EnterRideShareMode"), this
                .UpdateRideShareProgress(0))
        })
    }
    async d0f() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "播放共乘镜头（开始）"), await ControllerHolder_1
            .ControllerHolder.MovieModeController.PlaySpecialMovieCamera(ModelManager_1.ModelManager
                .ShipTogetherModel.MotorSharingMovieCameraConfig), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "AutoPilot", 87, "播放共乘镜头（结束）")
    }
    async m0f() {
        ModelManager_1.ModelManager.ShipTogetherModel?.RiderSharingState && (ModelManager_1.ModelManager
                .AutoPilotModel.EnterRideSharePromise = new CustomPromise_1.CustomPromise, EventSystem_1
                .EventSystem.Emit(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeRequest, !0, !1),
                await ModelManager_1.ModelManager.AutoPilotModel.EnterRideSharePromise.Promise) &&
            await TimerSystem_1.GameplayTimerSystem.Wait(ModelManager_1.ModelManager.ShipTogetherModel
                .MotorSharingRideBlackScreenQuit * MathUtils_1.MathUtils.SecondToMillisecond)
    }
    EnterMovieMode() {
        var e = MathUtils_1.MathUtils.GetRandomItem(ModelManager_1.ModelManager.AutoPilotModel
            .MovieModeCameraRowNameArray);
        e ? (e = {
            BlendTime: this.eBf,
            MovieCameraConfig: {
                MovieCameraType: {
                    Type: "Common",
                    RowName: e
                }
            },
            Parent: this,
            UiLayer: UiLayerType_1.ELayerType.Pop,
            AdaptUiLayers: [UiLayerType_1.ELayerType.Normal],
            IsIgnoreUiLayerVisible: !0,
            IsNeedMovieModeUi: !0
        }, ControllerHolder_1.ControllerHolder.MovieModeController.EnterMovieMode(e, e => {
            e && (ModelManager_1.ModelManager.BattleUiModel?.SetBattleUiAlpha(1), ModelManager_1
                .ModelManager.BattleUiModel?.ChildViewData?.SetChildrenVisible(17, [4, 41], !1),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnAutoPilotTrackMarkVisibleChanged, !1), ModelManager_1.ModelManager
                .AutoPilotModel?.SetIsInMovieMode(!0), this.RefreshUiByIsInMovieMode(),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCursor))
        })) : Log_1.Log.CheckError() && Log_1.Log.Error("AutoPilot", 87, "EnterMovieMode: rowName is null")
    }
    async ExitMovieMode(e) {
        e = {
            BlendTime: e ?? this.tBf,
            BlackFadeInTime: this.tBf
        };
        e.AfterBlackFadeInCallbackAsync = this.tHf, await ControllerHolder_1.ControllerHolder
            .MovieModeController.ExitMovieMode(e, e => {
                e && (this.nBf(0), ModelManager_1.ModelManager.BattleUiModel?.ChildViewData
                    ?.SetChildrenVisible(17, [4, 38, 41], !0), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnAutoPilotTrackMarkVisibleChanged, !0), ModelManager_1
                    .ModelManager.AutoPilotModel?.SetIsInMovieMode(!1), this.RefreshUiByIsInMovieMode(),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCursor))
            })
    }
    zkf() {
        if (ModelManager_1.ModelManager.AutoPilotModel.GetAutoPilotTime() < ModelManager_1.ModelManager
            .AutoPilotModel.GetEnterMovieModeTimeThreshold()) this.B7m = !1;
        else {
            var e = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
            if (e) {
                var t = ModelManager_1.ModelManager.AutoPilotModel.GetEnterMovieModeDistanceThreshold();
                if (e.GetDistSquaredPlayerToEndPoint() < t) return void(this.B7m = !1)
            }
            this.B7m = !0
        }
    }
    Ykf() {
        ModelManager_1.ModelManager.AutoPilotModel.GetAutoPilotTime() < ModelManager_1.ModelManager
            .AutoPilotModel.GetCanSkipTimeThreshold() && (this.zgf = !1);
        var e, t = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        t && (e = ModelManager_1.ModelManager.AutoPilotModel.GetCanSkipDistanceThreshold(), t
            .GetDistSquaredPlayerToEndPoint() < e) && (this.zgf = !1), this.zgf = !0
    }
    k7m() {
        var e = ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode();
        this.o7m?.RootUIComp?.SetUIActive(this.B7m && !e)
    }
    Jkf() {
        this.vKt?.RootUIComp?.SetUIActive(!this.IsMovieModeHideUi && this.zgf)
    }
    G7m() {
        this.a7m?.RootUIComp?.SetUIActive(!this.IsMovieModeHideUi)
    }
    RefreshPhotoBtnVisible() {
        this.PhotoBtn?.RootUIComp?.SetUIActive(!this.IsMovieModeHideUi)
    }
    g0f() {
        var e = ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode() && !this.IsMovieModeHideUi;
        this.s7m?.RootUIComp?.SetUIActive(e)
    }
    teg() {
        var e = ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode();
        this.eeg?.SetUiActive(!e)
    }
    RefreshUiVisible() {
        this.g0f(), this.k7m(), this.Jkf(), this.G7m(), this.RefreshPhotoBtnVisible()
    }
    RefreshUiByIsMovieModeHideUi() {
        this.Jkf(), this.G7m(), this.RefreshPhotoBtnVisible(), this.g0f()
    }
    RefreshUiByIsInMovieMode() {
        this.k7m(), this.g0f(), this.teg()
    }
    async h0f(e) {
        var t;
        this.IsMovieModeHideUi === e && ModelManager_1.ModelManager.AutoPilotModel?.GetIsInMovieMode() || (this
            .IsMovieModeHideUi = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCursor),
            ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildrenVisible(17, [38], !e), t =
            this.RootItem?.GetAlpha() ?? 0, e ? (0 < t && (this.RootItem?.PlayUIItemAlphaTween(1, 0,
                    AutoPilotDefine_1.MOVIEMODE_UIVISIBLE_ANIM_TIME), await TimerSystem_1
                .GameplayTimerSystem.Wait(AutoPilotDefine_1.MOVIEMODE_UIVISIBLE_ANIM_TIME * MathUtils_1
                    .MathUtils.SecondToMillisecond)), this.RefreshUiByIsMovieModeHideUi()) : (this
                .RefreshUiByIsMovieModeHideUi(), this.RootItem?.PlayUIItemAlphaTween(0, 1, AutoPilotDefine_1
                    .MOVIEMODE_UIVISIBLE_ANIM_TIME)))
    }
    aBf(e) {
        if (ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode() && !this.IsMovieModeHideUi)
            if (this.Jxf >= this.Zxf) ModelManager_1.ModelManager.ShipTogetherModel
                .CanEnterMotorcycleMovieRideSharingMode(!0) && this.o0f(), this.Jxf = 0, this.zxf = !1, this
                .UpdateRideShareProgress(0);
            else {
                if (this.zxf) this.Jxf = Math.min(this.Jxf + e, this.Zxf);
                else {
                    if (!(0 < this.Jxf)) return;
                    this.Jxf = Math.max(this.Jxf - e, 0)
                }
                e = this.Jxf / this.Zxf;
                this.UpdateRideShareProgress(e)
            }
    }
    UpdateRideShareProgress(e) {
        ModelManager_1.ModelManager.AutoPilotModel.RideShareBtnProgress = e
    }
    nBf(e) {
        this.i7m?.SetFillAmount(e)
    }
    IsShowCursor() {
        return 0 < ModelManager_1.ModelManager.InputDistributeModel.GetNotAllowFightInputViewNameSet()
            .size || ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode() && !this.IsMovieModeHideUi
    }
    S0t() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe =
            TickSystem_1.TickSystem.InvalidId)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.BattleUiModel.SetBattleUiAlpha(1), ModelManager_1.ModelManager
            .MovieModeModel?.UnFreezeUi("EnterRideShareMode"), this.S0t(), this.kre()
    }
}
exports.AutoPilotView = AutoPilotView;
//# sourceMappingURL=AutoPilotView.js.map
