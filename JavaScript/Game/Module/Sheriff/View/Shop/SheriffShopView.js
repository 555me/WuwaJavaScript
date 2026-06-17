"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffShopView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    SheriffShopItems_1 = require("./SheriffShopItems");
class SheriffShopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yL0 = [], this.qVl = 0, this.dqc = new PopupCaptionItem_1.PopupCaptionItem,
            this.U6m = void 0, this.x6m = void 0, this.sGe = () => {
                return new SheriffShopItems_1.SheriffShopItem
            }, this.B6m = e => {
                this.U6m.GetLayoutItemList()
                    .forEach(e => {
                        e.Level === this.qVl && e.SetDeselect()
                    }), this.qVl = e, this.k6m()
            }, this.nAc = () => {
                this.k6m(), this.rD0()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [2, UE.UILoopScrollViewComponent],
            [3, UE.UIItem],
            [1, UE.UIText],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGoods, this.nAc)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods, this.nAc)
    }
    async OnBeforeStartAsync() {
        await ControllerHolder_1.ControllerHolder.PayShopController.SendRequestPayShopInfo(!0), await Promise
            .all([this.dqc.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.bHm()]), await this.cQa(), this.x6m = new LoopScrollView_1.LoopScrollView(
                this.GetLoopScrollViewComponent(2), this.GetItem(3)
                .GetOwner(), this.sGe)
    }
    OnStart() {
        this.k6m(), this.rD0(), this.U6m.GetLayoutItemList()
            .forEach(e => {
                e.Level === this.qVl && e.SetSelect()
            })
    }
    async cQa() {
        this.dqc.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.dqc.SetHelpBtnActive(!1);
        var e = ModelManager_1.ModelManager.PayShopModel.GetPayShopInfoMoney(ModelManager_1.ModelManager
            .SheriffModel.ShopId);
        await this.dqc.SetCurrencyItemList(e)
    }
    async bHm() {
        this.yL0 = ModelManager_1.ModelManager.PayShopModel.GetPayShopTabIdList(ModelManager_1.ModelManager
                .SheriffModel.ShopId, !1), this.yL0.sort((e, t) => e - t), this.qVl = this.yL0[0], this.U6m =
            new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), () => {
                    var e = new SheriffShopItems_1.SheriffShopMenuItem;
                    return e.SetOnClickToggleItem(this.B6m), e
                }, this.GetItem(5)
                .GetOwner()), await this.U6m.RefreshByDataAsync(this.yL0)
    }
    k6m() {
        var e = ModelManager_1.ModelManager.SheriffModel.GetShopDataList(this.qVl);
        this.x6m.RefreshByData(e)
    }
    rD0() {
        var {
            Spent: e,
            AllNum: t
        } = ModelManager_1.ModelManager.SheriffModel.GetShopGoodsPriceInfo();
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), "Sheriff_Shop_2", e, t)
    }
}
exports.SheriffShopView = SheriffShopView;
//# sourceMappingURL=SheriffShopView.js.map
