"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoCountItemPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class KurotatoCountItemPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.cKC = void 0;
        this.jLp = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UISprite]]
    }
    OnStart()
    {

        this.cKC = this.GetText(0);
        this.jLp = this.GetSprite(1);
        this.jLp.SetUIActive(!1)
    }
    Refresh(e)
    {

        this.cKC.SetText(e.toString())
    }
}
exports.KurotatoCountItemPanel = KurotatoCountItemPanel;
//# sourceMappingURL=KurotatoCountItemPanel.js.map
