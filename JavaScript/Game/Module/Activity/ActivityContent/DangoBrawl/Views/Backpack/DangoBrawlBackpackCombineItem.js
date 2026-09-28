"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackCombineItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
class DangoBrawlBackpackCombineItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.afv = () =>
        {}
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.afv]]
    }
    Refresh(e, r, t)
    {}
}
exports.DangoBrawlBackpackCombineItem = DangoBrawlBackpackCombineItem;
//# sourceMappingURL=DangoBrawlBackpackCombineItem.js.map
