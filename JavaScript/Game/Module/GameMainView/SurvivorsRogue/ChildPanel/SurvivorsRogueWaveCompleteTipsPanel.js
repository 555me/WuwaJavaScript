"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueWaveCompleteTipsPanel = void 0;
const LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    SurvivorsRogueController_1 = require("../../../SurvivorsRogue/SurvivorsRogueController"),
    SurvivorsRogueTipsPanelBase_1 = require("./SurvivorsRogueTipsPanelBase");
class SurvivorsRogueWaveCompleteTipsPanel extends SurvivorsRogueTipsPanelBase_1.SurvivorsRogueTipsPanelBase {
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this
            .SequencePlayer.BindSequenceCloseEvent(e => {
                "Start" === e ? this.SequencePlayer.PlayOrReplaySequenceByName("Close") : "Close" === e && (
                    this.Hide(), SurvivorsRogueController_1.SurvivorsRogueController.RequestEnterStep(
                        "End"))
            })
    }
}
exports.SurvivorsRogueWaveCompleteTipsPanel = SurvivorsRogueWaveCompleteTipsPanel;
//# sourceMappingURL=SurvivorsRogueWaveCompleteTipsPanel.js.map
