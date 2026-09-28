"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NormalExtraItemIdProxy = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class NormalExtraItemIdProxy
{
    constructor(r)
    {
        this.OQt = r;
        this.Xji = 0
    }
    GetExtraItemId()
    {
        return this.Xji
    }
    GetExtraItemIdReplaceOverride()
    {}
    SetExtraItemId(r, e)
    {
        var t = this.OQt.GetRouletteListSaveData();
        t.ExtraItemId = r, ControllerHolder_1.ControllerHolder.RouletteController.SaveRouletteDataRequest(t, e)
    }
    ApplyServerSnapshot(r)
    {
        this.Xji = r
    }
}
exports.NormalExtraItemIdProxy = NormalExtraItemIdProxy;
//# sourceMappingURL=NormalExtraItemIdProxy.js.map
