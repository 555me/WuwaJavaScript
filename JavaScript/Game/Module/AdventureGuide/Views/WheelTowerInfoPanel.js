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
        var i = ModelManager_1.ModelManager.WheelTowerModel,
            a = i.ActivityData.GetTotalScore(e),
            a = (this.GetText(7)?.SetText(a.toString()), i.GetTotalScoreLevel(a, e)),
            [a, r] = (this.GetItem(0)?.SetUIActive(0 < a), 0 < a && (a = ConfigManager_1.ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(a), this.SetTextureByPath(a.Icon, this.GetTexture(2)), this.GetTexture(1)?.SetColor(UE.Color.FromHex(a.BgColor))), i.GetBossProgress(i.GetMaxChallengeRound(e), e));
        this.GetText(5)?.SetText(`(${a}/${r})`), this.GetText(3)?.SetUIActive(e), e && (a = i.GetLastBossInfo(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), "WheelTowerEndlessFinishedNum", a.UJ_))
    }
}
exports.WheelTowerInfoPanel = WheelTowerInfoPanel;
//# sourceMappingURL=WheelTowerInfoPanel.js.map