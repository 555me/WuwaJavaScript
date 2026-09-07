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
        this.AgM = void 0;
        this.UgM = 0;
        this.BgM = !1;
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
        this.AgM = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.eGS, !0)
    }
    Refresh(i)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), i.Title);
        this.xgM(i);
        this.AgM.RefreshByData(i.RowDataList)
    }
    RefreshGridSelection()
    {
        if (void 0 !== this.AgM)
        {
            var e = this.AgM.GetDisplayGridStartIndex();
            t = this.AgM.GetDisplayGridNum();
            if (!(e < 0 || t <= 0))
                for (let i = e; i < e + t; i++) this.AgM.UnsafeGetGridProxy(i)?.RefreshGridSelection()
        }
    }
    xgM(i)
    {
        var e, t, s;
        r = this.GetLoopScrollViewComponent(1)?.RootUIComp;
        void 0 !== r && (this.BgM || (this.UgM = r.GetHeight(); this.BgM = !0); e = i.RowDataList.length; s = i.LoopItemInterval; t = i.LoopLimitNum; s = this.UgM * e + (e - 1) * s; r.SetHeight(0 < t && t < e ? i.LoopMaxHeight : s))
    }
}
exports.DangoBrawlCombineViewTitleItem = DangoBrawlCombineViewTitleItem;
//# sourceMappingURL=DangoBrawlCombineViewTitleItem.js.map
