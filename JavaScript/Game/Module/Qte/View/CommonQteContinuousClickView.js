"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteContinuousClickView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    CommonQteContinuousClickContext_1 = require("../CommonQte/CommonQteContinuousClickContext"),
    CommonQteViewBase_1 = require("./CommonQteViewBase");
class CommonQteContinuousClickView extends CommonQteViewBase_1.CommonQteViewBase {
    constructor() {
        super(...arguments), this.OOi = void 0, this.d5l = void 0, this.DOt = void 0, this.NUi = void 0, this
            .wOi = void 0, this.aS1 = void 0, this.Sq1 = void 0, this.SPe = void 0, this.lMc = void 0, this
            .hS1 = !1, this.lS1 = !1, this._S1 = 0, this.cS1 = 0, this.uS1 = -1, this.$80 = !1, this.mS1 = "",
            this.ka0 = !1, this.$xt = t => {
                "Start" === t || "StartHaste" === t ? this.IsQteEnd || (this.hS1 && (this.SPe
                            ?.PlayLevelSequenceByName("Loop"), !this.IsQtePause && 0 < this.LoopDuration ? this
                            .FOi("Loop", 1 / this.LoopDuration) : this.FOi("Loop", 0)), this.lS1 && (this.SPe
                            ?.PlayLevelSequenceByName("Charge"), this.gS1("Charge", !1), this.CommonQteContext
                            ) && (this.cS1 = this.CommonQteContext.CurrentEnergyPercent / 100, this._S1 = this
                            .cS1, this.CS1("Charge", this._S1)), this.IsQteStart = !0, this.IsQteInteractive = !
                        0, this.CommonQteContext?.StartComboTiming()) : "Success" !== t && "Fail" !== t ||
                    UiManager_1.UiManager.CloseView("CommonQteContinuousClickView")
            }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.IsMobile ? this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem]
        ] : this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t;
        !this.IsMobile && (this.Sq1 = new InputMultiKeyItem_1.InputMultiKeyItem, t = this.GetItem(7)) &&
            await this.Sq1?.CreateByActorAsync(t.GetOwner())
    }
    OnStart() {
        super.OnStart(), this.IsMobile, this.OOi = this.GetItem(0), this.d5l = this.GetButton(1), this.DOt =
            this.GetSprite(2), this.NUi = this.GetItem(3), this.wOi = this.GetItem(4), this.aS1 = this.GetText(
                5), this.d5l?.OnPointDownCallBack.Bind(() => {
                this.OnInputCallback(this.QteAction, 0)
            }), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.OOi), this.SPe
            .BindSequenceCloseEvent(this.$xt), this.lMc = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .NUi), this.OOi?.SetUIActive(!1)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.d5l?.OnPointDownCallBack.Unbind(), this.SPe?.Clear(), this.lMc?.Clear()
    }
    IsContextMatched(t) {
        return t instanceof CommonQteContinuousClickContext_1.CommonQteContinuousClickContext
    }
    OnRefreshActionUi(t) {
        this.IsMobile || (this.Sq1?.RefreshByActionOrAxis({
            ActionOrAxisName: t
        }), this.Sq1?.Show())
    }
    TryApplyQteUiConfig(t) {
        this.hS1 = !1, this.lS1 = !0, this.ka0 = !1;
        t && (this.ka0 = 2 === t.ViewType, this.$80 = t.IsShowTip, this.mS1 = t.UIConfig.TextId, 0 < t
                .PerformInterpSpeedForEnergyPercent ? this.uS1 = t.PerformInterpSpeedForEnergyPercent / 100 /
                TimeUtil_1.TimeUtil.InverseMillisecond : this.uS1 = -1, t.HideProgressBar) && this.GetItem(6)
            .SetUIActive(!1)
    }
    OnRefreshIcon(t) {
        this.DOt?.SetSprite(t, !1), this.DOt?.SetUIActive(!0)
    }
    OnPlayQteStart() {
        this.OOi?.SetUIActive(!0), this.pS1(this.ka0 ? "StartHaste" : "Start"), this.IsShowBorder && (this.NUi
            ?.SetUIActive(!0), this.lMc?.PlayLevelSequenceByName("Start")), this.mS1 ? (LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.aS1, this.mS1), this.wOi?.SetUIActive(!0)) : this.wOi?.SetUIActive(!1)
    }
    pS1(t) {
        var i = (this.SPe?.GetSequencePlayContext(t)
                ?.PlayInfo)
            ?.LevelSequence.AssetPathName;
        i && !FNameUtil_1.FNameUtil.IsNothing(i) && i.toString()
            .length ? this.SPe?.PlayLevelSequenceByName(t) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "CommonQte", 39, "Qte缺少生命周期Sequence", ["SequenceName", t], ["QteId", this.CommonQteContext
                    ?.QteId
                ]), TimerSystem_1.TimerSystem.Next(() => {
                this.SPe && this.$xt?.(t)
            }))
    }
    hOp(t) {
        var i = (this.SPe?.GetSequencePlayContext(t)
                ?.PlayInfo)
            ?.LevelSequence.AssetPathName;
        i && !FNameUtil_1.FNameUtil.IsNothing(i) && i.toString()
            .length && this.SPe?.StopSequenceByKey(t)
    }
    OnBindAction() {
        var t;
        Info_1.Info.IsInKeyBoard() && (t = ConfigManager_1.ConfigManager.InputSettingsConfig
                .GetActionMappingConfigByActionName(this.QteAction)) && t.PcKeys.includes("LeftMouseButton") &&
            this.d5l?.OnPointDownCallBack.Unbind()
    }
    OnInputPress() {
        this.$80 && this.wOi?.SetUIActive(!1), this.CommonQteContext?.IsResponsible() && (this.lS1 && (this
                ._S1 = this.cS1, this.CS1("Charge", this._S1)), this.SPe?.PlayLevelSequenceByName("Press"),
            this.CommonQteContext.Response())
    }
    OnHandleQteEnd() {
        this.CommonQteContext && this.lS1 && (this.cS1 = this.CommonQteContext.CurrentEnergyPercent / 100, this
                ._S1 = this.cS1, this.CS1("Charge", this._S1)), this.SPe?.StopCurrentSequence(), this
            .CommonQteContext?.IsSuccess() ? this.pS1("Success") : this.pS1("Fail"), this.IsQteStart || this
            .hOp(this.ka0 ? "StartHaste" : "Start"), this.IsShowBorder && (this.lMc?.StopCurrentSequence(), this
                .lMc?.PlayLevelSequenceByName("Close"))
    }
    FOi(t, i) {
        this.OOi.GetOwner()
            .GetSequencePlayerByKey(t)
            ?.SequencePlayer?.SetPlayRate(i)
    }
    gS1(t, i) {
        t = this.OOi.GetOwner()
            .GetSequencePlayerByKey(t)
            ?.SequencePlayer;
        i ? t?.Play() : t?.Pause()
    }
    CS1(t, i) {
        var s, e, t = this.OOi.GetOwner()
            .GetSequencePlayerByKey(t)
            ?.SequencePlayer;
        t && (i = (e = (e = t.GetDuration()
                .Time)
            .FrameNumber.Value + e.SubFrame) * MathUtils_1.MathUtils.Clamp(i, 0, 1), e < 1 || e < i || (
            e = t.GetStartTime()
            .Time, s = t.GetEndTime()
            .Time, e = e.FrameNumber.Value + e.SubFrame, s = s.FrameNumber.Value + s.SubFrame, s = (i =
                MathUtils_1.MathUtils.Clamp(e + i, e, s)) - (e = Math.floor(i)), i = new UE.FrameTime(
                new UE.FrameNumber(e), s), e = new UE.MovieSceneSequencePlaybackParams(i, 0, "", 0, 0),
            t.SetPlaybackPosition(e)))
    }
    OnQtePause() {
        super.OnQtePause(), this.hS1 && this.FOi("Loop", 0)
    }
    OnQteResume() {
        super.OnQteResume(), this.hS1 && (0 < this.LoopDuration ? this.FOi("Loop", 1 / this.LoopDuration) : this
            .FOi("Loop", 0))
    }
    OnTick(t) {
        this.IsQteEnd || this.IsQtePause || (this.IsQteStart ? !this.CommonQteContext || this.CommonQteContext
            .IsInvalid() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("CommonQte", 67,
                    "Qte界面Context已无效, 强制关闭界面", ["State", this.CommonQteContext?.State]), this
            .HandleQteEnd()) : (this.CommonQteContext.UpdateTime(t), this.lS1 && (this.cS1 = this
                    .CommonQteContext.CurrentEnergyPercent / 100, 0 < this.uS1 ? this._S1 = MathUtils_1
                    .MathUtils.InterpConstantTo(this._S1, this.cS1, t, this.uS1) : this._S1 = this.cS1, this
                    .CS1("Charge", this._S1)), ModelManager_1.ModelManager.CommonQteModel?.IsRefreshMode &&
                this.RefreshUiOffset()) : this.CommonQteContext?.ProgressOnBegin && this.CommonQteContext
            .UpdateTime(t))
    }
    RefreshUiOffset() {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig, this.OOi
            .SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign), this.OOi.SetAnchorOffset(t.AnchorOffset))
    }
}
exports.CommonQteContinuousClickView = CommonQteContinuousClickView;
//# sourceMappingURL=CommonQteContinuousClickView.js.map
