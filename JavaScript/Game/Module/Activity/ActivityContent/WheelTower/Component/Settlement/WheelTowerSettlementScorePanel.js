"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerSettlementScorePanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerSettlementScorePanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UITexture],
            [6, UE.UITexture],
            [7, UE.UITexture],
            [8, UE.UITexture],
            [9, UE.UITexture],
            [10, UE.UITexture],
            [11, UE.UITexture]
        ]
    }
    RefreshRoundWave(e, t, i, r) {
        var s = e ? "WheelTower_Settlement_RoundScore" : "WheelTower_Settlement_RoundScore_Normal";
        e ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), s, t, i, r) : LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(4), s, i, r)
    }
    RefreshTotalScore(e) {
        this.GetText(3)
            .SetText(e.toString())
    }
    RefreshScoreLevel(e) {
        var t = ConfigManager_1.ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(e),
            e = (this.SetTextureByPath(t.Icon, this.GetTexture(5)), this.GetTexture(6)
                ?.SetColor(UE.Color.FromHex(t.GridColor)), this.GetTexture(7)
                ?.SetColor(UE.Color.FromHex(t.CircleColor)), this.GetTexture(8)
                ?.SetColor(UE.Color.FromHex(t.CircleColor)), this.GetTexture(9)
                ?.SetColor(UE.Color.FromHex(t.BgColor)), this.GetTexture(10)
                ?.SetColor(UE.Color.FromHex(t.BgLightColor)), 7 === e);
        this.GetTexture(10)
            ?.SetUIActive(!e), this.GetTexture(11)
            ?.SetUIActive(e), this.GetText(3)
            ?.SetColor(UE.Color.FromHex(t.TextColor))
    }
}
exports.WheelTowerSettlementScorePanel = WheelTowerSettlementScorePanel;
//# sourceMappingURL=WheelTowerSettlementScorePanel.js.map
