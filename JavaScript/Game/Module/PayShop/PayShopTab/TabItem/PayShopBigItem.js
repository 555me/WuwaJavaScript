"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PayShopBigItem = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
HelpController_1 = require("../../../Help/HelpController");
PayItemController_1 = require("../../../PayItem/PayItemController");
PayItemDefine_1 = require("../../../PayItem/PayItemDefine");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
PayShopGoods_1 = require("../../PayShopData/PayShopGoods");
PayShopDefine_1 = require("../../PayShopDefine");
PayShopExtraTagItem_1 = require("./PayShopExtraTagItem");
PayShopTagItem_1 = require("./PayShopTagItem");
NORMALCOLOR = "FFEF6FFF";
REDCOLOR = "F55E66FF";
class PayShopBigItem extends GridProxyAbstract_1.GridProxyAbstract
    {

        constructor()
        {

            super(...arguments);
            this.Pe = void 0;
            this.U71 = void 0;
            this.B71 = new Map;
            this.G3i = void 0;
            this.C3i = !1;
            this.E3i = 0;
            this.k71 = !0;
            this.O71 = 0;
            this.ckn = "";
            this.q71 = 0;
            this.lFg = () =>
            {};
            this.$Fg = void 0;
            this.OHp = [20, 21];
            this.FHp = [22, 23];
            this.NHp = [24, 25];
            this.R3i = () =>
            {

                this.Pe && this.IsUiActiveInHierarchy() && (this.RefreshCommonItem(); this.RefreshRechargeItem(); this.G71(); this.iFi(); this.pJd(); this.F71(); this.RefreshRedDot(); this.Pe instanceof PayShopGoods_1.PayShopGoods) && (this.N71(this.Pe) || this.V71(this.Pe)) && this.TryEmitRefreshTips()
            };
            this.USe = t =>
            {

                this.Pe instanceof PayShopGoods_1.PayShopGoods || t.PayItemId !== this.Pe.PayItemId || (this.Pe.CanSpecialBonus = !1; this.Refresh(this.Pe, !1, 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:ShopItem 充值成功,道具到账", ["订单号", t.OrderId], ["道具id", t.ItemId], ["道具数量", t.ItemCount]))
            };
            this.j71 = () =>
            {

                HelpController_1.HelpController.OpenHelpById(PayShopDefine_1.MONTH_CARD_HELP_ID)
            };
            this.jbe = () =>
            {

                this.Pe instanceof PayItemDefine_1.PayItemData ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:ShopItem 点击充值", ["Id";
this.Pe.PayItemId]), PayItemController_1.PayItemController.SdkPay(this.Pe.PayItemId); this.lFg(this.Pe)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Shop", 10, "PayShop:ShopItem 点击商品", ["Id";
this.Pe.GetGoodsData().Id]), ControllerHolder_1.ControllerHolder.PayShopController.OpenBuyViewByGoodsId(this.Pe))
            }
        }
        OnRegisterComponent()
        {

            this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UIText], [4, UE.UIText], [5, UE.UIText], [6, UE.UIText], [7, UE.UIButtonComponent], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText], [12, UE.UIItem], [11, UE.UIItem], [13, UE.UITexture], [14, UE.UITexture], [15, UE.UIItem], [16, UE.UIText], [17, UE.UIText], [18, UE.UITexture], [19, UE.UITexture], [20, UE.UIItem], [21, UE.UIItem], [22, UE.UIItem], [23, UE.UIItem], [24, UE.UIItem], [25, UE.UIItem]];
            this.BtnBindInfo = [[7;
this.j71], [0;
this.jbe]]
        }
        OnStart()
        {

            this.GetButton(0).SetCanClickWhenDisable(!0);
            this.GetItem(9)?.SetUIActive(!1);
            this.GetTexture(14).SetUIActive(!1)
        }
        OnBeforeShow()
        {

            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.DiscountShopTimerRefresh; this.R3i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPayItemSuccess; this.USe)
        }
        SetOnClickRechargeCallback(t)
        {

            this.lFg = t
        }
        Refresh(t, i, s)
        {

            var e;
            t && ((this.Pe = t) instanceof PayShopGoods_1.PayShopGoods ? (this.U71 = t.ConvertToPayShopBaseSt(); e = t.GetCountDownData(); this.k71 = 0 !== e[2]; this.O71 = e[0]; this.C3i = t.HasDiscount(); this.E3i = t.GetDiscountNew()) : this.U71 = ModelManager_1.ModelManager.PayItemModel.ConvertPayItemDataToPayShopItemBaseSt(t); this.GetText(3).SetText(this.U71.ItemName); e = this.GetTexture(2), "" !== this.U71.StageImage ? (t = this.U71.StageImage; this.SetTextureByPath(t, e)) : this.SetItemIcon(e; this.U71.ItemId); this.k3i(this.U71.Quality; this.U71.QualityType); this.pB1(this.U71.Quality; this.U71.QualityType); t = ConfigManager_1.ConfigManager.PayShopConfig.GetMonthCardShopId(); this.GetButton(7).RootUIComp.SetUIActive(this.U71.Id === t); e = this.GetTexture(13); t = this.U71.PriceData; this.U71.IsDirect || 0 === t.NowPrice ? e.SetUIActive(!1) : (e.SetUIActive(!0); this.SetItemIcon(e, t.CurrencyId)); this.G71(); this.iFi(); this.pJd(); this.F71(); this.RefreshRedDot(); this.RefreshCommonItem(); this.RefreshRechargeItem())
        }
        k3i(t, i)
        {

            t = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(t);
            let s = "";
            e = "";
            h = "";
            h = 0 === i ? (s = t.PayShopQualityTexture; e = t.PayShopQualityLightTexture, t.PayShopLineColor) : (s = t.PayShopItemQualityTexture; e = t.PayShopItemQualityLightTexture, t.PayShopItemLineColor);
            this.SetTextureByPath(s; this.GetTexture(1));
            this.SetTextureByPath(e; this.GetTexture(19));
            this.GetTexture(18).SetColor(UE.Color.FromHex(h))
        }
        RefreshCommonItem()
        {

            !this.Pe || this.Pe instanceof PayItemDefine_1.PayItemData || (this.$71(this.Pe); this.H71(this.Pe); this.U3i(this.Pe); this.B2t(this.Pe); this.Wqg(this.Pe))
        }
        RefreshRechargeItem()
        {

            !this.Pe || this.Pe instanceof PayShopGoods_1.PayShopGoods || (this.W71(this.Pe); this.EBg(this.Pe))
        }
        U3i(s)
            {

                var t;
                0 !== this.q71 ? this.B71.get(11)?.SetUiActive(!1) : (t = s.HasDiscount(); this.Q71(11, t, () =>
                        {

                            var t = this.B71.get(11);
                            i = s.GetDiscountNew();
                            i = (t?.SetText(StringUtils_1.StringUtils.Format("+{

                                    0
                                } % ",i.toString())),s.IsLimitGoods()&&s.IsSoldOut()||!s.IfCanBuy());
                                t?.SetMaskVisible(i)
                            }))
                    }
                    Wqg(t)
                    {

                        this.Q71(12; t.GetIfShowTotalTopUpScore(), () =>
                        {})
                    }
                    EBg(t)
                    {

                        this.Q71(12; t.GetIfShowTotalTopUpScore(), () =>
                        {})
                    }
                    B2t(t)
                    {

                        var t = t.GetCountDownData();
                        i = (this.O71 = t[0], t[1]);
                        0 === t[2] ? (this.GetItem(9).SetUIActive(!1); this.GetTexture(14).SetUIActive(!1)) : this.w6e(i)
                    }
                    w6e(t)
                    {

                        this.GetItem(9).SetUIActive(!0);
                        this.GetTexture(14).SetUIActive(!0);
                        var i = this.GetText(10);
                        "string" == typeof t ? i.SetText(t) : LguiUtil_1.LguiUtil.SetLocalText(i, t.TextId, t.TimeValue)
                    }
                    H71(t)
                    {

                        var i = t.IsLimitGoods() && t.IsSoldOut();
                        i = (this.Q71(9, i, () =>
                        {

                            this.B71.get(9)?.SetText(t.GetDownTipsText())
                        }, !1), !t.IfCanBuy());
                        this.Q71(10, i, () =>
                        {

                            this.B71.get(10)?.SetText(t.GetDownTipsText())
                        }, !1)
                    }
                    $71(s)
                    {

                        const e = s.GetDiscountLabel();
                        this.q71 !== e && (this.Q71(this.q71, !1, () =>
                        {}); this.q71 = e);
                        var t = 0 < e && s.InLabelShowTime();
                        this.Q71(this.q71, t, () =>
                        {

                            var t = ConfigManager_1.ConfigManager.PayShopConfig.GetShopDiscountLabel(e);
                            i = this.B71.get(this.q71);
                            t = (i?.SetTextByTextId(t), s.IsLimitGoods() && s.IsSoldOut() || !s.IfCanBuy());
                            i?.SetMaskVisible(t)
                        })
                    }
                    W71(t)
                    {

                        var i = t.CanSpecialBonus;
                        i = (this.Q71(8, i, () =>
                        {

                            this.B71.get(8)?.SetTextByTextId("Text_FirstBonus2_Text", t.SpecialBonusItemCount)
                        }), 0 < t.BonusItemCount && !i);
                        this.Q71(7, i, () =>
                        {

                            this.B71.get(7)?.SetTextByTextId("Text_DefaultBonus_Text", t.BonusItemCount)
                        })
                    }
                    pJd()
                    {

                        var t, i;
                        ModelManager_1.ModelManager.PayShopModel.BusinessCompliance ? (i = 0 < (t = this.U71.GachaAverageCount ? this.U71.GachaAverageCount() : 0); this.GetItem(15).SetUIActive(i), i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(16), "DisclaimerNumText", t.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17), "DisclaimerText"; this.U71.GachaPrice ? this.U71.GachaPrice() : ""))) : this.GetItem(15).SetUIActive(!1)
                    }
                    Q71(t, i, s; e = !0)
                    {

                        var h = this.B71.get(t);
                        i && !h && (this.$Fg = this.WFg(t, s, e)), h?.SetUiActive(i), h instanceof PayShopExtraTagItem_1.PayShopExtraTagItem && i && (t = {}; this.Pe instanceof PayShopGoods_1.PayShopGoods ? t.PayShopGoodsId = this.Pe.GetGoodsId() : this.Pe instanceof PayItemDefine_1.PayItemData && (t.PayItemId = this.Pe.PayItemId), h.Refresh(t)), s()
                    }
                    async WFg(t, i; s = !0)
                    {

                        if (this.$Fg && await this.$Fg, !this.B71.get(t))
                        {

                            var e = new(PayShopDefine_1.payShopTagTypeToExtraConstructor.get(t) ?? PayShopTagItem_1.PayShopTagItem);
                            t = (this.B71.set(t, e), PayShopDefine_1.payShopTagTypeToResourceId[t]);
                            s = s ? this.GetItem(12) : this.GetItem(11);
                            await e.CreateThenShowByResourceIdAsync(t, s), e instanceof PayShopExtraTagItem_1.PayShopExtraTagItem && (t = {}; this.Pe instanceof PayShopGoods_1.PayShopGoods ? t.PayShopGoodsId = this.Pe.GetGoodsId() : this.Pe instanceof PayItemDefine_1.PayItemData && (t.PayItemId = this.Pe.PayItemId), e.Refresh(t));
                            for (const r of PayShopDefine_1.payShopTagSortList)
                            {

                                var h = this.B71.get(r);
                                h && h.GetRootItem().SetAsLastHierarchy()
                            }
                        }
                        i()
                    }
                    G71()
                    {

                        var t = this.GetText(6);
                        i = this.U71.PriceData;
                        i && i.OriginalPrice && i.InDiscountTime ? (t.SetUIActive(!0); t.SetText(`<s>${

i.OriginalPrice.toString()
}</s>`)) : t.SetUIActive(!1)
                    }
                    iFi()
                    {

                        let t = NORMALCOLOR;
                        var i, s;
                        !this.U71.IsDirect && this.U71.PriceData.OwnNumber() < this.U71.PriceData.NowPrice && (t = REDCOLOR);
                        this.G3i && this.G3i === this.U71.PriceData && this.ckn === t || (this.ckn = t; this.G3i = this.U71?.PriceData; i = this.GetText(5); this.U71.IsDirect ? (s = this.U71.GetDirectPriceTextFunc?.()) && (i.SetText(s); i.SetColor(UE.Color.FromHex(t))) : (0 === (s = this.U71.PriceData).NowPrice ? i.ShowTextNew("ShopDiscountLabel_4") : i.SetText(s.NowPrice.toString()); i.SetColor(UE.Color.FromHex(t))))
                    }
                    F71()
                    {

                        var t = this.GetText(4);
                        i = this.U71.GetShopTipsText?.();
                        2 === this.O71 || StringUtils_1.StringUtils.IsEmpty(i) ? t.SetUIActive(!1) : (t.SetUIActive(!0); t.SetText(i))
                    }
                    RefreshRedDot()
                    {

                        this.U71.RedDotExistFunc ? this.GetItem(8).SetUIActive(this.U71.RedDotExistFunc()) : this.GetItem(8).SetUIActive(!1)
                    }
                    pB1(t, i)
                    {

                        let s = [];
                        e = [];
                        e = 1 === i ? (s = this.NHp, [...this.OHp, ...this.FHp]) : 4 === t ? (s = this.OHp, [...this.FHp, ...this.NHp]) : (s = this.FHp, [...this.OHp, ...this.NHp]);
                        for (const h of s) this.GetItem(h)?.SetUIActive(!0);
                        for (const r of e) this.GetItem(r)?.SetUIActive(!1)
                    }
                    OnBeforeHide()
                    {

                        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.DiscountShopTimerRefresh; this.R3i), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPayItemSuccess; this.USe)
                    }
                    N71(t)
                    {

                        t = t.GetCountDownData()[2];
                        return 0 === t && this.k71 ? !(this.k71 = !1) : 0 !== t && !this.k71 && (this.k71 = !0)
                    }
                    V71(t)
                    {

                        var i = t.HasDiscount();
                        return i && !this.C3i ? this.C3i = !0 : !i && this.C3i ? !(this.C3i = !1) : !(!(i = t.GetDiscountNew()) || i === this.E3i || (this.E3i = i, 0))
                    }
                    TryEmitRefreshTips()
                    {

                        ControllerHolder_1.ControllerHolder.PayShopController.ClosePayShopGoodDetailPopView(), ControllerHolder_1.ControllerHolder.ConfirmBoxController.CheckIsConfirmBoxOpen() || this.Pe instanceof PayItemDefine_1.PayItemData || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshPayShop; this.Pe.PayShopId, !0)
                    }
                }
                exports.PayShopBigItem = PayShopBigItem;
                //# sourceMappingURL=PayShopBigItem.js.map
