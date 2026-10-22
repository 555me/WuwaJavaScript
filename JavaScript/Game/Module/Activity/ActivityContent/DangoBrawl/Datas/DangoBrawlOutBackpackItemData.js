"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOutBackpackItemData = void 0;
const DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlInterface_1 = require("../DangoBrawlInterface");
DangoBrawlItemBase_1 = require("../DangoBrawlItemBase");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
class DangoBrawlOutBackpackItemData extends DangoBrawlItemBase_1.DangoBrawlItemBase
{
    constructor(t, e; a = DangoBrawlDefine_1.EDangoBrawlRotate.Direction0)
    {
        super(void 0 === e ? 0 : t, e ?? t);
        this.Kry = new DangoBrawlInterface_1.PanelPos(0, 0);
        this.Qry = [];
        this.Xry = [];
        this.s8S = DangoBrawlDefine_1.EDangoBrawlRotate.Direction0;
        e = e ?? t;
        this.s8S = a;
        this.Qry = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(e, a);
        this.Xry = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(e, a)
    }
    get LeftTopPos()
    {
        return this.Kry
    }
    set LeftTopPos(t)
    {
        this.Kry = t
    }
    get PanelPosList()
    {
        return this.Qry
    }
    get StarPanelPosList()
    {
        return this.Xry
    }
    get Rotate()
    {
        return this.s8S
    }
    set Rotate(t)
    {
        this.s8S = t;
        this.Qry = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(this.MyConfigId, t);
        this.Xry = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(this.MyConfigId, t)
    }
}
exports.DangoBrawlOutBackpackItemData = DangoBrawlOutBackpackItemData;
//# sourceMappingURL=DangoBrawlOutBackpackItemData.js.map
