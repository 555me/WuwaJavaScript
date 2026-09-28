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
        this.Ady = void 0;
        this.yvt = [];
        this.xdy = void 0;
        this.Bdy = 0;
        this.kdy = void 0;
        this.Gdy = () => new ActivityRegressTabItemPanel_1.ActivityRegressTabItemPanel;
        this.qdy = e =>
        {
            e = this.yvt[e];
            if (void 0 !== e) return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e.TabName))
        };
        this.Ody = e =>
        {
            this.Fdy()
        };
        this.qI0 = () =>
        {
            var e = new RoverlikeShopSubTabItem_1.RoverlikeShopSubTabItem;
            return e.SetShopId(this.mMo);
            e.SetOnToggle(this.Ndy), e
        };
        this.Ndy = e =>
        {
            this.Bdy && this.Bdy !== e && this.xdy.GetLayoutItemByKey(this.Bdy)?.SetToggleState(!1);
            this.Bdy = e;
            this.KFi()
        };
        this.Vdy = () => new ActivityShopGridItem_1.ActivityShopGridItem;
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
        this.mMo = this.Hdy();
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.Gdy; this.Ody; this.qdy);
        t = this.GetItem(0);
        e = (this.Ady = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(t, e; this.I5t, !0); t.GetOwner());
        t = this.GetItem(4);
        t = (this.xdy = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.qI0; t.GetOwner(), !1); t.SetUIActive(!1); this.GetItem(2));
        this.kdy = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); t.GetOwner(); this.Vdy), await Promise.all([this.Ady.CreateThenShowByActorAsync(e), 0 < this.mMo ? ControllerHolder_1.ControllerHolder.PayShopController.SendRequestPayShopUpdateAsync(this.mMo, !1) : Promise.resolve(void 0)]);
        this.Ady.SetTabRootActive(!0), await this.ITt()
    }
    OnBeforeShow()
    {
        this.jdy()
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
        this.Ady && (this.Ady.Destroy(); this.Ady = void 0);
        this.xdy && (this.xdy.ClearChildren(); this.xdy = void 0);
        this.kdy && (this.kdy.ClearGridProxies(); this.kdy = void 0);
        this.yvt = []
    }
    async jdy()
    {
        this.yvt = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("RoverlikeShopView");
        var e = this.Ady.CreateTabItemDataByLength(this.yvt.length);
        await this.Ady.RefreshTabItemAsync(e), 0 < this.yvt.length && this.Ady.SelectToggleByIndex(0, !0)
    }
    Fdy()
    {
        var e = this.Wdy();
        this.Bdy = e[0] ?? 0;
        this.xdy.RefreshByData(e);
        this.Bdy && this.xdy.GetLayoutItemByKey(this.Bdy)?.SetToggleState(!0);
        this.KFi()
    }
    KFi()
    {
        var e;
        this.mMo <= 0 || this.Bdy <= 0 ? (this.kdy?.ClearGridProxies(); this.Kdy(!0)) : (e = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.mMo; this.Bdy); this.kdy.ClearGridProxies(); this.kdy.RefreshByDataAsync(e, !1, !0); this.Kdy(e.length <= 0))
    }
    Kdy(e)
    {
        this.GetItem(5)?.SetUIActive(e)
    }
    async ITt()
    {
        var e;
        this.mMo <= 0 || !this.Ady || (e = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoMoney(this.mMo), await this.Ady.SetCurrencyItemList(e); this.Ady.GetCurrencyItemList()?.forEach(e =>
        {
            e.RefreshAddButtonActive();
            e.SetToPayShopFunction()
        }))
    }
    Hdy()
    {
        return (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.GetParamConfig().ShopId ?? 0
    }
    Wdy()
    {
        return this.mMo <= 0 ? [] : ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(this.mMo)
    }
}
exports.RoverlikeShopView = RoverlikeShopView;
//# sourceMappingURL=RoverlikeShopView.js.map
