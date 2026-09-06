"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DockyardBenchItemData = exports.DangoBrawlBenchItemData = void 0;
const DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlItemBase_1 = require("../DangoBrawlItemBase");
DangoBrawlUtil_1 = require("../Util/DangoBrawlUtil");
class DangoBrawlBenchItemData extends DangoBrawlItemBase_1.DangoBrawlItemBase
{
    constructor(t; e = DangoBrawlDefine_1.EDangoBrawlRotate.Direction0)
    {
        super(t.Uid, t.ConfigId);
        this.SXl = void 0;
        this.g9v = void 0;
        this.mC = void 0;
        this.MyLastAnchor = void 0;
        this.SXl = t;
        this.mC = DangoBrawlUtil_1.DangoBrawlUtil.GetBenchDisplayRotate(t.ConfigId, e)
    }
    get MyServerData()
    {
        return this.SXl
    }
    get MyDropLguiPos()
    {
        return this.g9v
    }
    set MyDropLguiPos(t)
    {
        this.g9v = t
    }
    get MyRotation()
    {
        return this.mC
    }
    set MyRotation(t)
    {
        this.mC = t
    }
}
exports.DangoBrawlBenchItemData = DangoBrawlBenchItemData;
exports.DockyardBenchItemData = DangoBrawlBenchItemData;
//# sourceMappingURL=DangoBrawlBenchItemData.js.map
