"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsMatchTableView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    RacingBetsEliminationMatchPanel_1 = require("./Item/RacingBetsMatchTable/RacingBetsEliminationMatchPanel"),
    RacingBetsFinalMatchPanel_1 = require("./Item/RacingBetsMatchTable/RacingBetsFinalMatchPanel"),
    RacingBetsGroupMatchPanel_1 = require("./Item/RacingBetsMatchTable/RacingBetsGroupMatchPanel"),
    RacingBetsMatchTableTabItem_1 = require("./Item/RacingBetsMatchTable/RacingBetsMatchTableTabItem");
class RacingBetsMatchTableView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.t4p = 1, this.HkC = void 0, this.jkC = void 0, this.$kC = void 0, this.B7t =
            void 0, this.n81 = e => {
                this.B7t?.SelectGridProxyByKey(e), this.ShowContent(e)
            }, this.Hwn = () => {
                var e = new RacingBetsMatchTableTabItem_1.RacingBetsMatchTableTabItem;
                return e.OnToggleCallBack = this.n81, e
            }, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIHorizontalLayout],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.AMo]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRacingBetsReplay, this.AMo)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRacingBetsReplay, this.AMo)
    }
    async OnBeforeStartAsync() {
        this.B7t = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.Hwn);
        var e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData(),
            t = ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigBySeasonId(e.Id)
            .map(e => e.Id);
        let i = 1;
        e = e.GetCurLegMatchData(), e && (i = this.Eap(t, e.Id)), e = [];
        e.push(this.B7t.RefreshByDataAsync(t)), e.push(this.ShowContent(i)), await Promise.all(e), this.B7t
            .SelectGridProxyByKey(i)
    }
    Eap(e, t) {
        for (const n of e) {
            var i = [];
            for (const s of ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigById(n)
                    .GroupMatchList) {
                var a = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsGroupMatchData(s);
                i.push(...a.GetLegMatchList()
                    .map(e => e.Id))
            }
            if (i.includes(t)) return n
        }
        return e[0]
    }
    async ShowContent(e) {
        switch (this.t4p = e) {
            case 1:
                this.HkC || (this.HkC = new RacingBetsGroupMatchPanel_1.RacingBetsGroupMatchPanel, await this
                    .HkC.CreateThenShowByResourceIdAsync("UiItem_MatchTableStateA", this.GetItem(4)));
                break;
            case 2:
                this.jkC || (this.jkC = new RacingBetsEliminationMatchPanel_1.RacingBetsEliminationMatchPanel,
                    await this.jkC.CreateThenShowByResourceIdAsync("UiItem_MatchTableStateB", this.GetItem(
                        4)));
                break;
            case 3:
                this.$kC || (this.$kC = new RacingBetsFinalMatchPanel_1.RacingBetsFinalMatchPanel, await this
                        .$kC.CreateThenShowByResourceIdAsync("UiItem_MatchTableStateC", this.GetItem(4))), this
                    .$kC?.PlayAnim()
        }
        this.HkC?.SetActive(1 === this.t4p), this.jkC?.SetActive(2 === this.t4p), this.$kC?.SetActive(3 === this
                .t4p), this.GetItem(1)
            ?.SetUIActive(3 === this.t4p)
    }
}
exports.RacingBetsMatchTableView = RacingBetsMatchTableView;
//# sourceMappingURL=RacingBetsMatchTableView.js.map
