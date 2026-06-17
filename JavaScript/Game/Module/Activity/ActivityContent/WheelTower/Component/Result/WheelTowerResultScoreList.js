"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerResultScoreList = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    WheelTowerScoreItem_1 = require("../WheelTowerScoreItem");
class WheelTowerResultScoreList extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Crf = void 0, this.prf = () => new ScoreInfoItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnStart() {
        this.Crf = new GenericLayout_1.GenericLayout(this.RootItem.GetOwner()
            .GetComponentByClass(UE.UIVerticalLayout.StaticClass()), this.prf, void 0)
    }
    Refresh(e, r) {
        this.SetUiActive(!0);
        var t = ModelManager_1.ModelManager.WheelTowerModel;
        this.Crf?.RefreshByData([{
            Desc: "WheelBattleResult_CurTotalScore",
            Score: e.toString(),
            ScoreLevel: t.GetTotalScoreLevel(e)
        }, {
            Desc: "WheelBattleResult_CurScore",
            Score: r.toString(),
            ScoreLevel: t.GetRoundScoreLevel(r)
        }])
    }
}
exports.WheelTowerResultScoreList = WheelTowerResultScoreList;
class ScoreInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.eel = void 0, this.ujr = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        this.eel = new WheelTowerScoreItem_1.WheelTowerScoreItem(this, this.GetItem(1)), this.ujr =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.ujr?.Clear()
    }
    Refresh(e, r, t) {
        this.GetText(0)
            ?.ShowTextNew(e.Desc), this.GetText(2)
            ?.SetText(e.Score), this.eel?.Refresh(e.ScoreLevel), this.ujr?.PlaySequencePurely("Start")
    }
}
//# sourceMappingURL=WheelTowerResultScoreList.js.map
