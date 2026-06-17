"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeLevelInfoItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class FlagChallengeLevelInfoItem extends UiPanelBase_1.UiPanelBase {
    constructor(e) {
        super(), this.LOe = void 0, this.dpt = () => {
            var e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetRoleLevelHelpId();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        }, this.LOe = e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIButtonComponent],
            [4, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.dpt]
        ]
    }
    OnStart() {
        var e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetRoleLevelHelpId();
        this.GetButton(3)
            .RootUIComp.SetUIActive(0 < e)
    }
    RefreshView() {
        var e = ModelManager_1.ModelManager.FlagChallengeModel,
            r = e.GetTotalLevel(this.LOe),
            a = e.GetTotalLevelExp(this.LOe),
            i = (this.GetArtText(0)
                .SetText(r.toString()), e.GetTargetLevelExp(this.LOe, r, a)),
            i = i + "/" + e.GetTargetLevelUpExp(this.LOe, r),
            i = (this.GetText(1)
                ?.SetText(i), e.GetTargetLevelExpProgress(this.LOe, r, a));
        this.GetSprite(2)
            ?.SetFillAmount(i), this.GetText(4)
            .ShowTextNew("Morale_32_Main_Lv")
    }
}
exports.FlagChallengeLevelInfoItem = FlagChallengeLevelInfoItem;
//# sourceMappingURL=FlagChallengeLevelInfoItem.js.map
