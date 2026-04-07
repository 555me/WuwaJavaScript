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
        super(...arguments), this.GUC = void 0, this.FUC = void 0, this.NUC = void 0, this.B7t = void 0, this.n81 = e => {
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
            t = ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigBySeasonId(e.Id).map(e => e.Id);
        let i = 1;
        e = e.GetCurLegMatchData(), e && (i = this.lZC(t, e.Id)), e = [];
        e.push(this.B7t.RefreshByDataAsync(t)), e.push(this.ShowContent(i)), await Promise.all(e), this.B7t.SelectGridProxyByKey(i)
    }
    lZC(e, t) {
        for (const s of e) {
            var i = [];
            for (const n of ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigById(s).GroupMatchList) {
                var a = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsGroupMatchData(n);
                i.push(...a.GetLegMatchList().map(e => e.Id))
            }
            if (i.includes(t)) return s
        }
        return e[0]
    }
    async ShowContent(e) {
        switch (this.GUC?.SetActive(!1), this.FUC?.SetActive(!1), this.NUC?.SetActive(!1), this.GetItem(1)?.SetUIActive(3 === e), e) {
            case 1:
                this.GUC || (this.GUC = new RacingBetsGroupMatchPanel_1.RacingBetsGroupMatchPanel, await this.GUC.CreateThenShowByResourceIdAsync("UiItem_MatchTableStateA", this.GetItem(4))), this.GUC?.ResetItemAlpha(), this.GUC?.SetActive(!0), this.GUC?.PlayAnim();
                break;
            case 2:
                this.FUC || (this.FUC = new RacingBetsEliminationMatchPanel_1.RacingBetsEliminationMatchPanel, await this.FUC.CreateThenShowByResourceIdAsync("UiItem_MatchTableStateB", this.GetItem(4))), this.FUC?.ResetItemAlpha(), this.FUC?.SetActive(!0), this.FUC?.PlayAnim();
                break;
            case 3:
                this.NUC || (this.NUC = new RacingBetsFinalMatchPanel_1.RacingBetsFinalMatchPanel, await this.NUC.CreateThenShowByResourceIdAsync("UiItem_MatchTableStateC", this.GetItem(4))), this.NUC?.SetActive(!0), this.NUC?.PlayAnim()
        }
    }
}
exports.RacingBetsMatchTableView = RacingBetsMatchTableView;
//# sourceMappingURL=RacingBetsMatchTableView.js.map