"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ItemTipsModel = void 0;
const Info_1 = require("../../../../Core/Common/Info");
ModelBase_1 = require("../../../../Core/Framework/ModelBase");
class ItemTipsModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.gxt = void 0;
        this.SharpTempOpenParam = void 0;
        this.AOf = 0
    }
    get DebugCacheTipsItemId()
    {

        return this.AOf
    }
    SetCurrentItemTipsData(e)
    {

        this.gxt = e, !Info_1.Info.IsBuildShipping && e && (this.AOf = e.ConfigId)
    }
    GetCurrentItemTipsData()
    {

        return this.gxt
    }
}
exports.ItemTipsModel = ItemTipsModel;
//# sourceMappingURL=ItemTipsModel.js.map
