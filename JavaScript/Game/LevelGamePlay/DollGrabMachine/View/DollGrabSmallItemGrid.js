"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabSmallItemGrid = void 0;
const SmallItemGrid_1 = require("../../../Module/Common/SmallItemGrid/SmallItemGrid");
class DollGrabSmallItemGrid extends SmallItemGrid_1.SmallItemGrid
{
    constructor()
    {
        super(...arguments);
        this.ScrollViewDelegate = void 0;
        this.GridIndex = 0;
        this.DisplayIndex = 0
    }
    Refresh(e)
    {
        e = {
            Type: 4,
            Data: e,
            ItemConfigId: e.ItemId,
            BottomText: e.Count.toString()
        };
        this.Apply(e)
    }
    Clear()
    {}
    OnSelected(e)
    {}
    OnDeselected(e)
    {}
    GetKey(e, t)
    {
        return this.GridIndex
    }
}
exports.DollGrabSmallItemGrid = DollGrabSmallItemGrid;
//# sourceMappingURL=DollGrabSmallItemGrid.js.map
