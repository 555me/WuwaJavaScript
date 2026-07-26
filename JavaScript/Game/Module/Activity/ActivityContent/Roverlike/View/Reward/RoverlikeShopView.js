"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeShopView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
CommonTabComponentData_1 = require("../../../../../Common/TabComponent/CommonTabComponentData");
CommonTabData_1 = require("../../../../../Common/TabComponent/CommonTabData");
CommonTabTitleData_1 = require("../../../../../Common/TabComponent/CommonTabTitleData");
TabComponentWithCaptionItem_1 = require("../../../../../Common/TabComponent/TabComponentWithCaptionItem");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
ActivityShopGridItem_1 = require("../../../Common/ActivityShopGridItem");
ActivityRegressTabItemPanel_1 = require("../../../Regress/Panels/ActivityRegressTabItemPanel");
RoverlikeShopSubTabItem_1 = require("./RoverlikeShopSubTabItem");
class RoverlikeShopView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.mMo = 0;
        this.yWv = void 0;
        this.yvt = [];
        this.EWv = void 0;
        this.IWv = 0;
        this.TWv = void 0;
        this.RWv = () => new ActivityRegressTabItemPanel_1.ActivityRegressTabItemPanel;
        this.LWv = e =>
        {
            e = this.yvt[e];
            if (void 0 !== e) return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e.TabName))
        };
        this.wWv = e =>
        {
            this.bWv()
        };
        this.qI0 = () =>
        {
            var e = new RoverlikeShopSubTabItem_1.RoverlikeShopSubTabItem;
            return e.SetShopId(this.mMo);
            e.SetOnToggle(this.PWv), e
        };
        this.PWv = e =>
        {
            this.IWv && this.IWv !== e && this.EWv.GetLayoutItemByKey(this.IWv)?.SetToggleState(!1);
            this.IWv = e;
            this.KFi()
        };
        this.AWv = () => new ActivityShopGridItem_1.ActivityShopGridItem;
        this.t3i = () =>
        {
            this.KFi();
            this.ITt()
        };
        this.I5t = () =>
        {
            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIHorizontalLayout], [4, UE.UIItem], [5, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.mMo = this.UWv();
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.RWv; this.wWv; this.LWv);
        t = this.GetItem(0);
        e = (this.yWv = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(t, e; this.I5t, !0); t.GetOwner());
        t = this.GetItem(4);
        t = (this.EWv = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.qI0; t.GetOwner(), !1); t.SetUIActive(!1); this.GetItem(2));
        this.TWv = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); t.GetOwner(); this.AWv), await Promise.all([this.yWv.CreateThenShowByActorAsync(e), 0 < this.mMo ? ControllerHolder_1.ControllerHolder.PayShopController.SendRequestPayShopUpdateAsync(this.mMo, !1) : Promise.resolve(void 0)]);
        this.yWv.SetTabRootActive(!0), await this.ITt()
    }
    OnBeforeShow()
    {
        this.DWv()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGoods; this.t3i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshPayShop; this.t3i)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods; this.t3i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshPayShop; this.t3i)
    }
    OnBeforeDestroy()
    {
        this.yWv && (this.yWv.Destroy(); this.yWv = void 0);
        this.EWv && (this.EWv.ClearChildren(); this.EWv = void 0);
        this.TWv && (this.TWv.ClearGridProxies(); this.TWv = void 0);
        this.yvt = []
    }
    async DWv()
    {
        this.yvt = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("RoverlikeShopView");
        var e = this.yWv.CreateTabItemDataByLength(this.yvt.length);
        await this.yWv.RefreshTabItemAsync(e), 0 < this.yvt.length && this.yWv.SelectToggleByIndex(0, !0)
    }
    bWv()
    {
        var e = this.BWv();
        this.IWv = e[0] ?? 0;
        this.EWv.RefreshByData(e);
        this.IWv && this.EWv.GetLayoutItemByKey(this.IWv)?.SetToggleState(!0);
        this.KFi()
    }
    KFi()
    {
        var e;
        this.mMo <= 0 || this.IWv <= 0 ? (this.TWv?.ClearGridProxies(); this.kWv(!0)) : (e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.mMo; this.IWv); this.TWv.ClearGridProxies(); this.TWv.RefreshByDataAsync(e, !1, !0); this.kWv(e.length <= 0))
    }
    kWv(e)
    {
        this.GetItem(5)?.SetUIActive(e)
    }
    async ITt()
    {
        var e;
        this.mMo <= 0 || !this.yWv || (e = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoMoney(this.mMo), await this.yWv.SetCurrencyItemList(e); this.yWv.GetCurrencyItemList()?.forEach(e =>
        {
            e.RefreshAddButtonActive();
            e.SetToPayShopFunction()
        }))
    }
    UWv()
    {
        return (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.GetParamConfig().ShopId ?? 0
    }
    BWv()
    {
        return this.mMo <= 0 ? [] : ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.mMo)
    }
}
exports.RoverlikeShopView = RoverlikeShopView;
//# sourceMappingURL=RoverlikeShopView.js.map
