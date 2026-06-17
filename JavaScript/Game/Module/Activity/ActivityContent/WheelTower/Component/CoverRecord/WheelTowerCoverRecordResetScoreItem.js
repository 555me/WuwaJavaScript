"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerCoverRecordResetScoreItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class WheelTowerCoverRecordResetScoreItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UITexture]
        ]
    }
    Refresh(e, r) {
        var e = e.TotalScore,
            r = r.TotalScore,
            a = ModelManager_1.ModelManager.WheelTowerModel.GetTotalScoreLevel(e),
            s = ModelManager_1.ModelManager.WheelTowerModel.GetTotalScoreLevel(r),
            a = ConfigManager_1.ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(a),
            s = ConfigManager_1.ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(s);
        this.GetText(1)
            .SetText(e.toString()), this.GetText(3)
            .SetText(r.toString()), this.SetTextureByPath(a.IconSettlement, this.GetTexture(2)), this
            .SetTextureByPath(s.IconSettlement, this.GetTexture(4))
    }
}
exports.WheelTowerCoverRecordResetScoreItem = WheelTowerCoverRecordResetScoreItem;
//# sourceMappingURL=WheelTowerCoverRecordResetScoreItem.js.map
