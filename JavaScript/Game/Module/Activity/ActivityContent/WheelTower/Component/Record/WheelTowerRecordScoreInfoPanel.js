"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerRecordScoreInfoPanel = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class WheelTowerRecordScoreInfoPanel extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText]
        ]
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.WheelTowerModel,
            r = e.SelectedRound,
            s = ModelManager_1.ModelManager.WheelTowerModel.EndlessMode,
            s = (this.GetText(1)
                ?.SetUIActive(s), e.GetBossInfoByRound(r)),
            s = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "WheelTower_BossProgress_Endless", s.UJ_),
                e.GetRoundScore(r)),
            [e, s] = (this.GetText(0)
                ?.SetText("+" + s), ModelManager_1.ModelManager.WheelTowerModel.GetBossProgress(r));
        this.GetText(2)
            ?.SetText(e + "/" + s)
    }
}
exports.WheelTowerRecordScoreInfoPanel = WheelTowerRecordScoreInfoPanel;
//# sourceMappingURL=WheelTowerRecordScoreInfoPanel.js.map
