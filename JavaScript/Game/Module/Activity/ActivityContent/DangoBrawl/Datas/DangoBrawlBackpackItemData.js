"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackItemData = void 0;
const DangoBrawlItemBase_1 = require("../DangoBrawlItemBase");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
class DangoBrawlBackpackItemData extends DangoBrawlItemBase_1.DangoBrawlItemBase
{
    constructor(t)
    {
        super(t.Uid, t.ConfigId);
        this.SXl = void 0;
        this.dnv = void 0;
        this.mnv = [];
        this.Kuv = [];
        this.vYl = void 0;
        this.MyLastAnchor = void 0;
        this.SXl = t;
        this.vYl = t.Rotate;
        this.dnv = t.GetPosInPanel();
        this.mnv = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(t.ConfigId, t.Rotate);
        this.Kuv = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(t.ConfigId, t.Rotate)
    }
    get MyPanelPosList()
    {
        return this.mnv
    }
    get MyStarPanelPosList()
    {
        return this.Kuv
    }
    get MyLeftTopPos()
    {
        return this.dnv
    }
    set MyLeftTopPos(t)
    {
        this.dnv = t
    }
    get MyRotation()
    {
        return this.vYl
    }
    set MyRotation(t)
    {
        this.vYl = t;
        this.mnv = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(this.SXl.ConfigId, t);
        this.Kuv = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(this.SXl.ConfigId, t)
    }
}
exports.DangoBrawlBackpackItemData = DangoBrawlBackpackItemData;
//# sourceMappingURL=DangoBrawlBackpackItemData.js.map
