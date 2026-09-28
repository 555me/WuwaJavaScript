"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ProgressItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class ProgressItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.$pt = void 0;
        this.cPv = !1
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    SetActive(e)
    {
        this.GetItem(0)?.SetUIActive(!e);
        this.GetItem(1)?.SetUIActive(e), e && !this.cPv && this.$pt?.PlayLevelSequenceByName("Light_Up");
        this.cPv = e
    }
}
exports.ProgressItem = ProgressItem;
//# sourceMappingURL=ProgressItem.js.map
