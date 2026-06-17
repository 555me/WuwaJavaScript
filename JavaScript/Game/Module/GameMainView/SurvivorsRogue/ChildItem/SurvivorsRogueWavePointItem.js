"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueWavePointItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    RESET_SEQUENCE_NAME = "MoveBack";
class SurvivorsRogueWavePointItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.NormalWaveRoot = void 0, this.NormalWaveFightingIcon = void 0, this
            .NormalWaveCompletedIcon = void 0, this.SpecialWaveRoot = void 0, this.SpecialWaveFightingIcon =
            void 0, this.SpecialWaveCompletedIcon = void 0, this.EndlessCompletedIcon = void 0, this
            .SequencePlayer = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UISprite]
        ]
    }
    OnStart() {
        this.NormalWaveRoot = this.GetItem(0), this.NormalWaveFightingIcon = this.GetSprite(1), this
            .NormalWaveCompletedIcon = this.GetSprite(2), this.SpecialWaveRoot = this.GetItem(3), this
            .SpecialWaveFightingIcon = this.GetSprite(4), this.SpecialWaveCompletedIcon = this.GetSprite(5),
            this.EndlessCompletedIcon = this.GetSprite(6), this.SequencePlayer = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.GetRootItem())
    }
    SetState(e) {
        this.NormalWaveRoot.SetUIActive(0 === e), this.SpecialWaveRoot.SetUIActive(1 === e), this
            .EndlessCompletedIcon.SetUIActive(2 === e), this.Show()
    }
    PlayBubbleSequence() {
        this.SequencePlayer.PlayOrReplaySequenceByName("Move")
    }
    PlayResetSequence() {
        this.SequencePlayer.PlayOrReplaySequenceByName(RESET_SEQUENCE_NAME)
    }
}
exports.SurvivorsRogueWavePointItem = SurvivorsRogueWavePointItem;
//# sourceMappingURL=SurvivorsRogueWavePointItem.js.map
