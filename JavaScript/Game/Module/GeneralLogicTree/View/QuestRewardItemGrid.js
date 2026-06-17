"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestRewardItemGrid = void 0;
const UE = require("ue"),
    MediumItemGrid_1 = require("../../Common/MediumItemGrid/MediumItemGrid"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
class QuestRewardItemGrid extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.ItemGrid = new MediumItemGrid_1.MediumItemGrid
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        this.ItemGrid.Initialize(this.GetItem(0)
            .GetOwner())
    }
    Refresh(e, t, r) {
        var i = e.GetConfig(),
            e = {
                Data: e,
                Type: 4,
                ItemConfigId: e.ConfigId,
                BottomText: "x" + e.Count,
                QualityType: "MediumItemGridQualitySpritePath"
            };
        this.ItemGrid.Apply(e), this.GetText(1)
            ?.ShowTextNew(i.Name)
    }
}
exports.QuestRewardItemGrid = QuestRewardItemGrid;
//# sourceMappingURL=QuestRewardItemGrid.js.map
