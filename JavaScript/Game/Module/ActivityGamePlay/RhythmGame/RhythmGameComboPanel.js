"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmGameComboPanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class RhythmGameComboPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.B3C = void 0, this.k3C = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnBeforeCreate() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.RootItem?.SetUIActive(!1), this.B3C = this.GetText(1)
    }
    SetCombo(e) {
        !this.RootItem?.bIsUIActive && 0 < e && this.RootItem?.SetUIActive(!0), 0 < e ? (this.$pt?.PlayLevelSequenceByName(0 < this.k3C ? "Up" : "Start"), this.B3C?.SetText(e.toString())) : 0 < this.k3C && this.$pt?.PlayLevelSequenceByName("Close"), this.k3C = e
    }
}
exports.RhythmGameComboPanel = RhythmGameComboPanel;
//# sourceMappingURL=RhythmGameComboPanel.js.map