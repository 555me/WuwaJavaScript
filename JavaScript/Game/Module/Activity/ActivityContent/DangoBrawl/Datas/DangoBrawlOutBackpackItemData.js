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
        this.Uiy = new DangoBrawlInterface_1.PanelPos(0, 0);
        this.xiy = [];
        this.Biy = [];
        this.UPS = DangoBrawlDefine_1.EDangoBrawlRotate.Direction0;
        e = e ?? t;
        this.UPS = a;
        this.xiy = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(e, a);
        this.Biy = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(e, a)
    }
    get LeftTopPos()
    {
        return this.Uiy
    }
    set LeftTopPos(t)
    {
        this.Uiy = t
    }
    get PanelPosList()
    {
        return this.xiy
    }
    get StarPanelPosList()
    {
        return this.Biy
    }
    get Rotate()
    {
        return this.UPS
    }
    set Rotate(t)
    {
        this.UPS = t;
        this.xiy = DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(this.MyConfigId, t);
        this.Biy = DangoBrawlUtil_1.DangoBrawlUtil.RotateStarPanelPosList(this.MyConfigId, t)
    }
}
exports.DangoBrawlOutBackpackItemData = DangoBrawlOutBackpackItemData;
//# sourceMappingURL=DangoBrawlOutBackpackItemData.js.map
