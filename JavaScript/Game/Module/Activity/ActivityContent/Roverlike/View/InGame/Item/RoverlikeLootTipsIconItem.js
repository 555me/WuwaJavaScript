"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLootTipsIconItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
class RoverlikeLootTipsIconItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture]]
    }
    Refresh(e)
    {
        this.SetTextureByPath(e; this.GetTexture(0))
    }
}
exports.RoverlikeLootTipsIconItem = RoverlikeLootTipsIconItem;
//# sourceMappingURL=RoverlikeLootTipsIconItem.js.map
