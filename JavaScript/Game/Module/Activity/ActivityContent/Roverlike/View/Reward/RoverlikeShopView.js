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
        this.Lfy = void 0;
        this.yvt = [];
        this.Dfy = void 0;
        this.Afy = 0;
        this.Ufy = void 0;
        this.xfy = () => new ActivityRegressTabItemPanel_1.ActivityRegressTabItemPanel;
        this.Bfy = e =>
        {
            e = this.yvt[e];
            if (void 0 !== e) return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e.TabName))
        };
        this.kfy = e =>
        {
            this.Gfy()
        };
        this.qI0 = () =>
        {
            var e = new RoverlikeShopSubTabItem_1.RoverlikeShopSubTabItem;
            return e.SetShopId(this.mMo);
            e.SetOnToggle(this.qfy), e
        };
        this.qfy = e =>
        {
            this.Afy && this.Afy !== e && this.Dfy.GetLayoutItemByKey(this.Afy)?.SetToggleState(!1);
            this.Afy = e;
            this.KFi()
        };
        this.Ofy = () => new ActivityShopGridItem_1.ActivityShopGridItem;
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
        this.mMo = this.Ffy();
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.xfy; this.kfy; this.Bfy);
        t = this.GetItem(0);
        e = (this.Lfy = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(t, e; this.I5t, !0); t.GetOwner());
        t = this.GetItem(4);
        t = (this.Dfy = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.qI0; t.GetOwner(), !1); t.SetUIActive(!1); this.GetItem(2));
        this.Ufy = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); t.GetOwner(); this.Ofy), await Promise.all([this.Lfy.CreateThenShowByActorAsync(e), 0 < this.mMo ? ControllerHolder_1.ControllerHolder.PayShopController.SendRequestPayShopUpdateAsync(this.mMo, !1) : Promise.resolve(void 0)]);
        this.Lfy.SetTabRootActive(!0), await this.ITt()
    }
    OnBeforeShow()
    {
        this.Nfy()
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
        this.Lfy && (this.Lfy.Destroy(); this.Lfy = void 0);
        this.Dfy && (this.Dfy.ClearChildren(); this.Dfy = void 0);
        this.Ufy && (this.Ufy.ClearGridProxies(); this.Ufy = void 0);
        this.yvt = []
    }
    async Nfy()
    {
        this.yvt = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("RoverlikeShopView");
        var e = this.Lfy.CreateTabItemDataByLength(this.yvt.length);
        await this.Lfy.RefreshTabItemAsync(e), 0 < this.yvt.length && this.Lfy.SelectToggleByIndex(0, !0)
    }
    Gfy()
    {
        var e = this.Hfy();
        this.Afy = e[0] ?? 0;
        this.Dfy.RefreshByData(e);
        this.Afy && this.Dfy.GetLayoutItemByKey(this.Afy)?.SetToggleState(!0);
        this.KFi()
    }
    KFi()
    {
        var e;
        this.mMo <= 0 || this.Afy <= 0 ? (this.Ufy?.ClearGridProxies(); this.jfy(!0)) : (e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.mMo; this.Afy); this.Ufy.ClearGridProxies(); this.Ufy.RefreshByDataAsync(e, !1, !0); this.jfy(e.length <= 0))
    }
    jfy(e)
    {
        this.GetItem(5)?.SetUIActive(e)
    }
    async ITt()
    {
        var e;
        this.mMo <= 0 || !this.Lfy || (e = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoMoney(this.mMo), await this.Lfy.SetCurrencyItemList(e); this.Lfy.GetCurrencyItemList()?.forEach(e =>
        {
            e.RefreshAddButtonActive();
            e.SetToPayShopFunction()
        }))
    }
    Ffy()
    {
        return (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.GetParamConfig().ShopId ?? 0
    }
    Hfy()
    {
        return this.mMo <= 0 ? [] : ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.mMo)
    }
}
exports.RoverlikeShopView = RoverlikeShopView;
//# sourceMappingURL=RoverlikeShopView.js.map
