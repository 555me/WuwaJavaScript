"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipCoolDownPanel = void 0;
const TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class RhythmShipCoolDownPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.B7 = void 0, this.NSC = void 0
    }
    OnBeforeCreate() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.RootItem?.SetUIActive(!1)
    }
    PlayCoolDownSequence(e) {
        this.RootItem?.SetUIActive(!0), this.$pt?.PlayLevelSequenceByName("Start"), e && (this.B7 = e, this.NSC = TimerSystem_1.TimerSystem.Delay(this.B7, 3e3))
    }
    StopCoolDownSequence() {
        this.$pt?.StopPlayingSequence(), this.NSC?.Valid() && (TimerSystem_1.TimerSystem.Remove(this.NSC), this.NSC = void 0), this.B7 = void 0
    }
}
exports.RhythmShipCoolDownPanel = RhythmShipCoolDownPanel;
//# sourceMappingURL=RhythmShipCoolDownPanel.js.map