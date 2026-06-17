"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayExchangePopView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiResourceManager_1 = require("../../../Ui/LguiResourceManager"),
    NumberSelectComponent_1 = require("../../Common/NumberSelect/NumberSelectComponent"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    CommonCurrencyItemListComponent_1 = require("../../Common/CommonCurrencyItemListComponent"),
    GameplayShopUtil_1 = require("./GameplayShopUtil"),
    COLOR = "FED12E";
class GameplayExchangePopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ViewProxy = void 0, this.ResellTimerId = void 0, this.ShopItem = void 0, this
            .WGe = void 0, this.M3p = void 0, this.RefreshReSellText = () => {
                this.ViewProxy && (this.ViewProxy.OnResellTimeRefresh(), this.RefreshLockText())
            }, this.Pgi = () => {
                this.CloseMe()
            }, this.KGe = i => {
                var t = this.ViewProxy?.ExchangeTableTextId,
                    t = t && !StringUtils_1.StringUtils.IsEmpty(t) ? t : "Text_BugCount_Text";
                return new LguiUtil_1.TableTextArgNew(t, i)
            }, this.QGe = i => {
                this.ViewProxy.BuyCount = i, this.RefreshPriceInfo()
            }, this.Ldu = () => {
                this.CloseMe()
            }, this.Htu = () => {
                this.ViewProxy && this.ViewProxy.OnConfirmButtonClick(this.GetViewId())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.Ldu],
            [7, this.Htu]
        ]
    }
    async OnBeforeStartAsync() {
        if (this.ViewProxy = this.OpenParam, this.ViewProxy) {
            const t = new CustomPromise_1.CustomPromise;
            LguiResourceManager_1.LguiResourceManager.LoadPrefabByResourceId(this.ViewProxy.ShopItemResource,
                void 0, i => {
                    this.ShopItem = this.ViewProxy.ShopItemCreate(), this.ShopItem.CreateThenShowByActor(i);
                    i = this.GetItem(2);
                    this.ShopItem.GetOriginalItem()
                        .SetUIParent(i), t.SetResult(!0)
                }), await t.Promise
        }
    }
    OnStart() {
        var i;
        this.ViewProxy && (this.WGe = new NumberSelectComponent_1.NumberSelectComponent(this.GetItem(9)), i = {
                MaxNumber: this.ViewProxy.MaxBuyCount,
                GetExchangeTableText: this.KGe,
                ValueChangeFunction: this.QGe
            }, this.WGe.Init(i), this.RefreshNumberSelectComponentButtonState(), this.GetItem(13)
            .SetUIActive(!0))
    }
    OnBeforeShow() {
        this.RefreshView()
    }
    OnBeforeDestroy() {
        this.WGe.Destroy(), this.ShopItem.Destroy(), this.RemoveResellTimer()
    }
    RefreshView() {
        this.RefreshShopItem(), this.RefreshDescribeText(), this.RefreshConfirmButtonState(), this
            .RefreshPriceInfo(), this.RefreshCurrency(), this.RefreshLockText(), this
            .RefreshNumberSelectComponentButtonState(), this.RefreshTipTitleItem()
    }
    RefreshShopItem() {
        this.ViewProxy && this.ViewProxy.ShopItemRefresh && this.ViewProxy.ShopItemRefresh()
    }
    RefreshDescribeText() {
        this.ViewProxy && GameplayShopUtil_1.GameplayShopUtil.SetText(this.GetText(5), this.ViewProxy
            .DescribeTextData)
    }
    RefreshConfirmButtonState() {
        var i = this.ViewProxy.CheckConfirmButtonCanInteract();
        this.GetButton(7)
            .SetSelfInteractive(i)
    }
    RefreshPriceInfo() {
        var i, t, e;
        this.ViewProxy && (this.SetItemIcon(this.GetTexture(3), this.ViewProxy.CurrencyId), i = this.GetText(4),
            t = this.ViewProxy.BuyCount * this.ViewProxy.Price, e = this.ViewProxy.CheckMoneyEnough(), i
            .SetText(t.toString()), i.SetChangeColor(!e, i.changeColor))
    }
    RefreshLimitText() {
        var i, t;
        this.ViewProxy && (i = this.GetText(16), t = this.ViewProxy.LimitTextItemVisible, i.SetUIActive(t),
            t) && (GameplayShopUtil_1.GameplayShopUtil.SetText(i, this.ViewProxy.LimitTextData), i.SetColor(UE
                .Color.FromHex(COLOR)))
    }
    RefreshCurrency() {
        var i;
        this.ViewProxy && (i = new UiAsyncTask_1.UiAsyncTask("RefreshCurrency", async () => this.WDg()), this
            .RunAsyncTask(i))
    }
    async WDg() {
        if (this.ViewProxy) {
            var t = this.ChildPopView.PopItem,
                e = this.ViewProxy.CurrencyItemResourceId;
            let i;
            if (e) {
                var s = t.GetCostParent();
                if (!s) return;
                this.M3p || (this.M3p = new CommonCurrencyItemListComponent_1.CommonCurrencyItemListComponent(
                    s)), this.M3p.SetResourceId(e), await this.M3p.SetCurrencyItemList(this.ViewProxy
                    .CurrencyIdList), i = this.M3p.GetCurrencyItemList()
            } else await t.SetCurrencyItemList(this.ViewProxy.CurrencyIdList), i = t.GetCurrencyComponent()
                .GetCurrencyItemList();
            if (i)
                for (const h of i) h.SetBeforeButtonFunction(this.Pgi), h.SetToPayShopFunction()
        }
    }
    RefreshLockText() {
        var i;
        this.RemoveResellTimer(), this.ViewProxy && (i = this.ViewProxy.LockItemVisible, this.GetItem(11)
            .SetUIActive(i), i && (i = this.GetText(12), GameplayShopUtil_1.GameplayShopUtil.SetText(i, this
                .ViewProxy.LockTextData)), 0 < this.ViewProxy.ReSellTime) && (this.ResellTimerId =
            TimerSystem_1.RealTimeTimerSystem.Delay(this.RefreshReSellText, this.ViewProxy.ReSellTime *
                CommonDefine_1.MILLIONSECOND_PER_SECOND))
    }
    RemoveResellTimer() {
        void 0 !== this.ResellTimerId && (TimerSystem_1.RealTimeTimerSystem.Remove(this.ResellTimerId), this
            .ResellTimerId = void 0)
    }
    RefreshLeftTimeText() {
        var i, t;
        this.ViewProxy && (this.GetItem(15)
            .SetUIActive(this.ViewProxy.LeftTimeItemVisible), this.ViewProxy.LeftTimeItemVisible) && (i =
            this.GetText(14), GameplayShopUtil_1.GameplayShopUtil.SetText(i, this.ViewProxy
                .LeftTimeDescTextData), i = this.ViewProxy.LeftTimeTextVisible, (t = this.GetText(16))
            .SetUIActive(i), i) && GameplayShopUtil_1.GameplayShopUtil.SetText(t, this.ViewProxy
            .LeftTimeTextData)
    }
    RefreshTipTitleItem() {
        this.ViewProxy && (this.GetItem(8)
            .SetUIActive(this.ViewProxy.TipTitleItemVisible), this.ViewProxy.TipTitleItemVisible) && (this
            .RefreshLimitText(), this.RefreshLeftTimeText())
    }
    RefreshNumberSelectComponentButtonState() {
        this.WGe.GetIfLimit() && (this.WGe.SetAddReduceButtonActive(!0), this.WGe.SetAddReduceButtonInteractive(
            !1))
    }
}
exports.GameplayExchangePopView = GameplayExchangePopView;
//# sourceMappingURL=GameplayExchangePopView.js.map
