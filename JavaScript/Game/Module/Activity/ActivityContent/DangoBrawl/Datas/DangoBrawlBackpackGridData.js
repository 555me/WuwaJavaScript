"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackGridData = void 0;
const DangoBrawlDefine_1 = require("../DangoBrawlDefine");
class DangoBrawlBackpackGridData
{
    constructor(e)
    {
        this._nv = void 0;
        this.ac = DangoBrawlDefine_1.EDangoBrawlGridEquipState.Empty;
        this.unv = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.cnv = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this._nv = e
    }
    get GridPanelPos()
    {
        return this._nv
    }
    get GridState()
    {
        return this.ac
    }
    get GridEquipBagId()
    {
        return this.unv
    }
    set GridEquipBagId(e)
    {
        e === DangoBrawlDefine_1.DangoBrawlConst.UnvalidId ? this.ac &= ~DangoBrawlDefine_1.EDangoBrawlGridEquipState.Bag : this.ac |= DangoBrawlDefine_1.EDangoBrawlGridEquipState.Bag;
        this.unv = e
    }
    get GridEquipBagItemId()
    {
        return this.cnv
    }
    set GridEquipBagItemId(e)
    {
        e === DangoBrawlDefine_1.DangoBrawlConst.UnvalidId ? this.ac &= ~DangoBrawlDefine_1.EDangoBrawlGridEquipState.BagItem : this.ac |= DangoBrawlDefine_1.EDangoBrawlGridEquipState.BagItem;
        this.cnv = e
    }
    EquipBagPackItem(e, a)
    {
        return a !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? (this.GridEquipBagItemId = e, !1) : (this.GridEquipBagId = e, !0)
    }
    UnEquipBagPackItem(e)
    {
        return e !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? (this.GridEquipBagItemId = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId, !1) : (this.GridEquipBagId = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId, !0)
    }
    IsCanEquipBagPackItem(e)
    {
        return e !== DangoBrawlDefine_1.EDangoBrawlTemplateType.Bag ? 0 != (this.ac & DangoBrawlDefine_1.EDangoBrawlGridEquipState.Bag) && 0 == (this.ac & DangoBrawlDefine_1.EDangoBrawlGridEquipState.BagItem) : 0 == (this.ac & DangoBrawlDefine_1.EDangoBrawlGridEquipState.Bag)
    }
}
exports.DangoBrawlBackpackGridData = DangoBrawlBackpackGridData;
//# sourceMappingURL=DangoBrawlBackpackGridData.js.map
