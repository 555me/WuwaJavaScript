"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackShopRateView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlBackpackShopRateView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.DBS = [];
        this.ABS = [DangoBrawlDefine_1.EDangoBrawlTextKey.ShopQuality1Title, DangoBrawlDefine_1.EDangoBrawlTextKey.ShopQuality2Title, DangoBrawlDefine_1.EDangoBrawlTextKey.ShopQuality3Title, DangoBrawlDefine_1.EDangoBrawlTextKey.ShopQuality4Title, DangoBrawlDefine_1.EDangoBrawlTextKey.ShopQuality5Title, DangoBrawlDefine_1.EDangoBrawlTextKey.ShopDisCountRateTitle];
        this.jv1 = 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIText], [8, UE.UIText]]
    }
    async OnBeforeStartAsync()
    {
        await this.UBS();
        this.Og()
    }
    OnBeforeShow()
    {
        this.ChildPopView?.SetTitleByTextIdAndArg(DangoBrawlDefine_1.EDangoBrawlTextKey.ShopTitle)
    }
    async UBS()
    {
        this.jv1 = this.OpenParam ?? 0;
        var a = [];
        for (let e = 0; e <= 5; e++)
        {
            var i = new DangoBrawlBackpackShopRateItem;
            this.DBS.push(i), a.push(i.CreateThenShowByActorAsync(this.GetItem(e).GetOwner()))
        }
        await Promise.all(a)
    }
    Og()
    {
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoundConfigById(this.jv1);
        if (e)
        {
            var a = e.ShopRateList;
            for (let e = 0; e < a.length; e++) 0 === e || e === a.length - 1 ? this.DBS[e].SetUiActive(!1) : this.DBS[e].Refresh(a[e]; this.ABS[e]);
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), DangoBrawlDefine_1.EDangoBrawlTextKey.ShopRuleTitle), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), DangoBrawlDefine_1.EDangoBrawlTextKey.ShopRoundRules), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), DangoBrawlDefine_1.EDangoBrawlTextKey.ShopDisCountRateTitle)
        }
    }
}
exports.DangoBrawlBackpackShopRateView = DangoBrawlBackpackShopRateView;
class DangoBrawlBackpackShopRateItem extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    Refresh(e, a)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), a), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), DangoBrawlDefine_1.EDangoBrawlTextKey.ShopDisCountRate, e.toString())
    }
}
//# sourceMappingURL=DangoBrawlBackpackShopRateView.js.map
