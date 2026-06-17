"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WheelTowerNormalModeBtn = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class WheelTowerNormalModeBtn extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Fr = () => {
            ModelManager_1.ModelManager.WheelTowerModel.SetEndlessMode(!1), UiManager_1.UiManager.OpenView(
                "WheelTowerModeDetailView")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.Fr]
        ]
    }
    Refresh() {
        var e = ModelManager_1.ModelManager.WheelTowerModel,
            r = e.ActivityData.GetTotalScore(!1),
            r = e.GetTotalScoreLevel(r, !1),
            r = ConfigManager_1.ConfigManager.WheelTowerConfig.GetScoreLevelConfigById(r),
            [r, e] = (this.SetTextureByPath(r.Icon, this.GetTexture(1)), this.GetTexture(3)
                ?.SetColor(UE.Color.FromHex(r.BgColor)), e.GetBossProgress(e.GetMaxChallengeRound(!1), !1));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "WheelTowerNormalFinishedNum", r, e)
    }
}
exports.WheelTowerNormalModeBtn = WheelTowerNormalModeBtn;
//# sourceMappingURL=WheelTowerNormalModeBtn.js.map
