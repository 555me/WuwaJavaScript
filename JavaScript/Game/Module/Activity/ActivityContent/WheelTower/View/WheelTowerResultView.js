"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerResultView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    WheelTowerResultBossList_1 = require("../Component/Result/WheelTowerResultBossList"),
    WheelTowerResultRoundItem_1 = require("../Component/Result/WheelTowerResultRoundItem"),
    WheelTowerResultScoreList_1 = require("../Component/Result/WheelTowerResultScoreList");
class WheelTowerResultView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.zz = void 0, this.Zrf = void 0, this.Crf = void 0, this.crf = void 0, this
            .Pe = void 0, this.Hea = void 0, this.GV_ = void 0, this.H8f = void 0, this.FV_ = void 0, this.bl =
            e => {
                "EnterS" === e && (this.Zrf?.Refresh(this.Pe.EndlessMode, this.Pe.CurrentRound, this.Pe
                        .TotalRound), this.Crf?.Refresh(this.Pe.TotalScore, this.Pe.CurrentScore), this.crf
                    ?.Refresh(this.Pe.BossInfoList))
            }, this.eof = () => {
                this.sQl(this.Pe?.LeftButtonData)
            }, this.tof = () => {
                this.sQl(this.Pe?.CenterButtonData)
            }, this.iof = () => {
                this.sQl(this.Pe?.RightButtonData)
            }, this.sQl = e => {
                var t;
                e?.ConfirmBoxId ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(e.ConfirmBoxId))
                    .FunctionMap.set(2, () => {
                        e.OnClick(), this.CloseMe()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : (e
                    ?.OnClick(), this.CloseMe())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UINiagara],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.Pe = this.OpenParam;
        var e = [];
        e.push(this.j8f()), this.GV_ = new ButtonItem_1.ButtonItem, e.push(this.GV_.CreateThenShowByActorAsync(
            this.GetItem(4)
            .GetOwner())), this.H8f = new ButtonItem_1.ButtonItem, e.push(this.H8f
            .CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())), this.FV_ = new ButtonItem_1.ButtonItem, e.push(this.FV_
            .CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Hea.PlaySequencePurely(
            "Success"), this.ZGe(), this.$8f()
    }
    $8f() {
        var e = this.Pe?.ShowEndlessUnlockTips ?? !1;
        this.GetItem(7)
            ?.SetUIActive(e)
    }
    ZGe() {
        this.Pe?.LeftButtonData && this.GV_?.SetShowText(this.Pe.LeftButtonData.Name), this.Pe
            ?.CenterButtonData && this.H8f?.SetShowText(this.Pe.CenterButtonData.Name), this.Pe
            ?.RightButtonData && this.FV_?.SetShowText(this.Pe.RightButtonData.Name), this.GV_?.SetUiActive(
                void 0 !== this.Pe?.LeftButtonData), this.H8f?.SetUiActive(void 0 !== this.Pe
            ?.CenterButtonData), this.FV_?.SetUiActive(void 0 !== this.Pe?.RightButtonData), this.GV_
            ?.SetFunction(this.eof), this.H8f?.SetFunction(this.tof), this.FV_?.SetFunction(this.iof)
    }
    OnBeforeDestroy() {
        this.Hea?.Clear()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.bl)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.bl)
    }
    async j8f() {
        this.zz = this.GetScrollViewWithScrollbar(3)
            .GetContent()
            .GetUIItem(), this.Zrf = new WheelTowerResultRoundItem_1.WheelTowerResultRoundItem, this.Crf =
            new WheelTowerResultScoreList_1.WheelTowerResultScoreList, this.crf = new WheelTowerResultBossList_1
            .WheelTowerResultBossList, await this.Zrf.CreateByResourceIdAsync("UiItem_WheelTowerRoundDescInfo",
                this.zz), await this.Crf.CreateByResourceIdAsync("UiItem_WheelTowerScoreList", this.zz),
            await this.crf.CreateByResourceIdAsync("UiItem_WheelTowerBossRushGrid", this.zz)
    }
}
exports.WheelTowerResultView = WheelTowerResultView;
//# sourceMappingURL=WheelTowerResultView.js.map
