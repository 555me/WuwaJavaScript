"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipSettlementView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    RhythmShipDefine_1 = require("../RhythmShipDefine");
class RhythmShipSettlementView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ciC = void 0, this.diC = 1, this.axC = 0, this.yq = 0, this.WtC = 0, this
            .miC = () => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon()
            }, this.fiC = () => {
                var e = {
                    OpenShowType: this.diC,
                    PlanetId: this.axC,
                    LevelId: this.yq,
                    SubLevelId: this.WtC
                };
                UiManager_1.UiManager.OpenView("RhythmShipChoseLevelView", e), this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UIItem],
            [7, UE.UIGridLayout],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIText],
            [12, UE.UIButtonComponent],
            [13, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [12, this.miC],
            [13, this.fiC]
        ]
    }
    OnStart() {
        this.ciC = new GenericLayout_1.GenericLayout(this.GetGridLayout(7), () => new RhythmShipSettlementItem),
            this.Og()
    }
    Og() {
        var e = this.OpenParam,
            i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(e.SubLevelId);
        if (i) {
            this.WtC = e.SubLevelId;
            var t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(i.LevelId);
            if (t) {
                this.yq = i.LevelId, this.axC = t.Planet, this.diC = ConfigManager_1.ConfigManager
                    .RhythmShipConfig.GetRhythmShipPlanetById(t.Planet)
                    .Type, this.SetTextureByPath(t.DesTexture, this.GetTexture(0));
                var r, h, i = e.Payload.cJ_,
                    t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(RhythmShipDefine_1
                        .rhythmShipLevelRatingBgTexture[i]),
                    t = (this.SetTextureByPath(t, this.GetTexture(4)), ConfigManager_1.ConfigManager
                        .UiResourceConfig.GetResourcePath(RhythmShipDefine_1
                            .rhythmShipLevelRatingSettlementTexture[i])),
                    t = (this.SetTextureByPath(t, this.GetTexture(5)), this.GetItem(6)
                        .SetUIActive(i >= Protocol_1.Aki.Protocol.leC.Proto_S), this.GetText(1)
                        .SetText(e.Payload.SMs.toString()), this.GetText(9)
                        .SetText(e.Payload.eeC / 100 + "%"), this.GetText(10)
                        .SetText(e.Payload.ZZg.toString()), ModelManager_1.ModelManager.RhythmShipModel
                        .GetSubLevelInfoMapBySubLevelId(e.SubLevelId)
                        ?.get(e.SubLevelId)
                        ?.cxf),
                    s = (t ? this.GetText(11)
                        .SetText(t.toString()) : this.GetText(11)
                        .SetText("----"), this.GetItem(2)
                        .SetUIActive(e.Payload.SMs >= (t ?? 0)), []);
                for ([r, h] of e.SettlementItemMap) s.push([r, h]);
                this.ciC?.RefreshByData(s)
            }
        }
    }
}
exports.RhythmShipSettlementView = RhythmShipSettlementView;
class RhythmShipSettlementItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(e, i, t) {
        this.GetText(0)
            .SetText(RhythmShipDefine_1.rhythmShipSettlementText[e[0]]), this.GetText(1)
            .SetText(e[1].toString())
    }
}
//# sourceMappingURL=RhythmShipSettlementView.js.map
