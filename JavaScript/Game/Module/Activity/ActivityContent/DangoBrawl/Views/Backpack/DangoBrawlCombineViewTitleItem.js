"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCombineViewTitleItem = exports.DangoBrawlCombineViewTitleData = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlCombineViewListItem_1 = require("./DangoBrawlCombineViewListItem");
class DangoBrawlCombineViewTitleData
{
    constructor()
    {
        this.Title = "";
        this.RowDataList = []
    }
}
exports.DangoBrawlCombineViewTitleData = DangoBrawlCombineViewTitleData;
class DangoBrawlCombineViewTitleItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.eGS = () =>
        {
            var e = new DangoBrawlCombineViewListItem_1.DangoBrawlCombineViewListItem;
            return e.OnCombineClick = this.OnCombineClick;
            e.OnGridClick = this.OnGridClick;
            e.IsGridSelected = this.IsGridSelected, e
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIVerticalLayout], [2, UE.UIItem]]
    }
    OnStart()
    {
        this.cT1 = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(1); this.eGS)
    }
    Refresh(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Title);
        this.cT1.RefreshByData(e.RowDataList)
    }
    RefreshGridSelection()
    {
        for (const e of this.cT1?.GetLayoutItemList() ?? []) e.RefreshGridSelection()
    }
}
exports.DangoBrawlCombineViewTitleItem = DangoBrawlCombineViewTitleItem;
//# sourceMappingURL=DangoBrawlCombineViewTitleItem.js.map
