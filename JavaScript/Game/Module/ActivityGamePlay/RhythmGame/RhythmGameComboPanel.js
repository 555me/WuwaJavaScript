"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmGameComboPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class RhythmGameComboPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.mVC = void 0, this.gVC = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnBeforeCreate() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.RootItem?.SetUIActive(!1),
            this.mVC = this.GetText(1)
    }
    SetCombo(e) {
        !this.RootItem?.bIsUIActive && 0 < e && this.RootItem?.SetUIActive(!0), 0 < e ? (this.$pt
                ?.PlayLevelSequenceByName(0 < this.gVC ? "Up" : "Start"), this.mVC?.SetText(e.toString())) : 0 <
            this.gVC && this.$pt?.PlayLevelSequenceByName("Close"), this.gVC = e
    }
}
exports.RhythmGameComboPanel = RhythmGameComboPanel;
//# sourceMappingURL=RhythmGameComboPanel.js.map
