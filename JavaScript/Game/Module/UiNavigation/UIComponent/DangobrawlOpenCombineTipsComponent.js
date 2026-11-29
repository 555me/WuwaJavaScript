"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangobrawlOpenCombineTipsComponent = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangoBrawlInterface_1 = require("../../Activity/ActivityContent/DangoBrawl/DangoBrawlInterface");
DangoBrawlCombineUtil_1 = require("../../Activity/ActivityContent/DangoBrawl/Util/DangoBrawlCombineUtil");
DangobrawlHotKeyComponentBase_1 = require("./DangobrawlHotKeyComponentBase");
class DangobrawlOpenCombineTipsComponent extends DangobrawlHotKeyComponentBase_1.DangobrawlHotKeyComponentBase
{
    ShouldShow()
    {
        var e = this.UOM();
        return void 0 === this.CurrentSelection && 0 < e && DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.HasCombineInfo(e)
    }
    OnRelease(e)
    {
        var n, o;
        r = this.CurrentHovered;
        void 0 === r || r.Id <= 0 || (n = this.UOM()) <= 0 || !DangoBrawlCombineUtil_1.DangoBrawlCombineUtil.HasCombineInfo(n) || (o = r.Source !== DangoBrawlDefine_1.EDragSourceKind.Shop, UiManager_1.UiManager.OpenView("DangoBrawlCombineView", Object.assign(new DangoBrawlInterface_1.DangoBrawlCombineViewOpenData,
        {
            FocusConfigId: n,
            AllowCombine: o,
            FocusUid: o ? r.Id : 0,
            UseActData: !0,
            ShowIntoSelf: !0,
            ShowSelfIntoOther: !0
        })))
    }
    UOM()
    {
        var e = this.CurrentHovered;
        n = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        if (void 0 === e || e.Id <= 0 || void 0 === n) return DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        switch (e.Source)
        {
            case DangoBrawlDefine_1.EDragSourceKind.Bag:
                return n.BagpackData?.GetItem(e.Id)?.MyConfigId ?? DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
            case DangoBrawlDefine_1.EDragSourceKind.Bench:
                return n.BenchData?.GetItem(e.Id)?.MyConfigId ?? DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
            case DangoBrawlDefine_1.EDragSourceKind.Shop:
                return this.BOM(e.Id);
            default:
                return DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
        }
    }
    BOM(e)
    {
        var n = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData;
        return void 0 !== n && 0 <= (e = n.GetShopGoodsSlotIndex(e)) && e < n.ShopSlots.length ? n.ShopSlots[e].mOs?.v9n ?? DangoBrawlDefine_1.DangoBrawlConst.UnvalidId : DangoBrawlDefine_1.DangoBrawlConst.UnvalidId
    }
}
exports.DangobrawlOpenCombineTipsComponent = DangobrawlOpenCombineTipsComponent;
//# sourceMappingURL=DangobrawlOpenCombineTipsComponent.js.map
