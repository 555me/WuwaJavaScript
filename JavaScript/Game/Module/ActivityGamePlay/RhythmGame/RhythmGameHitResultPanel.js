"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmGameHitResultPanel = void 0;
const UE = require("ue"),
    UiResourceById_1 = require("../../../../Core/Define/ConfigQuery/UiResourceById"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    RhythmGameModel_1 = require("./RhythmGameModel");
class RhythmGameHitResultPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.UVC = void 0
    }
    OnBeforeCreate() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.RootItem?.SetUIActive(!1),
            this.UVC = this.RootItem?.GetOwner()
            ?.GetComponentByClass(UE.UITexture.StaticClass())
    }
    SetHitResult(e) {
        void 0 !== e && (this.RootItem?.SetUIActive(!0), this.SetTextureByPath(UiResourceById_1
            .configUiResourceById.GetConfig(RhythmGameModel_1.rhythmGameHitResultTexture[e])
            ?.Path ?? "", this.UVC), this.$pt?.StopPlayingSequence(), this.$pt?.PlayLevelSequenceByName(
            "Start"))
    }
}
exports.RhythmGameHitResultPanel = RhythmGameHitResultPanel;
//# sourceMappingURL=RhythmGameHitResultPanel.js.map
