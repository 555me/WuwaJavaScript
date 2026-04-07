"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballShopView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask"),
    UiTimeDilation_1 = require("../../../../../../Ui/Base/UiTimeDilation"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew"),
    PinballShopItemProxy_1 = require("../../Data/PinballShopItemProxy"),
    PinballShopRowItem_1 = require("./PinballShopRowItem"),
    MAX_ITEMS_PER_ROW = 5;
class PinballShopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.mMo = 0, this.PopupCaption = void 0, this.xqe = void 0, this.k6m = () => {
            var e = new UiAsyncTask_1.UiAsyncTask("RefreshShop", this.v1g);
            this.RunAsyncTask(e)
        }, this.v1g = async () => {
            var i = [];
            for (const r of ModelManager_1.ModelManager.PayShopModel.GetPayShopTabData(this.mMo)) {
                var e = new PinballShopItemProxy_1.PinballShopItemProxy;
                e.UpdateFromPayShopGoods(r), i.push(e)
            }
            var t = [];
            for (let e = 0; e < i.length; e += MAX_ITEMS_PER_ROW) t.push(i.slice(e, e + MAX_ITEMS_PER_ROW));
            await this.xqe.RefreshByDataAsync(t, !0)
        }, this._5e = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIScrollViewWithScrollbarComponent],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.mMo = ModelManager_1.ModelManager.PinballModel?.ActivityData?.ShopId ?? 0;
        var e = ConfigManager_1.ConfigManager.PayShopConfig.GetPayShopConfig(this.mMo),
            i = (this.PopupCaption = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.PopupCaption.SetCloseCallBack(this._5e), this.PopupCaption.SetHelpBtnActive(!1), this.GetScrollViewWithScrollbar(1)),
            t = this.GetItem(2),
            r = t.GetOwner();
        this.xqe = new GenericScrollViewNew_1.GenericScrollViewNew(i, () => new PinballShopRowItem_1.PinballShopRowItem, r, !1), t.SetUIActive(!1), this.PopupCaption.SetCurrencyItemResourceId("UiItem_CostBtn"), await Promise.all([this.PopupCaption.SetCurrencyItemList(e.Money), ControllerHolder_1.ControllerHolder.PayShopController.SendRequestPayShopUpdateAsync(this.mMo, !1)])
    }
    OnBeforeShow() {
        this.PauseTimeDilation(), this.KQm(), this.k6m()
    }
    OnBeforeHide() {
        this.ResumeTimeDilation(), this.XQm()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityPayShopGoodsBuy, this.k6m)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityPayShopGoodsBuy, this.k6m)
    }
    PauseTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("PinballShopView")
    }
    ResumeTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("PinballShopView")
    }
    KQm() {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e && ControllerHolder_1.ControllerHolder.CreatureController.SetActorVisible(e.Entity, !1, !0, !0, "PinballShopView")
    }
    XQm() {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e && ControllerHolder_1.ControllerHolder.CreatureController.SetActorVisible(e.Entity, !0, !0, !0, "PinballShopView")
    }
}
exports.PinballShopView = PinballShopView;
//# sourceMappingURL=PinballShopView.js.map