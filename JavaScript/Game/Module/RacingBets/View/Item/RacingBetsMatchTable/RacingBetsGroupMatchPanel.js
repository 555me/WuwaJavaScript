"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsGroupMatchPanel = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../../Ui/Base/UiViewSequence"),
    RacingBetsAdvanceItem_1 = require("./RacingBetsAdvanceItem"),
    RacingBetsMatchItem_1 = require("./RacingBetsMatchItem"),
    GROUP_MATCH_NUM = 5,
    ADVANCED_INDEX = 3;
class RacingBetsGroupMatchPanel extends UiPanelBase_1.UiPanelBase {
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
            [7, UE.UIItem]
        ]
    }
    OnBeforeCreate() {
        this.UiLevelSequence = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this
            .UiLevelSequence)
    }
    async OnBeforeStartAsync() {
        this.qPu();
        var t = [],
            a = ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigById(1)
            .GroupMatchList;
        let i = 0;
        for (let e = 0; e < GROUP_MATCH_NUM; e++) {
            var r, s = 3 + e;
            e === ADVANCED_INDEX ? (r = new RacingBetsAdvanceItem_1.RacingBetsAdvanceItem, this.vap.push(r), r
                .MatchTableType = 1, t.push(r.CreateThenShowByResourceIdAsync("PnlRaceTableItemB", this
                    .GetItem(s)))) : (r = new RacingBetsMatchItem_1.RacingBetsMatchItem, this.vap.push(r), r
                .SetMatchId(a[i]), i++, e === GROUP_MATCH_NUM - 1 && (r.MatchType = 2), t.push(r
                    .CreateThenShowByResourceIdAsync("PnlRaceTableItemA", this.GetItem(s))))
        }
        await Promise.all(t)
    }
    async OnBeforeShowAsyncImplement() {
        this.ResetItemAlpha(), await this.PlayAnim()
    }
    qPu() {
        var t = ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigById(1)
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
exports.RacingBetsGroupMatchPanel = RacingBetsGroupMatchPanel;
//# sourceMappingURL=RacingBetsGroupMatchPanel.js.map
