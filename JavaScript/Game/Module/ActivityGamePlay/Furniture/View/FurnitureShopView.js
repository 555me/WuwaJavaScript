"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FurnitureShopView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonDropDown_1 = require("../../../Common/DropDown/CommonDropDown"),
    OneTextDropDownItem_1 = require("../../../Common/DropDown/Item/OneText/OneTextDropDownItem"),
    OneTextTitleItem_1 = require("../../../Common/DropDown/Item/OneText/OneTextTitleItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FurnitureShopExchangePopViewProxy_1 = require("../Data/FurnitureShopExchangePopViewProxy"),
    FurnitureShopScrollItem_1 = require("./FurnitureShopScrollItem");
class FurnitureShopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.mMo = 0, this.nBg = void 0, this.S9t = [], this.PopupCaption = void 0, this
            .C1g = void 0, this.p1g = void 0, this.k6m = () => {
                var e = new UiAsyncTask_1.UiAsyncTask("RefreshShop", this.v1g);
                this.RunAsyncTask(e)
            }, this.v1g = async () => {
                this.nBg && await this.C1g.Refresh(this.mMo, this.nBg)
            }, this.y1g = (e, i) => {
                this.nBg = this.S9t[e], this.k6m()
            }, this._5e = () => {
                ControllerHolder_1.ControllerHolder.FurnitureController
                .SetAllFurnitureShopItemRedDotAsRead(), this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UILoopScrollViewComponent],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            e = (this.mMo = e.ShopId, ConfigManager_1.ConfigManager.PayShopConfig.GetPayShopConfig(this.mMo)),
            i = (this.PopupCaption = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.PopupCaption
                .SetCloseCallBack(this._5e), this.PopupCaption.SetHelpBtnActive(!1), this.S9t = ConfigManager_1
                .ConfigManager.FurnitureConfig.GetFurnitureFilterConfigList(), this.p1g = new CommonDropDown_1
                .CommonDropDown(this.GetItem(5), e => new OneTextDropDownItem_1.OneTextDropDownItem(e), e =>
                    new OneTextTitleItem_1.OneTextTitleItem(e)), this.p1g.SetOnSelectCall(this.y1g), this.p1g
                .SetShowType(0), this.GetLoopScrollViewComponent(3)),
            t = this.GetItem(4);
        this.C1g = new FurnitureShopScrollItem_1.FurnitureShopScrollItem(i, t), await Promise.all([this.C1g
            .CreateThenShowByActorAsync(i.GetOwner()), this.PopupCaption.SetCurrencyItemList(e.Money),
            this.p1g.Init(), ControllerHolder_1.ControllerHolder.PayShopController
            .SendRequestPayShopUpdateAsync(this.mMo, !1)
        ]), this.p1g.InitScroll(this.S9t, e => {
            return new LguiUtil_1.TableTextArgNew(e.Name ?? "")
        }, 0)
    }
    OnBeforeShow() {
        this.PauseTimeDilation(), this.KQm(), this.S1g(), this.sjg()
    }
    OnAfterShow() {
        var e, i = this.OpenParam;
        0 < i.GoodsId && (e = new FurnitureShopExchangePopViewProxy_1.FurnitureShopExchangePopViewProxy, i =
            ModelManager_1.ModelManager.PayShopModel.GetPayShopGoods(i.GoodsId)) && (e
            .UpdateFromPayShopGoods(i), UiManager_1.UiManager.OpenView("GameplayExchangePopView", e))
    }
    OnBeforeHide() {
        this.ResumeTimeDilation(), this.XQm(), this.ajg()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActivityPayShopGoodsBuy, this.k6m)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActivityPayShopGoodsBuy, this.k6m)
    }
    PauseTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("FurnitureShopView")
    }
    ResumeTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("FurnitureShopView")
    }
    KQm() {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e && ControllerHolder_1.ControllerHolder.CreatureController.SetActorVisible(e.Entity, !1, !0, !0,
            "FurnitureShopView")
    }
    XQm() {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e && ControllerHolder_1.ControllerHolder.CreatureController.SetActorVisible(e.Entity, !0, !0, !0,
            "FurnitureShopView")
    }
    sjg() {
        var e = this.OpenParam;
        e && e.UseSpareShopNpc && ModelManager_1.ModelManager.FurnitureModel.FurnitureEntityVisibleManager
            .EnableSpareShopNpcEntity()
    }
    ajg() {
        var e = this.OpenParam;
        e && e.UseSpareShopNpc && ModelManager_1.ModelManager.FurnitureModel.FurnitureEntityVisibleManager
            .DisableSpareShopNpcEntity()
    }
    S1g() {
        var e, i, t = this.OpenParam;
        t && t.NpcEntityId && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.NpcName), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(2), t.NpcDesc), i = ModelManager_1.ModelManager
            .CreatureModel.GetEntityByPbDataId(t.NpcEntityId)) && (e = i.Entity.GetComponent(202), i = i
            .Entity.GetComponent(49), e?.PlayPerformMontage(2, {
                MontagePath: i?.GetMontageResPathByName(t.NpcStartMontagePath)
            }))
    }
}
exports.FurnitureShopView = FurnitureShopView;
//# sourceMappingURL=FurnitureShopView.js.map
