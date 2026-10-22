"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineViewTitleItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView");
DangoBrawlCombineViewListItem_1 = require("./DangoBrawlCombineViewListItem");
class DangoBrawlCombineViewTitleItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.T2M = void 0;
        this.R2M = 0;
        this.w2M = !1;
        this.wQS = () =>
        {
            var i = new DangoBrawlCombineViewListItem_1.DangoBrawlCombineViewListItem;
            return i.OnCombineClick = this.OnCombineClick;
            i.OnGridClick = this.OnGridClick;
            i.IsGridSelected = this.IsGridSelected, i
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem]]
    }
    OnStart()
    {
        this.T2M = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.wQS, !0)
    }
    async RefreshAsync(i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.Title);
        this.L2M(i), await this.T2M.RefreshByDataAsync(i.RowDataList)
    }
    GetFirstNavigationItem()
    {
        if (void 0 !== this.T2M) return this.T2M.ScrollToGridIndex(0, !1);
        this.T2M.UnsafeGetGridProxy(0)?.GetRootItem()
    }
    RefreshGridSelection()
    {
        if (void 0 !== this.T2M)
        {
            var e = this.T2M.GetDisplayGridStartIndex();
            t = this.T2M.GetDisplayGridNum();
            if (!(e < 0 || t <= 0))
                for (let i = e; i < e + t; i++) this.T2M.UnsafeGetGridProxy(i)?.RefreshGridSelection()
        }
    }
    L2M(i)
    {
        var e, t, s;
        r = this.GetLoopScrollViewComponent(1)?.RootUIComp;
        void 0 !== r && (this.w2M || (this.R2M = r.GetHeight(); this.w2M = !0); e = i.RowDataList.length; s = i.LoopItemInterval; t = i.LoopLimitNum; s = this.R2M * e + (e - 1) * s; r.SetHeight(0 < t && t < e ? i.LoopMaxHeight : s))
    }
}
exports.DangoBrawlCombineViewTitleItem = DangoBrawlCombineViewTitleItem;
//# sourceMappingURL=DangoBrawlCombineViewTitleItem.js.map
