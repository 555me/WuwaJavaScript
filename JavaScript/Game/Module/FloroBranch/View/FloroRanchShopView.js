"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchShopView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    FloroRanchCurrencyData_1 = require("../Data/FloroRanchCurrencyData"),
    FloroRanchShopItemData_1 = require("../Data/FloroRanchShopItemData"),
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchCurrencyItem_1 = require("./Item/FloroRanchCurrencyItem"),
    FloroRanchGoodsItem_1 = require("./Item/FloroRanchGoodsItem"),
    FloroRanchToyGridItem_1 = require("./Item/FloroRanchToyGridItem");
class FloroRanchShopView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.MOu = void 0, this.KRu = void 0, this.TAu = void 0, this.XRu = [], this.YRu =
            void 0, this.Juu = new Map, this.PNo = void 0, this.zqo = void 0, this.xQu = void 0, this._Xu = [
                "Farm_CardType1", "Farm_CardType3", "Farm_CardType2"
            ], this.cV_ = () => {
                var t = new FloroRanchGoodsItem_1.FloroRanchGoodsItem;
                return t.BindClickCallback(this.JRu), this.XRu.push(t), t
            }, this.rcu = async t => {
                var i = new FloroRanchToyGridItem_1.FloroRanchToyGridItem,
                    e = (i.BindClickCallback(this.kdu), this.GetItem(28)),
                    o = this.GetItem(27),
                    e = LguiUtil_1.LguiUtil.CopyItem(e, o);
                await i.CreateThenShowByActorAsync(e.GetOwner()), this.Juu.set(t, i)
            }, this.Bad = t => {
                this.GetItem(27)
                    .SetAlpha(t ? 1 : 0)
            }, this.R$c = t => {
                this.jzc(t), this.tLu(!1)
            }, this.JRu = t => {
                this.X3u(t)
            }, this.kdu = t => {
                UiManager_1.UiManager.OpenView("FloroRanchShopTipView", {
                    ToyPoint: t,
                    SellCallback: this.R$c,
                    ShowToyListCallback: this.Bad
                });
                t = this.Juu.get(t);
                t && t.SetSelectState(!1)
            }, this.zSl = () => {
                if (this.YRu) {
                    var t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData()
                        .CardLimitCount,
                        i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.OwnCardEntityCount;
                    if (t <= i) ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                        "PhrolovaFarm_AnimalMax");
                    else if (ModelManager_1.ModelManager.FloroRanchGamePlayModel.DiamondData.GetAmount() <
                        this.YRu.Price) ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                        "Farm_BuyFail");
                    else {
                        t = this.YRu.Id, i = this.YRu.Type;
                        if (i === Protocol_1.Aki.Protocol.bou.Proto_ShopToy) {
                            var e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurToyCount();
                            if (ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount <= e)
                                return void ScrollingTipsController_1.ScrollingTipsController
                                    .ShowTipsByTextId("Farm_ToyFull")
                        }
                        e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.ActivityId;
                        FloroRanchController_1.FloroRanchController.SendFloroRanchPlayShopBuyRequest(e,
                            ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId, this.TAu
                            .w5n, t, i, this.YRu.IncId, t => {
                                t && (this.InitShopItemDataList(t.flu), this.tLu(!1),
                                    ScrollingTipsController_1.ScrollingTipsController
                                    .ShowTipsByTextId("Farm_BuySuccess"), t.Edu) && (t = t.Edu.ydu
                                    .Eps, this.Cid(t))
                            })
                    }
                } else Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78, "商店没有选中商品！")
            }, this.dlo = () => {
                var t, i;
                this.TAu.D1u ? ModelManager_1.ModelManager.FloroRanchGamePlayModel.DiamondData.GetAmount() <
                    this.TAu.N2s[0].m9n ? ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsByTextId("Farm_MoneyNotEnough") : (i = (t = ModelManager_1.ModelManager
                            .FloroRanchGamePlayModel)
                        .ActivityId, FloroRanchController_1.FloroRanchController
                        .SendFloroRanchPlayRefreshShopRequest(i, t.SubInstanceId, this.TAu.w5n, t => {
                            this.InitShopItemDataList(t.flu), this.tLu(!0), this.zqo?.Play()
                        })) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                        "商店刷新 allowedRefresh 为 false")
            }, this.Ndu = () => {
                ModelManager_1.ModelManager.FloroRanchGamePlayModel.HideRecordView()
            }, this.lyt = () => {
                this.Xpd(), this.CloseMe(), this.PNo?.()
            }, this.ShopItemDataList = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIScrollViewWithScrollbarComponent],
            [6, UE.UIItem],
            [7, UE.UIButtonComponent],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText],
            [11, UE.UITexture],
            [12, UE.UIText],
            [13, UE.UIItem],
            [14, UE.UITexture],
            [15, UE.UIText],
            [16, UE.UITexture],
            [17, UE.UIText],
            [18, UE.UIText],
            [19, UE.UITexture],
            [20, UE.UITexture],
            [21, UE.UIItem],
            [22, UE.UIButtonComponent],
            [23, UE.UIText],
            [24, UE.UITexture],
            [25, UE.UIText],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [30, UE.UIText],
            [31, UE.UIItem],
            [32, UE.UITexture],
            [33, UE.UIItem],
            [34, UE.UISprite]
        ], this.BtnBindInfo = [
            [22, this.zSl],
            [1, this.dlo],
            [7, this.Ndu],
            [0, this.lyt]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [],
            e = (this.Juu.clear(), ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount);
        for (let t = 0; t < e; t++) i.push(this.rcu(t));
        await Promise.all(i), this.MOu = new FloroRanchCurrencyItem_1.FloroRanchCurrencyItem;
        var t = this.GetItem(8);
        await this.MOu.CreateThenShowByActorAsync(t.GetOwner()), this.KRu = new GenericScrollViewNew_1
            .GenericScrollViewNew(this.GetScrollViewWithScrollbar(5), this.cV_), this.zqo = this
            .GetScrollViewWithScrollbar(5)
            .Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass()), this.Qh_()
    }
    OnStart() {
        var t = this.OpenParam,
            t = (this.PNo = t.CloseCallback, t.ShopData),
            t = (this.InitShopItemDataList(t), {
                UiText: this.GetText(18),
                ViewType: 0,
                ReportType: 8,
                Style: 2
            });
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(t)
    }
    OnBeforeShow() {
        this.tLu(!0), this.$zc();
        var t = UiManager_1.UiManager.GetViewByName("FloroRanchGamePlayView");
        t && t.SetToyPanelActive(!1), this.zqo?.Play(), this.xQu.SetEnableUiBlur(!0)
    }
    OnBeforeHide() {
        var t = UiManager_1.UiManager.GetViewByName("FloroRanchGamePlayView");
        t && t.SetToyPanelActive(!0), this.xQu.SetEnableUiBlur(!1)
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(18))
    }
    Qh_() {
        this.xQu = new UE.TsUiBlur_C, this.xQu.SetEnableUiBlur(!1)
    }
    tLu(t) {
        var i, e, o = ModelManager_1.ModelManager.FloroRanchGamePlayModel.DiamondData,
            o = (this.MOu.SetCurrencyData(o), this.TAu.D1u);
        this.GetButton(1)
            ?.RootUIComp.SetUIActive(o), o && (o = this.TAu.N2s[0].m9n, e = ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.DiamondData.GetAmount() >= o, (i = this.GetText(3))
                .SetText("-" + o), i.SetChangeColor(!e, i.changeColor), o = ModelManager_1.ModelManager
                .FloroRanchModel.GetFloroRanchCurrencyConfig(2), this.SetTextureByPath(o.GetSmallIcon(), this
                    .GetTexture(2)), e = this.TAu.JOu, this.GetText(4)
                ?.ShowTextNew(0 < e ? "Farm_Edit5" : "Farm_Edit4"), this.GetItem(29)
                ?.SetUIActive(0 < e), this.GetText(30)
                ?.SetText("" + e)), this.KRu.RefreshByDataAsync(this.ShopItemDataList)
            .then(() => {
                this.Ypd(t), ControllerHolder_1.ControllerHolder.UiNavigationNewController
                    .MarkViewHandleRefreshNavigationDirty()
            })
    }
    eLu() {
        if (this.YRu) {
            var i = this.YRu.Type,
                e = (this.GetText(10)
                    ?.ShowTextNew(this.YRu.GetName()), this.GetText(18)
                    ?.SetText(this.YRu.Desc), this.SetTextureByPath(this.YRu.GetIcon(), this.GetTexture(11)),
                    i === Protocol_1.Aki.Protocol.bou.Proto_ShopToy),
                e = (this.GetItem(13)
                    ?.SetUIActive(!e), this.GetItem(31)
                    ?.SetUIActive(!1), e ? (e = this.YRu.GetToyRaceData()) && (this.SetTextureByPath(e
                            .SmallIcon, this.GetTexture(32)), this.GetItem(31)
                        ?.SetUIActive(!0)) : (e = this.YRu.GetRace(), (e = ModelManager_1.ModelManager
                        .FloroRanchModel.GetFloroRanchRaceData(e)) && (this.SetTextureByPath(e.SmallIcon,
                            this.GetTexture(14)), this.GetText(15)
                        ?.ShowTextNew(e.GetRaceName()))), this.YRu.Type === Protocol_1.Aki.Protocol.bou.Sdu),
                o = (e && (o = new FloroRanchCurrencyData_1.FloroRanchCurrencyData(3), this.SetTextureByPath(o
                            .ConfigData.GetSmallIcon(), this.GetTexture(16)), this.GetText(17)
                        ?.SetText(this.YRu.GetEarnCount()
                            .toString())), this.GetTexture(16)
                    ?.SetUIActive(e), this.GetText(17)
                    ?.SetUIActive(e), this.GetItem(33)
                    ?.SetUIActive(this.YRu.GetIsSpecialPhantom()), ModelManager_1.ModelManager
                    .FloroRanchGamePlayModel.DiamondData),
                e = this.YRu.IsSold,
                t = (e || (r = this.YRu.Price, (s = this.GetText(25))
                        .SetText("-" + r), t = o.GetAmount(), s.SetChangeColor(t < r, s.changeColor), this
                        .SetTextureByPath(o.ConfigData.GetSmallIcon(), this.GetTexture(24))), this.GetButton(22)
                    ?.RootUIComp.SetUIActive(!e), this.GetItem(21)
                    ?.SetUIActive(e), this.GetText(23)
                    ?.ShowTextNew("Farm_Edit1"), this.GetText(12)
                    ?.ShowTextNew(this._Xu[i]), this.YRu.GetQualityData()),
                r = (this.SetTextureByPath(t.GetRarityDetailCardBigBg(), this.GetTexture(19)), this
                    .SetTextureByPath(t.GetRarityDetailCardSmallBg(), this.GetTexture(20)), ModelManager_1
                    .ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData());
            if (r) {
                var s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId;
                let t;
                i === Protocol_1.Aki.Protocol.bou.Proto_ShopToy ? t = 1 : i === Protocol_1.Aki.Protocol.bou
                    .Sdu && (t = 0);
                o = void 0 !== t && r.IsSubDungeonRecommendItem(s, this.YRu.Id, t), e = this.GetSprite(34);
                o ? e?.SetUIActive(!0) : e?.SetUIActive(!1)
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78, "商店没有选中商品！")
    }
    $zc() {
        var i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.EnableToyCount;
        for (let t = 0; t < i; t++) ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetToyEntityByPoint(t) ?
            this.Cid(t) : this.jzc(t)
    }
    Cid(t) {
        var i = this.Juu.get(t);
        i && (t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetToyEntityByPoint(t), i.PlayShowAnim(t))
    }
    jzc(t) {
        t = this.Juu.get(t);
        t && t.SetInfoPanelActive(!1)
    }
    X3u(t) {
        this.YRu && this.ZRu(!1, this.YRu.IncId), (this.YRu = t) && this.ZRu(!0, t.IncId), this.eLu()
    }
    ZRu(t, i) {
        var e = this.XRu.find(t => t.Data?.IncId === i);
        e && e.SetSelectState(t)
    }
    Xpd() {
        var t, i;
        this.TAu ? (t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.ActivityId, i = ModelManager_1
                .ModelManager.FloroRanchGamePlayModel.SubInstanceId, FloroRanchController_1.FloroRanchController
                .SendFloroRanchCloseTaskRequest(t, i, this.TAu.w5n)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("FloroRanchGamePlay", 78, "商店数据为空！ 无法发送关闭任务请求")
    }
    InitShopItemDataList(t) {
        t = (this.TAu = t)
            .bMs;
        this.ShopItemDataList.length = 0;
        for (const e of t) {
            var i = this.URu(e);
            this.ShopItemDataList.push(i)
        }
    }
    Ypd(t) {
        if (0 === this.ShopItemDataList.length) this.YRu = void 0;
        else if (t) this.YRu = void 0, this.X3u(this.ShopItemDataList[0]);
        else {
            const i = this.YRu?.IncId;
            i && ((t = this.ShopItemDataList.find(t => t.IncId === i)) ? this.X3u(t) : this.X3u(this
                .ShopItemDataList[0]))
        }
    }
    URu(t) {
        switch (t.h5n) {
            case Protocol_1.Aki.Protocol.bou.Sdu:
                return new FloroRanchShopItemData_1.FloroRanchShopItemCardData(t);
            case Protocol_1.Aki.Protocol.bou.Mdu:
                return new FloroRanchShopItemData_1.FloroRanchShopItemCardGroupData(t);
            case Protocol_1.Aki.Protocol.bou.Proto_ShopToy:
                return new FloroRanchShopItemData_1.FloroRanchShopItemToyData(t);
            default:
                return void(Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78,
                    "FloroRanch商店物品类型错误", ["type", t.h5n]))
        }
    }
}
exports.FloroRanchShopView = FloroRanchShopView;
//# sourceMappingURL=FloroRanchShopView.js.map
