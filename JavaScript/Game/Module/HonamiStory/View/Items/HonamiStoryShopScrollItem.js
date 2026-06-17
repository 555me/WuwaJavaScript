"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.HonamiStoryShopScrollItem = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
class HonamiStoryShopScrollItem extends UiPanelBase_1.UiPanelBase
{

    constructor(e, t, i, r)
    {

        super();
        this.i6c = r;
        this.LoopScrollView = void 0;
        this.ZHe = void 0;
        this.HOi = void 0;
        this.r6c = 0;
        this.t3i = (e, t, i) =>
        {

            t = this.yff(t);
            this.LoopScrollView.RefreshByDataAsync(t, !1, !0)
        };
        this.Z1l = () =>
        {

            var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(131);
            e.FunctionMap.set(1, () =>
            {

                UiManager_1.UiManager.CloseViewById(this.r6c)
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Activity", 27, "PayShop:DockyardBuyTabView 商品VersionCode不同步,打开弹窗")
        };
        this.sGe = () =>
        {

            return new this.i6c
        };
        this.ZHe = e;
        this.HOi = t;
        this.r6c = i
    }
    AddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGoods; this.t3i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShopVersionCodeChange; this.Z1l)
    }
    RemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods; this.t3i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShopVersionCodeChange; this.Z1l)
    }
    OnStart()
    {

        this.LoopScrollView = new LoopScrollView_1.LoopScrollView(this.ZHe; this.HOi.GetOwner(); this.sGe);
        this.AddEventListener()
    }
    yff(e)
    {

        var t = [];
        for (const r of ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(e))
        {

            var i = r;
            i.IfCanBuy() && t.push(i)
        }
        return t
    }
    async Refresh(e)
    {

        e = this.yff(e);
        await this.LoopScrollView.RefreshByDataAsync(e, !1, !0)
    }
    OnBeforeDestroy()
    {

        this.RemoveEventListener()
    }
}
exports.HonamiStoryShopScrollItem = HonamiStoryShopScrollItem;
//# sourceMappingURL=HonamiStoryShopScrollItem.js.map
