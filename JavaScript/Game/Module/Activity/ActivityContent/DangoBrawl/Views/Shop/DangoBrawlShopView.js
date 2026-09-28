"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlShopView = void 0;
const UE = require("ue");
MultiTextLang_1 = require("../../../../../../../Core/Define/ConfigQuery/MultiTextLang");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask");
UiTickViewBase_1 = require("../../../../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
LoopScrollView_1 = require("../../../../../Util/ScrollView/LoopScrollView");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlShopItem_1 = require("./DangoBrawlShopItem");
DangoBrawlShopItemProxy_1 = require("./DangoBrawlShopItemProxy");
class DangoBrawlShopView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.mMo = -1;
        this.DVS = (e, t, i) =>
        {
            this.k6m()
        };
        this.T3p = (e, t) =>
        {
            e === this.mMo && this.k6m()
        };
        this.AMo = () =>
        {
            this.CloseMe()
        }
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIItem]]
    }
    OnStart()
    {
        this.mMo = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(this.CNe.Id)?.ShopId ?? -1;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.lqe.SetCloseCallBack(this.AMo);
        this.Spt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(1); this.GetItem(2).GetOwner(), () => new DangoBrawlShopItem_1.DangoBrawlShopItem)
    }
    OnBeforeShow()
    {
        var e;
        0 < this.mMo && (e = ConfigManager_1.ConfigManager.PayShopConfig.GetPayShopConfig(this.mMo); this.lqe.SetCurrencyItemList(e.Money); this.lqe.SetCurrencyItemVisible(!0), ControllerHolder_1.ControllerHolder.PayShopController.SendRequestPayShopUpdate(this.mMo, !1));
        this.CNe.MarkShopRead();
        this.tEC()
    }
    OnTick(e)
    {
        this.tEC()
    }
    tEC()
    {
        var e = ModelManager_1.ModelManager.ActivityModel;
        t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime") ?? "";
        e = e?.GetRemainTimeText(this.CNe.EndOpenTime, t) ?? "";
        this.GetText(3)?.SetText(e)
    }
    OnBeforeHide()
    {
        -1 !== this.mMo && (ModelManager_1.ModelManager.PayShopModel.ReadShopItemCheckFlag(this.mMo), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.CNe.Id))
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityPayShopGoodsBuy; this.DVS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshPayShop; this.T3p)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityPayShopGoodsBuy; this.DVS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshPayShop; this.T3p)
    }
    k6m()
    {
        -1 !== this.mMo && this.RunAsyncTask(new UiAsyncTask_1.UiAsyncTask("RefreshShop", async () => this.v1g()))
    }
    async v1g()
    {
        var e = [];
        for (const i of ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.mMo))
        {
            var t = new DangoBrawlShopItemProxy_1.DangoBrawlShopItemProxy;
            t.ActivityId = this.CNe.Id, t.UpdateFromPayShopGoods(i), e.push(t)
        }
        await this.Spt.RefreshByDataAsync(e, !1, !0)
    }
}
exports.DangoBrawlShopView = DangoBrawlShopView;
//# sourceMappingURL=DangoBrawlShopView.js.map
