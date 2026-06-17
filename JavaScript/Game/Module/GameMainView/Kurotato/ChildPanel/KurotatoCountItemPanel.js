"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoCountItemPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class KurotatoCountItemPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.cKC = void 0;
        this.eUp = void 0;
        this.Hea = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UISprite]]
    }
    OnStart()
    {
        this.cKC = this.GetText(0);
        this.eUp = this.GetSprite(1);
        this.eUp.SetUIActive(!1);
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    Refresh(e)
    {
        this.cKC.SetText(e.toString())
    }
    PlayAcquireAnim()
    {
        this.Hea.PlayOrReplaySequenceByName("Acqu")
    }
}
exports.KurotatoCountItemPanel = KurotatoCountItemPanel;
//# sourceMappingURL=KurotatoCountItemPanel.js.map
