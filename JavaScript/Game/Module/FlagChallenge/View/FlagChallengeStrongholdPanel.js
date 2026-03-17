"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeStrongholdPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class FlagChallengeStrongholdPanel extends UiPanelBase_1.UiPanelBase {
    constructor(e, a) {
        super(), this.LOe = void 0, this.KsC = void 0, this.LOe = e, this.KsC = a
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIArtText],
            [2, UE.UITexture],
            [3, UE.UISprite]
        ]
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(this.LOe).GetStrongholdData(this.KsC),
            a = e.StrongholdConfig,
            s = a.MonsterLevel,
            a = (this.GetArtText(1).SetText(s.toString()), this.SetTextureByPath(a.MonsterIconPath, this.GetTexture(2)), this.GetSprite(3).SetUIActive(e.IsPass), ModelManager_1.ModelManager.FlagChallengeModel.GetLevelDiffType(this.LOe, s));
        switch (a) {
            case 0:
                this.ZsC("T_EnemyFlagChallengeLevelGreenBg");
                break;
            case 1:
                this.ZsC("T_EnemyFlagChallengeLevelYellowBg");
                break;
            case 2:
                this.ZsC("T_EnemyFlagChallengeLevelRedBg")
        }
    }
    ZsC(e) {
        e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e);
        this.SetTextureByPath(e, this.GetTexture(0))
    }
}
exports.FlagChallengeStrongholdPanel = FlagChallengeStrongholdPanel;
//# sourceMappingURL=FlagChallengeStrongholdPanel.js.map