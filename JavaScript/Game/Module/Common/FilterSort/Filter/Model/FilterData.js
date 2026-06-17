"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FilterItemData = void 0;
class FilterItemData
{

    constructor(t = 0; s = void 0; i = void 0)
    {

        this.FilterId = t;
        this.Content = s;
        this.xst = i;
        this.rDt = !0;
        this.NeedChangeColor = !1;
        this.ChangeColor = void 0
    }
    SetIsShowIcon(t)
    {

        this.rDt = t
    }
    GetIconPath()
    {

        if (this.rDt) return this.xst
    }
}
exports.FilterItemData = FilterItemData;
//# sourceMappingURL=FilterData.js.map
