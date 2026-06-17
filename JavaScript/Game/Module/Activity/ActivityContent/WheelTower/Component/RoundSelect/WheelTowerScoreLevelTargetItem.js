"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerScoreLevelTargetItem = exports.WheelTowerScoreLevelTargetData = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerScoreLevelTargetData {
    constructor(e, r) {
        this.LevelId = e, this.Score = r
    }
}
exports.WheelTowerScoreLevelTargetData = WheelTowerScoreLevelTargetData;
class WheelTowerScoreLevelTargetItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    Refresh(e, r, t) {
        var a = ConfigManager_1.ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(e.LevelId),
            a = (this.SetTextureByPath(a.Icon, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(1), "WheelTower_ScoreReach", e.Score), ModelManager_1.ModelManager.WheelTowerModel
                .GetRoundTotalScore(ModelManager_1.ModelManager.WheelTowerModel.SelectedRound)),
            a = a >= e.Score;
        this.GetItem(2)
            ?.SetUIActive(a), this.GetText(3)
            ?.SetUIActive(!a)
    }
}
exports.WheelTowerScoreLevelTargetItem = WheelTowerScoreLevelTargetItem;
//# sourceMappingURL=WheelTowerScoreLevelTargetItem.js.map
