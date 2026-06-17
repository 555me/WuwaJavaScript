"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerInfoPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class WheelTowerInfoPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIText],
            [5, UE.UIText],
            [7, UE.UIText]
        ]
    }
    Refresh(e) {
        var i, s = ModelManager_1.ModelManager.WheelTowerModel,
            r = s.ActivityData.GetTotalScore(e),
            r = (this.GetText(7)
                ?.SetText(r.toString()), s.GetTotalScoreLevel(r, e)),
            r = (this.GetItem(0)
                ?.SetUIActive(0 < r), 0 < r && (r = ConfigManager_1.ConfigManager.WheelTowerConfig
                    .GetScoreLevelConfigById(r), this.SetTextureByPath(r.Icon, this.GetTexture(2)), this
                    .GetTexture(1)
                    ?.SetColor(UE.Color.FromHex(r.BgColor))), s.ActivityData.IsLevelUnlocked(!0));
        e && !r ? (this.GetText(3)
            ?.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5),
                "WheelTower_Endless_NoRecord")) : ([r, i] = s.GetBossProgress(s.GetMaxChallengeRound(e), e),
            this.GetText(5)
            ?.SetText(`(${r}/${i})`), this.GetText(3)
            ?.SetUIActive(e), e && (r = s.GetLastBossInfo(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(3), "WheelTowerEndlessFinishedNum", r.UJ_)))
    }
}
exports.WheelTowerInfoPanel = WheelTowerInfoPanel;
//# sourceMappingURL=WheelTowerInfoPanel.js.map
