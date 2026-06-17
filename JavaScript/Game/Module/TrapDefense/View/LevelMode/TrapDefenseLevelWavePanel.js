"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseLevelWavePanel = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class TrapDefenseLevelWavePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LevelData = void 0
    }
    async Init(e) {
        await this.CreateByActorAsync(e.GetOwner())
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIArtText]
        ]
    }
    UpdateData(e) {
        var s;
        this.SetActive(e.IsEndless), (this.LevelData = e)
            .IsEndless && (s = 0 < e.MaxFinishWaveTimes, this.GetItem(0)
                ?.SetUIActive(!s), this.GetItem(1)
                ?.SetUIActive(s), s) && this.GetArtText(2)
            ?.SetText(e.MaxFinishWaveTimes.toString())
    }
}
exports.TrapDefenseLevelWavePanel = TrapDefenseLevelWavePanel;
//# sourceMappingURL=TrapDefenseLevelWavePanel.js.map
