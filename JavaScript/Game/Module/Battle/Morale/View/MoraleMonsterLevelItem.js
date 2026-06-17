"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoraleMonsterLevelItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    StateExtraItemBase_1 = require("../../../BattleUi/Views/StateExtra/StateExtraItemBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LEVEL_DIFF_SPRITE_EASY =
    "/Game/Aki/UI/UIResources/UiFight/Image/Flag/T_EmenyMoraleLevelGray.T_EmenyMoraleLevelGray",
    LEVEL_DIFF_SPRITE_NORMAL =
    "/Game/Aki/UI/UIResources/UiFight/Image/Flag/T_EmenyMoraleLevelYellow.T_EmenyMoraleLevelYellow",
    LEVEL_DIFF_SPRITE_HARD = "/Game/Aki/UI/UIResources/UiFight/Image/Flag/T_EmenyMoraleLevelRed.T_EmenyMoraleLevelRed",
    LEVEL_DIFF_COLOR_EASY = "#000000cc",
    LEVEL_DIFF_COLOR_NORMAL = "#ff9517cc",
    LEVEL_DIFF_COLOR_HARD = "#ff1e18cc";
class MoraleMonsterLevelItem extends StateExtraItemBase_1.StateExtraItemBase {
    constructor() {
        super(...arguments), this.Leu = void 0, this.weu = void 0, this.Aeu = void 0, this.yL1 = 1, this.j8u =
            void 0, this.SPe = void 0, this.wgu = (e, t, s, i) => {
                this.xeu(this.yL1)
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
                EventDefine_1.EEventName.OnMoraleSumLevelChanged, this.wgu)
    }
    OnBeforeDestroy() {
        this.Leu?.clear(), this.SPe?.Clear(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnMoraleSumLevelChanged, this.wgu), super.OnBeforeDestroy()
    }
    OnInitExtraParams(e) {
        e = e.MoraleLevel;
        this.V9d(e)
    }
    V9d(e) {
        this.yL1 = e, this.GetArtText(0)
            ?.SetText(e.toString()), this.xeu(e)
    }
    xeu(e) {
        e = ModelManager_1.ModelManager.MoraleBattleModel.GetMoraleLevelDiffType(e);
        if (e !== this.j8u) {
            this.j8u = e;
            var t = this.Leu?.get(e);
            switch (t && this.weu?.SetTexture(t), this.SPe?.StopCurrentSequence(!1, !0), e) {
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
    async Peu(t, s) {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Texture, e => {
            e ? (void 0 === this.Leu && (this.Leu = new Map), this.Leu.set(s, e)) : Log_1.Log
                .CheckError() && Log_1.Log.Error("Battle", 67, "怪物士气等级差图标加载失败", ["path", t]), i
                .SetResult()
        }, 100), i.Promise
    }
}
exports.MoraleMonsterLevelItem = MoraleMonsterLevelItem;
//# sourceMappingURL=MoraleMonsterLevelItem.js.map
