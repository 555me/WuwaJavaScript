"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeMonsterLevelItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    StateExtraItemBase_1 = require("../../../BattleUi/Views/StateExtra/StateExtraItemBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LEVEL_DIFF_SPRITE_EASY =
    "/Game/Aki/UI/UIResources/UiFight/Image/Activity/Activity32/Morale/T_EmenyMoraleLevelGreen.T_EmenyMoraleLevelGreen",
    LEVEL_DIFF_SPRITE_NORMAL =
    "/Game/Aki/UI/UIResources/UiFight/Image/Activity/Activity32/Morale/T_EmenyMoraleLevelYellow.T_EmenyMoraleLevelYellow",
    LEVEL_DIFF_SPRITE_HARD =
    "/Game/Aki/UI/UIResources/UiFight/Image/Activity/Activity32/Morale/T_EmenyMoraleLevelRed.T_EmenyMoraleLevelRed",
    LEVEL_DIFF_COLOR_EASY = "#8AD797",
    LEVEL_DIFF_COLOR_NORMAL = "#FF9517",
    LEVEL_DIFF_COLOR_HARD = "#FF1E18";
class FlagChallengeMonsterLevelItem extends StateExtraItemBase_1.StateExtraItemBase {
    constructor() {
        super(...arguments), this.Leu = void 0, this.weu = void 0, this.Aeu = void 0, this.NsC = 1, this.VsC =
            void 0, this.SPe = void 0, this.HsC = (e, t, i, s) => {
                this.jsC(this.NsC)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UITexture],
            [2, UE.UITexture]
        ]
    }
    async OnCreateAsync() {
        await this.Peu(LEVEL_DIFF_SPRITE_EASY, 0), await this.Peu(LEVEL_DIFF_SPRITE_NORMAL, 1), await this.Peu(
            LEVEL_DIFF_SPRITE_HARD, 2)
    }
    OnStart() {
        super.OnStart(), this.weu = this.GetTexture(1), this.Aeu = this.GetTexture(2), this.SPe =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnFlagChallengeTotalLevelChanged, this.HsC)
    }
    OnBeforeDestroy() {
        this.Leu?.clear(), this.SPe?.Clear(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnFlagChallengeTotalLevelChanged, this.HsC), super.OnBeforeDestroy()
    }
    OnInitExtraParams(e) {
        e = e.FlagChallengeLevel;
        this.$sC(e)
    }
    $sC(e) {
        e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetMonsterLevelConfigById(e)
            .Level;
        this.NsC = e, this.GetArtText(0)
            ?.SetText(e.toString()), this.jsC(e)
    }
    jsC(e) {
        var t = ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId,
            t = ModelManager_1.ModelManager.FlagChallengeModel.GetLevelDiffType(t, e);
        if (t !== this.VsC) {
            this.VsC = t;
            e = this.Leu?.get(t);
            switch (e && this.weu?.SetTexture(e), this.SPe?.StopCurrentSequence(!1, !0), t) {
                case 0:
                    this.Aeu?.SetColor(UE.Color.FromHex(LEVEL_DIFF_COLOR_EASY)), this.SPe?.PlaySequencePurely(
                        "Start01");
                    break;
                case 1:
                    this.Aeu?.SetColor(UE.Color.FromHex(LEVEL_DIFF_COLOR_NORMAL)), this.SPe?.PlaySequencePurely(
                        "Start03");
                    break;
                case 2:
                    this.Aeu?.SetColor(UE.Color.FromHex(LEVEL_DIFF_COLOR_HARD)), this.SPe?.PlaySequencePurely(
                        "Start02")
            }
        }
    }
    async Peu(t, i) {
        const s = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Texture, e => {
            e ? (void 0 === this.Leu && (this.Leu = new Map), this.Leu.set(i, e)) : Log_1.Log
                .CheckError() && Log_1.Log.Error("FlagChallenge", 97, "怪物士气等级差图标加载失败", ["path", t]), s
                .SetResult()
        }, 100), s.Promise
    }
}
exports.FlagChallengeMonsterLevelItem = FlagChallengeMonsterLevelItem;
//# sourceMappingURL=FlagChallengeMonsterLevelItem.js.map
