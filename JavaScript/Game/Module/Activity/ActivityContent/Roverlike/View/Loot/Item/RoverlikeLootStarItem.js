"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLootStarItem = void 0;
const UE = require("ue");
RoverlikeMultiUseGridProxyAbstract_1 = require("../../Card/RoverlikeMultiUseGridProxyAbstract");
class RoverlikeLootStarItem extends RoverlikeMultiUseGridProxyAbstract_1.RoverlikeMultiUseGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite]]
    }
    Refresh(e, r, t)
    {
        this.GetSprite(0)?.SetUIActive(e)
    }
}
exports.RoverlikeLootStarItem = RoverlikeLootStarItem;
//# sourceMappingURL=RoverlikeLootStarItem.js.map
