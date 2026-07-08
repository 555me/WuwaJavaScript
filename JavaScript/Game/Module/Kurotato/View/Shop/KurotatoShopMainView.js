"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoShopMainView = void 0;
const UE = require("ue");
IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
KurotatoCommonPopupPanel_1 = require("../AttrSelect/KurotatoCommonPopupPanel");
KurotatoWeaponSmallItemGrid_1 = require("../Components/KurotatoWeaponSmallItemGrid");
KurotatoShopSelectCard_1 = require("./KurotatoShopSelectCard");
class KurotatoShopMainView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.OcC = new KurotatoCommonPopupPanel_1.KurotatoCommonPopupPanel;
        this.UdC = void 0;
        this.xdC = void 0;
        this.cav = !1;
        this.HTv = {
            UpgradeSelectionIds: new Set,
            ArrowIncIds: new Set,
            BagPairArrowIncIds: new Set
        };
        this.BdC = t =>
        {
            var e = ModelManager_1.ModelManager.KurotatoModel.GetShopData();
            if (!e.some(e => e.IJg === t && e.LJg))
            {
                e = e.find(e => e.IJg === t);
                if (e?.E5s && this.hD0(e.E5s.L8n)) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Kurotato_Item_Quantity_Max");
                else
                {
                    if (e?.wJg)
                    {
                        var r = ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData();
                        i = ModelManager_1.ModelManager.KurotatoModel.GetActivityConfig()?.WeaponCount ?? r.length;
                        e = e.wJg.zys;
                        if (r.length >= i && !ModelManager_1.ModelManager.KurotatoModel.CanComposeWeapon(e)) return r = this.umv() ? "Kurotato_Weapon_CouldSynthesis" : "Kurotato_Weapon_Quantity_Max", void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(r)
                    }
                    ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoShopProductSelect(t)
                }
            }
        };
        this.HcC = () =>
        {
            this.kdC();
            this.qdC();
            this.I$p()
        };
        this.IyC = () =>
        {
            this.OdC();
            this.kdC();
            this.hCv();
            this.UDv()
        };
        this.J60 = e =>
        {
            this.OdC(e);
            this.hCv()
        };
        this.tNo = () =>
        {
            this.I$p()
        };
        this.DUv = () =>
        {
            this.I$p()
        };
        this.CDf = () =>
        {
            for (const e of this.UdC?.GetLayoutItemList() ?? []) e.RefreshCurrencyState();
            this.qdC()
        };
        this.FcC = () =>
        {
            var e = ModelManager_1.ModelManager.KurotatoModel;
            t = e.GetShopData();
            0 < t.length && t.every(e => !e.LJg && e.bJg) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("ErrorCode_KurotatoShopReflashFail_Text") : e.BattleData.GetCurrencyCount() < e.GetRefreshCost() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Kurotato_Insufficient_Gold_Coins") : (this.cav = !0, ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoShopRewardRefresh().then(e =>
            {
                e || (this.cav = !1)
            }))
        };
        this.BH1 = () =>
        {
            ModelManager_1.ModelManager.KurotatoModel.HideShopNotBuyConfirmBox || !this.CR0() ? ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoEndShopStep(!1) : this.pR0(!1)
        };
        this.vR0 = e =>
        {
            ModelManager_1.ModelManager.KurotatoModel.HideShopNotBuyConfirmBox = e
        };
        this.TyC = (t, e, r) =>
        {
            this.xdC.GetLayoutItemByIndex(r)?.SetSelected(!1);
            var r = ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData();
            i = r.map(e => (
            {
                CardType: 0,
                SelectId: e.IncId
            }));
            UiManager_1.UiManager.OpenView("KurotatoPopupItemDetailView",
            {
                Index: r.findIndex(e => e.IncId === t.IncId),
                CardData: i,
                Price: r.map(e => e.SellPrice)
            }, (e, t) =>
            {
                e && this.AddChildViewById(t)
            })
        };
        this.PM0 = (e, t) =>
        {
            if (1 === t)
                for (const r of this.UdC.GetLayoutItemList()) r.GetSelectionId() !== e && r.ClearBuildTagSelection()
        };
        this.Ngv = (e, t, r) =>
        {
            if (t)
            {
                this.OcC.ShowAttrPreview(r);
                for (const i of this.UdC?.GetLayoutItemList() ?? []) i.GetSelectionId() !== e && i.ClearAttrPreviewSelection()
            }
            else this.OcC.ClearAttrPreview()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIHorizontalLayout], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UIText], [8, UE.UIText], [9, UE.UIButtonComponent], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIText], [13, UE.UIHorizontalLayout], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem]];
        this.BtnBindInfo = [[6;
this.FcC]];
        this.BtnBindInfo.push([9;
this.BH1])
    }
    async OnBeforeStartAsync()
    {
        this.GdC();
        this.PdC(), await Promise.all([this.KcC()])
    }
    async KcC()
    {
        await this.OcC.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.OcC.SetCloseCb(() =>
        {
            UiManager_1.UiManager.OpenView("KurotatoPauseView")
        });
        this.OcC.SetHelpButtonCallBack(() =>
        {
            var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetHelpIdShop();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        })
    }
    GdC()
    {
        this.UdC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), () =>
        {
            var e = new KurotatoShopSelectCard_1.KurotatoShopSelectCard;
            return e.SetConfirmCb(this.BdC);
            e.SetBuildTagClickCb(this.PM0);
            e.SetAttrPreviewCb(this.Ngv), e
        })
    }
    PdC()
    {
        this.xdC = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(13), () =>
        {
            var e = new KurotatoWeaponSmallItemGrid_1.KurotatoWeaponSmallItemGrid;
            return e.BindCallback(this.TyC), e
        })
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnShopDataChanged; this.HcC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnWeaponRefined; this.J60), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnItemUpdate; this.tNo), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnNextWaveTypeUpdate; this.DUv), ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.Gold; this.CDf)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnShopDataChanged; this.HcC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnWeaponRefined; this.J60), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnItemUpdate; this.tNo), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnNextWaveTypeUpdate; this.DUv), ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.RemoveTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.Gold; this.CDf)
    }
    OnStart()
    {
        this.cav = !0;
        this.Ldm();
        this.OcC.SetTitleLocalText("Kurotato_Shop_Title")
    }
    OnBeforeShow()
    {
        this.HcC()
    }
    kdC()
    {
        const i = ModelManager_1.ModelManager.KurotatoModel;
        var e = i.GetShopData().map(e =>
        {
            var t = e.E5s ? 1 : 0;
            r = 1 == t ? e.E5s.L8n : e.wJg.zys;
            return {
                Id: r,
                SelectionId: e.IJg,
                OriginalCost: e.rNp,
                Cost: e.N2s,
                CardType: t,
                HasBuy: e.LJg,
                IsRecommend: 1 == t ? i.IsRecommendItem(r) : i.IsRecommendWeapon(r),
                IsLock: e.bJg
            }
        });
        if (!this.Cov(e))
        {
            this.OcC.ClearAttrPreview();
            for (const r of this.UdC?.GetLayoutItemList() ?? []) r.CloseBuildInfo(), r.ClearAttrPreviewSelection();
            var t = 0 < e.length;
            this.UdC.RefreshByData(e, () =>
            {
                this.hCv()
            }; this.cav && t), t && (this.cav = !1; this.OdC())
        }
    }
    Cov(t)
    {
        var r = this.UdC.GetDatas();
        if (r.length !== t.length) return !1;
        for (let e = 0; e < t.length; e++)
        {
            var i = r[e];
            o = t[e];
            if (i.Id !== o.Id || i.SelectionId !== o.SelectionId || i.OriginalCost !== o.OriginalCost || i.Cost !== o.Cost || i.CardType !== o.CardType || i.HasBuy !== o.HasBuy || i.IsRecommend !== o.IsRecommend || i.IsLock !== o.IsLock) return !1
        }
        return !0
    }
    Ldm()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel;
        this.GetText(3).SetText(e.BattleData.GetBatch() + "/" + e.BattleData.GetMaxBatch())
    }
    qdC()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel;
        t = e.GetRefreshCost();
        r = this.GetText(7);
        e = (r.SetText("" + t); this.GetText(8).SetUIActive(!1), e.BattleData.GetCurrencyCount());
        e = e < t;
        this.GetButton(6).SetSelfInteractive(!e);
        r.SetChangeColor(e, r.changeColor)
    }
    OdC(t)
    {
        var e = ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData();
        this.HTv = ModelManager_1.ModelManager.KurotatoModel.GetComposeHighlight();
        const r = this.HTv.ArrowIncIds;
        e = e.map(e => (
        {
            Type: 0,
            Id: e.WeaponId,
            IncId: e.IncId,
            Count: 1,
            PlayComposeFx: void 0 !== t && e.IncId === t,
            ShowArrow: r.has(e.IncId)
        }));
        void 0 === t && this.pov(e) || this.xdC.RefreshByData(e)
    }
    pov(t)
    {
        var r = this.xdC.GetDatas();
        if (r.length !== t.length) return !1;
        for (let e = 0; e < t.length; e++)
            if (r[e].Id !== t[e].Id || r[e].IncId !== t[e].IncId || r[e].ShowArrow !== t[e].ShowArrow) return !1;
        return !0
    }
    I$p()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel;
        t = ConfigManager_1.ConfigManager.KurotatoConfig;
        r = e.GetCurLevelId();
        i = e.BattleData.GetBatch();
        t = t.GetWaveByLevelId(r) ?? [];
        const o = i + 1;
        r = t.find(e => e.Wave === o);
        r = !!r && this.T$p(r, 3);
        this.GetItem(11).SetUIActive(r);
        r = e.GetIsNextWaveSpecial();
        this.GetItem(15).SetUIActive(r);
        let a = 0;
        for (const n of t)
            if (!(n.Wave <= i) && n.IsPowerWave)
            {
                a = n.Wave;
                break
            } this.GetItem(16).SetUIActive(a === i + 1);
        this.GetItem(10).SetUIActive(a > i + 1), a > i + 1 && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(12), "PrefabTextItem_3621275509_Text", a.toString())
    }
    T$p(e, t)
    {
        var r = ConfigManager_1.ConfigManager.KurotatoConfig;
        for (const a of e.MonsterSpawnGroup)
        {
            var i = r.GetSpawnById(a);
            if (i)
                for (const n of i.MonsterIds)
                {
                    var o = r.GetMonsterConfigById(n);
                    if (o)
                    {
                        o = r.GetMonsterTypeById(o.MonsterType);
                        if (o && o.RiskType === t) return !0
                    }
                }
        }
        return !1
    }
    hD0(e)
    {
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(e);
        return !!t && ModelManager_1.ModelManager.KurotatoModel.GetHoldItemCount(e) >= t.MaxStackCount
    }
    umv()
    {
        var r = ConfigManager_1.ConfigManager.KurotatoConfig;
        i = ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData();
        for (let t = 0; t < i.length; t++)
        {
            var o = r.GetWeaponConfigByWeaponId(i[t].WeaponId);
            if (o)
            {
                var e = r.GetMaxQualityByGroupId(o.GroupId);
                if (!(o.Quality >= e))
                    for (let e = t + 1; e < i.length; e++)
                    {
                        var a = r.GetWeaponConfigByWeaponId(i[e].WeaponId);
                        if (a && a.GroupId === o.GroupId && a.Quality === o.Quality) return !0
                    }
            }
        }
        return !1
    }
    hCv()
    {
        var e = this.HTv.UpgradeSelectionIds;
        for (const t of this.UdC?.GetLayoutItemList() ?? []) t.SetComposeUpgradeVisible(e.has(t.GetSelectionId()))
    }
    UDv()
    {
        for (const e of this.UdC?.GetLayoutItemList() ?? []) e.RefreshBuildTagLevel()
    }
    CR0()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel;
        const t = e.BattleData.GetCurrencyCount();
        return e.GetShopData().some(e => !e.LJg && t >= e.N2s)
    }
    pR0(e)
    {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(504);
        r = (t.HasToggle = !0; t.ToggleTextKey = "Text_ItemRecycleConfirmToggle_text"; t.SetToggleFunction(this.vR0), () =>
        {
            ModelManager_1.ModelManager.KurotatoModel.HideShopNotBuyConfirmBox = !1
        });
        t.FunctionMap.set(0, r), t.FunctionMap.set(1, r), t.FunctionMap.set(2, () =>
        {
            ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoEndShopStep(e)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        var t, r;
        i = e[0];
        o = Number(e[1]) - 1;
        if (!(o < 0 || Number.isNaN(o))) return "WeaponSlot" === i ? (t = (this.xdC?.GetLayoutItemByIndex(o))?.GetRootItem()) ? [t, t] : void 0 : "ShopCard" === i || "ShopCardLock" === i || "ShopCardDes" === i ? (t = this.UdC?.GetLayoutItemByIndex(o)) ? "ShopCard" === i ? (r = t.GetRootItem()) ? [r, r] : void 0 : t.GetGuideUiItemAndUiItemForShowEx(e) : void 0 : "ShopRecommend" === i ? this.Juv(o)?.GetGuideUiItemAndUiItemForShowEx(e) : "ShopBuildTag" === i ? this.Zuv(o)?.GetGuideUiItemAndUiItemForShowEx(e) : void 0
    }
    Juv(t)
    {
        var r = this.UdC?.GetLayoutItemList();
        if (r)
        {
            let e = 0;
            for (const i of r)
                if (i.IsRecommend())
                {
                    if (e === t) return i;
                    e++
                }
        }
    }
    Zuv(t)
    {
        var r = this.UdC?.GetLayoutItemList();
        if (r)
        {
            let e = 0;
            for (const i of r)
                if (i.HasBuildTag())
                {
                    if (e === t) return i;
                    e++
                }
        }
    }
}
exports.KurotatoShopMainView = KurotatoShopMainView;
//# sourceMappingURL=KurotatoShopMainView.js.map
