"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsEliminationMatchPanel = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../../Ui/Base/UiViewSequence"),
    RacingBetsAdvanceItem_1 = require("./RacingBetsAdvanceItem"),
    RacingBetsMatchItem_1 = require("./RacingBetsMatchItem"),
    GROUP_MATCH_NUM = 7,
    ADVANCED_INDEX = 5,
    FAILURE_INDEX1 = 2,
    FAILURE_INDEX2 = 4;
class RacingBetsEliminationMatchPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.UiLevelSequence = void 0, this.vap = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIScrollViewWithScrollbarComponent],
            [14, UE.UIItem],
            [15, UE.UIItem]
        ]
    }
    OnBeforeCreate() {
        this.UiLevelSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiLevelSequence)
    }
    async OnBeforeStartAsync() {
        this.qPu();
        var t = [],
            a = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()
            .GetCurLegMatchData()
            ?.Id ?? 0,
            i = ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigById(2)
            .GroupMatchList;
        let n = 0,
            s = 5;
        for (let e = 0; e < GROUP_MATCH_NUM; e++) {
            var r, o, c = 5 + e;
            e === ADVANCED_INDEX ? (r = new RacingBetsAdvanceItem_1.RacingBetsAdvanceItem, this.vap.push(r), r
                .MatchTableType = 2, t.push(r.CreateThenShowByResourceIdAsync("PnlRaceTableItemB", this
                    .GetItem(c)))) : (r = new RacingBetsMatchItem_1.RacingBetsMatchItem, o = (this.vap.push(
                    r), i[n]), r.SetMatchId(o), ConfigManager_1.ConfigManager.RacingBetsConfig
                .GetRacingBetsGroupMatch(o)
                .LegMatches.includes(a) && (s = c), n++, e === GROUP_MATCH_NUM - 1 && (r.MatchType = 2),
                e !== FAILURE_INDEX1 && e !== FAILURE_INDEX2 || (r.MatchType = 1), t.push(r
                    .CreateThenShowByResourceIdAsync("PnlRaceTableItemA", this.GetItem(c))))
        }
        await Promise.all(t), this.GetItem(14)
            .SetUIActive(!1), this.GetItem(15)
            .SetUIActive(!1), this.GetScrollViewWithScrollbar(12)
            ?.ScrollToRightLater(this.GetItem(s))
    }
    async OnBeforeShowAsyncImplement() {
        this.ResetItemAlpha(), await this.PlayAnim()
    }
    qPu() {
        var t = ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigById(2)
            .GroupMatchList;
        for (let e = 0; e < t.length - 1; e++) {
            var a = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsGroupMatchData(t[e]),
                i = 0 + e;
            this.GetItem(i)
                ?.SetUIActive(a.IsGroupMatchFinished())
        }
    }
    async PlayAnim() {
        this.UiLevelSequence?.PlaySequence("Start");
        for (const e of this.vap) e.PlayAnim(), await TimerSystem_1.GameplayTimerSystem.Wait(20)
    }
    ResetItemAlpha() {
        for (const e of this.vap) e.GetRootItem()
            .Alpha = 0
    }
}
exports.RacingBetsEliminationMatchPanel = RacingBetsEliminationMatchPanel;
//# sourceMappingURL=RacingBetsEliminationMatchPanel.js.map
