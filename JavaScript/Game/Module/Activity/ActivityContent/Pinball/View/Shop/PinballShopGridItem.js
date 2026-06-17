"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballShopGridItem = void 0;
const PinballShopItem_1 = require("./PinballShopItem");
class PinballShopGridItem extends PinballShopItem_1.PinballShopItem
{

    constructor()
    {

        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0
    }
    Refresh(e, t, s)
    {

        super.RefreshByData(e)
    }
    Clear()
    {}
    OnSelected(e)
    {}
    OnDeselected(e)
    {}
    GetKey(e, t)
    {

        return t
    }
}
exports.PinballShopGridItem = PinballShopGridItem;
//# sourceMappingURL=PinballShopGridItem.js.map
