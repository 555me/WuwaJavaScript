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
    InputExtraShowCursorCenter_1 = require("../../Ui/Input/InputExtraShowCursorCenter"),
    InputManager_1 = require("../../Ui/Input/InputManager"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    UiManager_1 = require("../../Ui/UiManager"),
    MovieModeUtil_1 = require("../MovieMode/MovieModeUtil"),
    AutoPilotDefine_1 = require("./AutoPilotDefine"),
    AutoPilotStateView_1 = require("./AutoPilotStateView");
class AutoPilotView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.x9f = void 0, this.sKe = TickSystem_1.TickSystem.InvalidId, this.z8m = void 0, this.vKt = void 0, this.Z8m = void 0, this.o6m = void 0, this.n6m = void 0, this.PhotoBtn = void 0, this.IsMovieModeHideUi = !1, this.UiItemOffsetConfig = [], this.GRf = !1, this.FRf = 0, this.NRf = 0, this.VRf = 0, this.HRf = 0, this._Pf = !1, this.vmf = !1, this.J_ = e => {
            ModelManager_1.ModelManager.AutoPilotModel?.GetIsCanShowSkipBtn() && this.uPf(), this.cPf(), this.XRf(e)
        }, this.$Ht = () => {
            this.HandleClickSkipBtn()
        }, this.DSi = () => {
            this.NLf()
        }, this.g6m = () => {
            this.EnterMovieMode()
        }, this.C6m = () => {
            ModelManager_1.ModelManager.AutoPilotModel?.GetIsInMovieMode() || this.ExitMovieMode()
        }, this.$Rf = () => {
            this.GRf = !0
        }, this.WRf = () => {
            this.GRf = !1
        }, this.gNf = async () => {
            ModelManager_1.ModelManager.ShipTogetherModel?.RiderSharingState && (ModelManager_1.ModelManager.AutoPilotModel.ExitMovieModeWithRideShareQuitPromise = new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeRequest, !1, !1), await ModelManager_1.ModelManager.AutoPilotModel.ExitMovieModeWithRideShareQuitPromise.Promise) && await TimerSystem_1.GameplayTimerSystem.Wait(ModelManager_1.ModelManager.ShipTogetherModel.MotorSharingRideBlackScreenQuit * MathUtils_1.MathUtils.SecondToMillisecond)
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
        }, this.S6m = (e, t) => !!ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode() || e !== InputMappingsDefine_1.actionMappings.地图, this.M6m = (e, t) => {
            0 !== t && ControllerHolder_1.ControllerHolder.AutoPilotController.ExitAutoPilot("ExitAutoPilotByInput")
        }, this.Tmf = e => {
            ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode() || (this.QRf(e.Progress), this.RootItem?.SetAlpha(1 - e.Progress), ModelManager_1.ModelManager.BattleUiModel.SetBattleUiAlpha(1 - e.Progress))
        }, this.Rmf = e => {
            this.wmf(e)
        }, this.Omf = (t, i) => {
            this.UiItemOffsetConfig.forEach(e => {
                MovieModeUtil_1.MovieModeUtil.ApplyAspectOffsetToUi(e, t, i)
            }), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "AutoPilotView:ApplyAspectOffset", ["isApply", t])
        }, this.$Ge = (e, t) => {
            "MotorcycleTogetherView" === e && (ModelManager_1.ModelManager.MovieModeModel?.UnFreezeUi("EnterRideShareMode"), this.UpdateRideShareProgress(0))
        }
    }
    set U6m(e) {
        this._Pf !== e && (this._Pf = e, this.x6m(), e) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "ShowAutoPilotMovieBtn")
    }
    get U6m() {
        return this._Pf
    }
    set Cmf(e) {
        this.vmf !== e && (this.vmf = e, this.dPf())
    }
    get Cmf() {
        return this.vmf
    }
    async OnBeforeStartAsync() {
        this.x9f = new AutoPilotStateView_1.AutoPilotStateView, await this.x9f.CreateThenShowByResourceIdAsync("UiItem_MotorAutoCruise", this.RootItem)
    }
    OnStart() {
        this.v0t(), this.InitUi(), this.InitUiItemAspectOffsetConfig(), this.RefreshUiVisible(), this.Ore()
    }
    InitUiItemAspectOffsetConfig() {}
    InitUi() {
        this.Lmf(), this.L6m(), this.P6m(), this.A6m(), this.D6m()
    }
    Ore() {
        InputManager_1.InputManager.RegisterLockShortcutKeyReason("AutoPilotView", this.S6m), ModelManager_1.ModelManager.AutoPilotModel.IsAllowExitByMove && (ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.MotorMoveForward, this.M6m), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAxis(InputMappingsDefine_1.axisMappings.MotorMoveRight, this.M6m)), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MovieModeAspectOffsetUpdate, this.Tmf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MovieModeHideUiChange, this.Rmf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MovieModeAspectOffsetApply, this.Omf), InputExtraShowCursorCenter_1.InputExtraShowCursorCenter.RegisterExtraRefreshData("AutoPilotView", this)
    }
    kre() {
        InputManager_1.InputManager.RemoveLockShortcutKeyReason("AutoPilotView"), ModelManager_1.ModelManager.AutoPilotModel.IsAllowExitByMove && (ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.MotorMoveForward, this.M6m), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAxis(InputMappingsDefine_1.axisMappings.MotorMoveRight, this.M6m)), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MovieModeAspectOffsetUpdate, this.Tmf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MovieModeHideUiChange, this.Rmf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MovieModeAspectOffsetApply, this.Omf), InputExtraShowCursorCenter_1.InputExtraShowCursorCenter.UnRegisterExtraRefreshData("AutoPilotView")
    }
    Lmf() {
        this.vKt = this.GetButton(this.GetSkipBtnCompId()), this.vKt && (ModelManager_1.ModelManager.AutoPilotModel.GetIsCanShowSkipBtn() ? this.vKt.OnClickCallBack.Bind(this.$Ht) : this.vKt.RootUIComp.SetUIActive(!1))
    }
    A6m() {
        this.o6m = this.GetButton(this.GetRideShareBtnCompId()), this.o6m?.OnPointDownCallBack.Bind(this.$Rf), this.o6m?.OnPointUpCallBack.Bind(this.WRf), this.o6m?.OnPointExitCallBack.Bind(this.WRf), this.NRf = CommonParamById_1.configCommonParamById.GetIntConfig("AutoPilotMovieModeRideShareLongPressTime") ?? 1, this.NRf *= CommonDefine_1.MILLIONSECOND_PER_SECOND
    }
    L6m() {
        this.n6m = this.GetButton(this.GetExitBtnCompId()), this.n6m && this.n6m.OnClickCallBack.Bind(this.DSi)
    }
    P6m() {
        this.Z8m = this.GetButton(this.GetMovieBtnCompId()), this.Z8m?.OnPointDownCallBack.Bind(this.g6m), this.Z8m?.OnPointUpCallBack.Bind(this.C6m), this.Z8m?.OnPointExitCallBack.Bind(this.C6m), this.z8m = this.GetTexture(this.GetMovieBtnProgressCompId()), this.QRf(0), this.VRf = CommonParamById_1.configCommonParamById.GetIntConfig("EnterMovieModeTimeThreshold") ?? 1, this.HRf = CommonParamById_1.configCommonParamById.GetIntConfig("ExitMovieModeTimeThreshold") ?? 1
    }
    D6m() {
        this.PhotoBtn = this.GetButton(this.GetPhotoBtnCompId()), this.PhotoBtn?.OnClickCallBack.Bind(this.OnClickPhotoBtn)
    }
    v0t() {
        this.sKe = TickSystem_1.TickSystem.Add(this.J_, "AutoPilotView", 0, !0, void 0, !0).Id
    }
    OnBeforeShow() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Resume(this.sKe), this.UpdateRideShareProgress(0)
    }
    OnAfterHide() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && TickSystem_1.TickSystem.Pause(this.sKe)
    }
    async NLf() {
        ModelManager_1.ModelManager.AutoPilotModel?.GetIsInMovieMode() ? await this.ExitMovieMode() : ControllerHolder_1.ControllerHolder.AutoPilotController.ExitAutoPilot("OnClickExitBtn")
    }
    Imf() {
        ControllerHolder_1.ControllerHolder.MovieModeController.ResetMovieModeHideUi(!0), ModelManager_1.ModelManager.MovieModeModel?.FreezeUi("EnterRideShareMode"), ModelManager_1.ModelManager.ShipTogetherModel.IsInMovieRideSharingMode ? this.Amf() : this.Dmf()
    }
    async Dmf() {
        await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(0, 3, ModelManager_1.ModelManager.ShipTogetherModel?.MotorSharingRideBlackScreenLoad), await this.xmf(), await this.Umf(), await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitCloseLoading(0), this.pXf()
    }
    async Amf() {
        ControllerHolder_1.ControllerHolder.MovieModeController.IsPlayingSpecialMovieCamera(ModelManager_1.ModelManager.ShipTogetherModel.MotorSharingMovieCameraConfig) || (await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(0, 3, ModelManager_1.ModelManager.ShipTogetherModel?.MotorSharingRideBlackScreenLoad), await this.Umf(), await ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitCloseLoading(0)), this.pXf()
    }
    pXf() {
        UiManager_1.UiManager.OpenView("MotorcycleTogetherView", void 0, e => {
            e || (ModelManager_1.ModelManager.MovieModeModel?.UnFreezeUi("EnterRideShareMode"), this.UpdateRideShareProgress(0))
        })
    }
    async Umf() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "播放共乘镜头（开始）"), await ControllerHolder_1.ControllerHolder.MovieModeController.PlaySpecialMovieCamera(ModelManager_1.ModelManager.ShipTogetherModel.MotorSharingMovieCameraConfig), Log_1.Log.CheckInfo() && Log_1.Log.Info("AutoPilot", 87, "播放共乘镜头（结束）")
    }
    async xmf() {
        ModelManager_1.ModelManager.ShipTogetherModel?.RiderSharingState && (ModelManager_1.ModelManager.AutoPilotModel.EnterRideSharePromise = new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeRequest, !0, !1), await ModelManager_1.ModelManager.AutoPilotModel.EnterRideSharePromise.Promise) && await TimerSystem_1.GameplayTimerSystem.Wait(ModelManager_1.ModelManager.ShipTogetherModel.MotorSharingRideBlackScreenQuit * MathUtils_1.MathUtils.SecondToMillisecond)
    }
    EnterMovieMode() {
        var e = {
                Type: "Common",
                RowName: ModelManager_1.ModelManager.AutoPilotModel.AutoPilotMovieCameraRowName,
                SpecElementIndex: ModelManager_1.ModelManager.AutoPilotModel?.AutoPilotMovieCameraInitialIndex
            },
            e = {
                BlendTime: this.VRf,
                MovieCameraConfig: {
                    MovieCameraType: e
                },
                Parent: this
            };
        ControllerHolder_1.ControllerHolder.MovieModeController.EnterMovieMode(e, e => {
            e && (ModelManager_1.ModelManager.BattleUiModel?.SetBattleUiAlpha(1), ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildrenVisible(15, [4, 17, 40], !1), ModelManager_1.ModelManager.AutoPilotModel?.SetIsInMovieMode(!0), this.RefreshUiByIsInMovieMode(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCursor))
        })
    }
    async ExitMovieMode(e) {
        e = {
            BlendTime: e ?? this.HRf,
            BlackFadeInTime: this.HRf
        };
        e.AfterBlackFadeInCallbackAsync = this.gNf, await ControllerHolder_1.ControllerHolder.MovieModeController.ExitMovieMode(e, e => {
            e && (this.QRf(0), ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildrenVisible(15, [4, 17, 37, 40], !0), ModelManager_1.ModelManager.AutoPilotModel?.SetIsInMovieMode(!1), this.RefreshUiByIsInMovieMode(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCursor))
        })
    }
    cPf() {
        if (ModelManager_1.ModelManager.AutoPilotModel.GetAutoPilotTime() < ModelManager_1.ModelManager.AutoPilotModel.GetEnterMovieModeTimeThreshold()) this.U6m = !1;
        else {
            var e = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
            if (e) {
                var t = ModelManager_1.ModelManager.AutoPilotModel.GetEnterMovieModeDistanceThreshold();
                if (e.GetDistSquaredPlayerToEndPoint() < t) return void(this.U6m = !1)
            }
            this.U6m = !0
        }
    }
    uPf() {
        ModelManager_1.ModelManager.AutoPilotModel.GetAutoPilotTime() < ModelManager_1.ModelManager.AutoPilotModel.GetCanSkipTimeThreshold() && (this.Cmf = !1);
        var e, t = ModelManager_1.ModelManager.AutoPilotModel?.GetFindPathResult();
        t && (e = ModelManager_1.ModelManager.AutoPilotModel.GetCanSkipDistanceThreshold(), t.GetDistSquaredPlayerToEndPoint() < e) && (this.Cmf = !1), this.Cmf = !0
    }
    x6m() {
        var e = ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode();
        this.Z8m?.RootUIComp?.SetUIActive(this.U6m && !e)
    }
    dPf() {
        this.vKt?.RootUIComp?.SetUIActive(!this.IsMovieModeHideUi && this.Cmf)
    }
    q6m() {
        this.n6m?.RootUIComp?.SetUIActive(!this.IsMovieModeHideUi)
    }
    RefreshPhotoBtnVisible() {
        this.PhotoBtn?.RootUIComp?.SetUIActive(!this.IsMovieModeHideUi)
    }
    kmf() {
        var e = ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode() && !this.IsMovieModeHideUi;
        this.o6m?.RootUIComp?.SetUIActive(e)
    }
    B9f() {
        var e = ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode();
        this.x9f?.SetUiActive(!e)
    }
    RefreshUiVisible() {
        this.kmf(), this.x6m(), this.dPf(), this.q6m(), this.RefreshPhotoBtnVisible()
    }
    RefreshUiByIsMovieModeHideUi() {
        this.dPf(), this.q6m(), this.RefreshPhotoBtnVisible(), this.kmf()
    }
    RefreshUiByIsInMovieMode() {
        this.x6m(), this.kmf(), this.B9f()
    }
    async wmf(e) {
        var t;
        this.IsMovieModeHideUi === e && ModelManager_1.ModelManager.AutoPilotModel?.GetIsInMovieMode() || (this.IsMovieModeHideUi = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCursor), ModelManager_1.ModelManager.BattleUiModel?.ChildViewData?.SetChildrenVisible(15, [37], !e), t = this.RootItem?.GetAlpha() ?? 0, e ? (0 < t && (this.RootItem?.PlayUIItemAlphaTween(1, 0, AutoPilotDefine_1.MOVIEMODE_UIVISIBLE_ANIM_TIME), await TimerSystem_1.GameplayTimerSystem.Wait(AutoPilotDefine_1.MOVIEMODE_UIVISIBLE_ANIM_TIME * MathUtils_1.MathUtils.SecondToMillisecond)), this.RefreshUiByIsMovieModeHideUi()) : (this.RefreshUiByIsMovieModeHideUi(), this.RootItem?.PlayUIItemAlphaTween(0, 1, AutoPilotDefine_1.MOVIEMODE_UIVISIBLE_ANIM_TIME)))
    }
    XRf(e) {
        if (ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode() && !this.IsMovieModeHideUi)
            if (this.FRf >= this.NRf) ModelManager_1.ModelManager.ShipTogetherModel.CanEnterMotorcycleMovieRideSharingMode(!0) && this.Imf(), this.FRf = 0, this.GRf = !1, this.UpdateRideShareProgress(0);
            else {
                if (this.GRf) this.FRf = Math.min(this.FRf + e, this.NRf);
                else {
                    if (!(0 < this.FRf)) return;
                    this.FRf = Math.max(this.FRf - e, 0)
                }
                e = this.FRf / this.NRf;
                this.UpdateRideShareProgress(e)
            }
    }
    UpdateRideShareProgress(e) {
        ModelManager_1.ModelManager.AutoPilotModel.RideShareBtnProgress = e
    }
    QRf(e) {
        this.z8m?.SetFillAmount(e)
    }
    IsShowCursor() {
        return 0 < ModelManager_1.ModelManager.InputDistributeModel.GetNotAllowFightInputViewNameSet().size || ModelManager_1.ModelManager.AutoPilotModel.GetIsInMovieMode() && !this.IsMovieModeHideUi
    }
    S0t() {
        this.sKe !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.sKe), this.sKe = TickSystem_1.TickSystem.InvalidId)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.BattleUiModel.SetBattleUiAlpha(1), ModelManager_1.ModelManager.MovieModeModel?.UnFreezeUi("EnterRideShareMode"), this.S0t(), this.kre()
    }
}
exports.AutoPilotView = AutoPilotView;
//# sourceMappingURL=AutoPilotView.js.map