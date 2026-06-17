"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerResultBossList = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    WheelTowerBossItem_1 = require("../RoundSelect/WheelTowerBossItem");
class WheelTowerResultBossList extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Tei = void 0, this.ujr = void 0, this.drf = () => new BossSmallItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIGridLayout],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.Tei = new GenericLayout_1.GenericLayout(this.GetGridLayout(1), this.drf, void 0), this.ujr =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.ujr?.Clear()
    }
    Refresh(e) {
        this.SetUiActive(!0), this.Tei?.RefreshByData(e), this.ujr?.PlaySequencePurely("Start")
    }
}
exports.WheelTowerResultBossList = WheelTowerResultBossList;
class BossSmallItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.mrf = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.mrf = new WheelTowerBossItem_1.WheelTowerBossItem, await this.mrf.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner())
    }
    Refresh(e, s, t) {
        this.mrf?.Refresh(e, s, t), this.mrf?.SetTagVisible(!1)
    }
}
//# sourceMappingURL=WheelTowerResultBossList.js.map
