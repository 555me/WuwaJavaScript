"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoEliteWaveTipsPanel = void 0;
const UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class KurotatoEliteWaveTipsPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Hea = void 0
    }
    OnStart()
    {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    PlayEliteWave()
    {
        this.SetUiActive(!0);
        this.Hea.PlayOrReplaySequenceByName("Start")
    }
}
exports.KurotatoEliteWaveTipsPanel = KurotatoEliteWaveTipsPanel;
//# sourceMappingURL=KurotatoEliteWaveTipsPanel.js.map
