"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloatLightForestMarkItem = void 0;
const FloatLightForestMarkItemView_1 = require("../MarkItemView/FloatLightForestMarkItemView");
ConfigMarkItem_1 = require("./ConfigMarkItem");
class FloatLightForestMarkItem extends ConfigMarkItem_1.ConfigMarkItem
{

    constructor()
    {

        super(...arguments);
        this.IsStreaming = !1
    }
    GetMarkItemViewType()
    {

        return 32
    }
    CreateView()
    {

        return new FloatLightForestMarkItemView_1.FloatLightForestMarkItemView(this)
    }
    GetInteractiveFlag()
    {

        return !1
    }
}
exports.FloatLightForestMarkItem = FloatLightForestMarkItem;
//# sourceMappingURL=FloatLightForestMarkItem.js.map
