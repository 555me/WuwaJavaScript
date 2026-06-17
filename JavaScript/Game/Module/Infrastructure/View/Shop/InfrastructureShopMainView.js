"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InfrastructureShopMainView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    InfrastructureDefine_1 = require("../../InfrastructureDefine"),
    InfrastructureShopItem_1 = require("./InfrastructureShopItem"),
    InfrastructureShopMenuItem_1 = require("./InfrastructureShopMenuItem");
class InfrastructureShopMainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.qVl = 0, this.dqc = new PopupCaptionItem_1.PopupCaptionItem, this.U6m =
            void 0, this.x6m = void 0, this.B6m = e => {
                this.U6m.GetLayoutItemList()
                    .forEach(e => {
                        e.Level === this.qVl && e.SetDeselect()
                    }), this.qVl = e, this.k6m()
            }, this.YFi = () => {
                this.k6m()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIScrollViewWithScrollbarComponent],
            [4, UE.UIItem]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshGoods, this.YFi)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshGoods, this.YFi)
    }
    THm() {
        return ConfigManager_1.ConfigManager.InfrastructureConfig.GetAllLevelConfigs()
            .filter(e => 1 < e.Level)
            .map(e => e.Level)
            .sort((e, t) => e - t)
    }
    async OnBeforeStartAsync() {
        await ControllerHolder_1.ControllerHolder.PayShopController.SendRequestPayShopInfo(!0), await Promise
            .all([this.dqc.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.bHm()]), await this.cQa(), this.O6m()
    }
    async cQa() {
        this.dqc.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.dqc.SetHelpBtnActive(!1), await this.dqc.SetCurrencyItemList([InfrastructureDefine_1
            .INFR_SHOP_CURRENCY_ID
        ])
    }
    async bHm() {
        this.U6m = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), () => {
            var e = new InfrastructureShopMenuItem_1.InfrastructureShopMenuItem;
            return e.SetOnClickToggleItem(this.B6m), e
        }), await this.U6m.RefreshByDataAsync(this.THm())
    }
    O6m() {
        this.x6m = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(3), () => {
            return new InfrastructureShopItem_1.InfrastructureShopItem
        })
    }
    OnStart() {
        ModelManager_1.ModelManager.InfrastructureModel.RefreshShopHasNewRedDot(), this.qVl = this.THm()[0],
            this.k6m(), this.RHm(), this.U6m.GetLayoutItemList()
            .forEach(e => {
                e.Level === this.qVl && e.SetSelect()
            })
    }
    k6m() {
        var e = ModelManager_1.ModelManager.InfrastructureModel.GetShopDataList(this.qVl);
        this.x6m.RefreshByData(e)
    }
    RHm() {}
}
exports.InfrastructureShopMainView = InfrastructureShopMainView;
//# sourceMappingURL=InfrastructureShopMainView.js.map
