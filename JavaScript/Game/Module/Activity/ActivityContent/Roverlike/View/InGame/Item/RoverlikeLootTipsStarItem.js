"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLootTipsStarItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
class RoverlikeLootTipsStarItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite]]
    }
    Refresh(e, t, r)
    {
        this.GetSprite(0)?.SetUIActive(e);
        this.GetSprite(1)?.SetUIActive(!e)
    }
}
exports.RoverlikeLootTipsStarItem = RoverlikeLootTipsStarItem;
//# sourceMappingURL=RoverlikeLootTipsStarItem.js.map
