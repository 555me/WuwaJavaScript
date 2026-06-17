"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ItemExpiredAutoConvertTipsView = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
ButtonItem_1 = require("../../Common/Button/ButtonItem");
CommonItemSmallItemGrid_1 = require("../../Common/ItemGrid/CommonItemSmallItemGrid");
LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView");
class ItemExpiredAutoConvertTipsView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.Pe = void 0;
        this.hRa = void 0;
        this.ZAt = void 0;
        this.bxp = void 0;
        this.wxp = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.Pe = this.OpenParam;
        this.hRa = new ButtonItem_1.ButtonItem;
        this.ZAt = new ButtonItem_1.ButtonItem, await this.hRa.CreateThenShowByActorAsync(this.GetItem(3).GetOwner()), await this.ZAt.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.Pe.OnCancelCallBack && this.hRa.SetFunction(t =>
        {

            this.Pe.OnCancelCallBack(t);
            this.CloseMe()
        });
        this.Pe.OnConfirmCallBack && this.ZAt.SetFunction(t =>
        {

            this.Pe.OnConfirmCallBack(t);
            this.CloseMe()
        });
        this.Pe.CancelButtonText && this.hRa.SetLocalTextNew(this.Pe.CancelButtonText);
        this.Pe.ConfirmButtonText && this.ZAt.SetLocalTextNew(this.Pe.ConfirmButtonText);
        this.bxp = new ConvertShowItem, await this.bxp.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
        this.wxp = new ConvertShowItem, await this.wxp.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    OnBeforeShow()
    {

        this.hRa.SetActive(void 0 !== this.Pe.OnCancelCallBack);
        this.bxp.Refresh(this.Pe.BeforeTitleText; this.Pe.BeforeItemList);
        this.wxp.Refresh(this.Pe.AfterTitleText; this.Pe.AfterItemList);
        this.GetText(0).ShowTextNew(this.Pe.TitleText)
    }
}
exports.ItemExpiredAutoConvertTipsView = ItemExpiredAutoConvertTipsView;
class ConvertShowItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.JPt = void 0;
        this.cHe = () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem]]
    }
    OnStart()
    {

        this.JPt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(); this.cHe)
    }
    Refresh(t, i)
    {

        this.JPt?.RefreshByDataAsync(i);
        this.GetText(0).ShowTextNew(t)
    }
}
//# sourceMappingURL=ItemExpiredAutoConvertTipsView.js.map
