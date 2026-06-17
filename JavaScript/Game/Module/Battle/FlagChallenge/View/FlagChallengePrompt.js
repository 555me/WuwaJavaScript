"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengePrompt = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GenericPromptFloatTipsBase_1 = require("../../../GenericPrompt/View/GenericPromptFloatTipsBase");
class FlagChallengePrompt extends GenericPromptFloatTipsBase_1.GenericPromptFloatTipsBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem]
        ]
    }
    OnStart() {
        super.OnStart();
        [2, 3, 4, 5, 6].forEach(e => {
            this.GetItem(e)
                .SetUIActive(!1)
        });
        var e = this.OpenParam;
        this.udu(e.AreaId)
    }
    udu(e) {
        let a = void 0,
            r = 0;
        switch (e) {
            case "MoraleArea1":
                a = 2, r = 1;
                break;
            case "MoraleArea2":
                a = 3, r = 2;
                break;
            case "MoraleArea3":
                a = 4, r = 3;
                break;
            case "MoraleArea4":
                a = 5, r = 4;
                break;
            case "MoraleArea5":
                a = 6, r = 5
        }
        this.GetItem(a)
            .SetUIActive(!0);
        var s, e = ModelManager_1.ModelManager.FlagChallengeBattleModel;
        r && e.IsInFlagChallengeDungeon && (s = ModelManager_1.ModelManager.FlagChallengeModel
            .GetFlagChallengeData(e.ActivityId)) && (s = s.GetLevelAreaDataList(e.LevelId)
            ?.find(e => e.Config.UiPos === r)) && (e.AreaId = s.Id)
    }
}
exports.FlagChallengePrompt = FlagChallengePrompt;
//# sourceMappingURL=FlagChallengePrompt.js.map
