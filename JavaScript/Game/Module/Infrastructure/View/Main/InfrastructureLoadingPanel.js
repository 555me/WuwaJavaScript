"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InfrastructureLoadingPanel = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class InfrastructureLoadingPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Hea = void 0;
        this.yct = e =>
        {

            "Close" === e && ModelManager_1.ModelManager.InfrastructureModel.DestroyLoadingPanel()
        }
    }
    OnStart()
    {

        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.Hea.BindSequenceCloseEvent(this.yct);
        this.Hea.PlayLevelSequenceByName("Start")
    }
    CloseSelf()
    {

        this.Hea?.PlayLevelSequenceByName("Close")
    }
}
exports.InfrastructureLoadingPanel = InfrastructureLoadingPanel;
//# sourceMappingURL=InfrastructureLoadingPanel.js.map
