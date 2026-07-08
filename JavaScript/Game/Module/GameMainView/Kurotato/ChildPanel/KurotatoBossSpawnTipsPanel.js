"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoBossSpawnTipsPanel = void 0;
const UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class KurotatoBossSpawnTipsPanel extends UiPanelBase_1.UiPanelBase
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
    PlayBossSpawn()
    {
        this.SetUiActive(!0);
        this.Hea.PlayOrReplaySequenceByName("Start")
    }
}
exports.KurotatoBossSpawnTipsPanel = KurotatoBossSpawnTipsPanel;
//# sourceMappingURL=KurotatoBossSpawnTipsPanel.js.map
