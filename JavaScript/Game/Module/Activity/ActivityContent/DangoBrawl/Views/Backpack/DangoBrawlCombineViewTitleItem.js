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
        this.vCM = void 0;
        this.yCM = 0;
        this.SCM = !1;
        this.eGS = () =>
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
        this.vCM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.eGS, !0)
    }
    async RefreshAsync(i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.Title);
        this.MCM(i), await this.vCM.RefreshByDataAsync(i.RowDataList)
    }
    GetFirstNavigationItem()
    {
        if (void 0 !== this.vCM) return this.vCM.ScrollToGridIndex(0, !1);
        this.vCM.UnsafeGetGridProxy(0)?.GetRootItem()
    }
    RefreshGridSelection()
    {
        if (void 0 !== this.vCM)
        {
            var e = this.vCM.GetDisplayGridStartIndex();
            t = this.vCM.GetDisplayGridNum();
            if (!(e < 0 || t <= 0))
                for (let i = e; i < e + t; i++) this.vCM.UnsafeGetGridProxy(i)?.RefreshGridSelection()
        }
    }
    MCM(i)
    {
        var e, t, s;
        r = this.GetLoopScrollViewComponent(1)?.RootUIComp;
        void 0 !== r && (this.SCM || (this.yCM = r.GetHeight(); this.SCM = !0); e = i.RowDataList.length; s = i.LoopItemInterval; t = i.LoopLimitNum; s = this.yCM * e + (e - 1) * s; r.SetHeight(0 < t && t < e ? i.LoopMaxHeight : s))
    }
}
exports.DangoBrawlCombineViewTitleItem = DangoBrawlCombineViewTitleItem;
//# sourceMappingURL=DangoBrawlCombineViewTitleItem.js.map
