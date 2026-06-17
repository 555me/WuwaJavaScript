"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonQteNoIconSingleClickView = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    UiManager_1 = require("../../../Ui/UiManager"),
    CombineKeyItem_1 = require("../../BattleUi/Views/KeyItem/CombineKeyItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    CommonQteSingleClickContext_1 = require("../CommonQte/CommonQteSingleClickContext"),
    CommonQteViewBase_1 = require("./CommonQteViewBase"),
    LOOP_ANIM_START_OFFSET = 1.167,
    LOOP_SEQUENCE = "Loop2";
class CommonQteNoIconSingleClickView extends CommonQteViewBase_1.CommonQteViewBase {
    constructor() {
        super(...arguments), this.Qtt = void 0, this.xfc = void 0, this.OOi = void 0, this.d5l = void 0, this
            .DOt = void 0, this.NUi = void 0, this.Tyr = void 0, this.SPe = void 0, this.lMc = void 0, this
            .$xt = t => {
                "StartHaste" === t ? this.IsQteEnd || (this.SPe?.PlayLevelSequenceByName(LOOP_SEQUENCE), !this
                        .IsQtePause && 0 < this.LoopDuration ? this.FOi(LOOP_SEQUENCE, 1 / this.LoopDuration) :
                        this.FOi(LOOP_SEQUENCE, 0), this.IsMobile || this.xfc?.SetUIActive(!0), this
                        .IsQteStart = !0, this.IsQteInteractive = !0) : "Success" !== t && "Fail" !== t ||
                    UiManager_1.UiManager.CloseView("CommonQteNoIconView")
            }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.IsMobile ? this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UITexture]
        ] : this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UIButtonComponent],
            [5, UE.UIItem],
            [6, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        var t;
        !this.IsMobile && (this.Qtt = new CombineKeyItem_1.CombineKeyItem, t = this.GetItem(2)) && await this
            .Qtt?.CreateByActorAsync(t.GetOwner())
    }
    OnStart() {
        super.OnStart(), this.IsMobile ? (this.OOi = this.GetItem(0), this.d5l = this.GetButton(1), this.DOt =
                this.GetSprite(2), this.NUi = this.GetItem(3), this.Tyr = this.GetTexture(4)) : (this.OOi = this
                .GetItem(0), this.d5l = this.GetButton(4), this.DOt = this.GetSprite(3), this.xfc = this
                .GetItem(1), this.xfc?.SetUIActive(!1), this.NUi = this.GetItem(5), this.Tyr = this.GetTexture(
                    6)), this.d5l?.OnPointDownCallBack.Bind(() => {
                this.OnInputCallback(this.QteAction, 0)
            }), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.OOi), this.SPe
            .BindSequenceCloseEvent(this.$xt), this.lMc = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .NUi), this.OOi?.SetUIActive(!1), this.DOt?.SetUIActive(!1)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy(), this.d5l?.OnPointDownCallBack.Unbind(), this.SPe?.Clear(), this.lMc?.Clear()
    }
    IsContextMatched(t) {
        return t instanceof CommonQteSingleClickContext_1.CommonQteSingleClickContext
    }
    OnRefreshActionUi(t) {
        this.Qtt?.RefreshAction(t), this.Qtt?.Show()
    }
    TryApplyQteIcon() {}
    OnPlayQteStart() {
        this.OOi?.SetUIActive(!0), this.SPe?.PlayLevelSequenceByName("StartHaste"), this.IsShowBorder && (this
            .NUi?.SetUIActive(!0), this.lMc?.PlayLevelSequenceByName("Start"))
    }
    OnInputPress() {
        this.CommonQteContext?.IsResponsible() && this.CommonQteContext.Response()
    }
    OnHandleQteEnd() {
        this.IsMobile || this.xfc?.SetUIActive(!1), this.SPe?.StopCurrentSequence(), this.CommonQteContext
            ?.IsSuccess() ? this.SPe?.PlayLevelSequenceByName("Success") : this.SPe?.PlayLevelSequenceByName(
                "Fail"), this.IsShowBorder && (this.lMc?.StopCurrentSequence(), this.lMc
                ?.PlayLevelSequenceByName("Close"))
    }
    FOi(t, i) {
        this.OOi.GetOwner()
            .GetSequencePlayerByKey(t)
            ?.SequencePlayer?.SetPlayRate(i)
    }
    KY1() {
        var t, i = this.OOi.GetOwner();
        0 < this.LoopDuration && (t = (this.CommonQteContext?.GetRemainingTime() ?? 0) * TimeUtil_1.TimeUtil
            .Millisecond, i.GetSequencePlayerByKey(LOOP_SEQUENCE)
            ?.SequencePlayer?.JumpToSeconds(LOOP_ANIM_START_OFFSET + 1 - t / this.LoopDuration))
    }
    OnQtePause() {
        super.OnQtePause(), this.IsQtePlayStart && !this.IsQteStart ? this.FOi("StartHaste", 0) : this
            .IsQteStart && this.FOi(LOOP_SEQUENCE, 0)
    }
    OnQteResume() {
        super.OnQteResume(), this.IsQtePlayStart && (this.IsQteStart ? 0 < this.LoopDuration ? (this.KY1(), this
            .FOi(LOOP_SEQUENCE, 1 / this.LoopDuration)) : this.FOi(LOOP_SEQUENCE, 0) : this.FOi(
            "StartHaste", 1))
    }
    OnTickQteView(t) {
        let i = 1;
        var s;
        0 < this.LoopDuration && (s = (this.CommonQteContext?.GetRemainingTime() ?? 0) * TimeUtil_1.TimeUtil
            .Millisecond, i = s / this.LoopDuration), this.Tyr?.SetFillAmount(i)
    }
    RefreshUiOffset() {
        var t;
        this.CommonQteContext && (t = this.CommonQteContext.GetUiConfig()) && (t = t.UIConfig, this.OOi
            .SetAnchorAlign(t.AnchorHAlign, t.AnchorVAlign), this.OOi.SetAnchorOffset(t.AnchorOffset))
    }
}
exports.CommonQteNoIconSingleClickView = CommonQteNoIconSingleClickView;
//# sourceMappingURL=CommonQteNoIconSingleClickView.js.map
