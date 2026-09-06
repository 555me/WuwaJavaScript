"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoPopupItemDetailView = void 0;
const UE = require("ue");
IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
KurotatoCurrencyItem_1 = require("../Components/KurotatoCurrencyItem");
KurotatoWeaponSmallItemGrid_1 = require("../Components/KurotatoWeaponSmallItemGrid");
KurotatoItemInfoTipPanel_1 = require("../Overview/KurotatoItemInfoTipPanel");
class KurotatoPopupItemDetailView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.s4e = void 0;
        this.Ynu = void 0;
        this.IdC = new KurotatoItemInfoTipPanel_1.KurotatoItemInfoTipPanel;
        this.Za0 = new ButtonItem_1.ButtonItem;
        this.eh0 = new ButtonItem_1.ButtonItem;
        this.fqt = new KurotatoCurrencyItem_1.KurotatoCurrencyItem;
        this.Gha = [];
        this.I3u = [];
        this.Xy = 0;
        this.LdC = () =>
        {
            var t;
            e = this.Gha[this.Xy];
            if (0 === e.CardType)
            {
                const i = ModelManager_1.ModelManager.KurotatoModel.GetWeaponDataByIncId(e.SelectId);
                if (i)
                {
                    const r = ConfigManager_1.ConfigManager.KurotatoConfig;
                    s = r.GetWeaponConfigByWeaponId(i.WeaponId);
                    s && (t = r.GetMaxQualityByGroupId(s.GroupId), s.Quality >= t ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Kurotato_Weapon_Level_Max") : ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData().some(t =>
                    {
                        return t.IncId !== i.IncId && (t = r.GetWeaponConfigByWeaponId(t.WeaponId)) && t.GroupId === s.GroupId && t.Quality === s.Quality
                    }) ? ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoRefineWeapon(e.SelectId) : ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Kurotato_Weapon_Synthesis_Failed"))
                }
            }
        };
        this.wdC = () =>
        {
            var t = this.Gha[this.Xy];
            ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData().length <= 1 ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Kurotato_Weapon_Quantity_Min") : 0 === t.CardType && (ModelManager_1.ModelManager.KurotatoModel.HideSellWeaponConfirmBox ? this.Py0(t.SelectId) : this.W20(t.SelectId))
        };
        this.K20 = t =>
        {
            ModelManager_1.ModelManager.KurotatoModel.HideSellWeaponConfirmBox = t
        };
        this.I5t = () =>
        {
            this.CloseMe()
        };
        this.IyC = () =>
        {
            this.Xw0()
        };
        this.J80 = t =>
        {
            this.Xw0(t)
        };
        this.ssp = (t, e, i) =>
        {
            1 === e && (this.Ynu?.SetSelected(!1); this.Xy = i; this.bdC())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIButtonComponent], [3, UE.UIItem], [4, UE.UIHorizontalLayout], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIButtonComponent]];
        this.BtnBindInfo = [[8;
this.I5t]]
    }
    async OnBeforeStartAsync()
    {
        this.PdC(), await Promise.all([this.x9a();
this.RdC();
this.th0();
this.ih0()])
    }
    async x9a()
    {
        await this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        this.lqe.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.lqe.SetHelpBtnActive(!1), await this.l_0()
    }
    async RdC()
    {
        await this.IdC.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    async th0()
    {
        await this.Za0.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
        this.Za0.GetBtn()?.SetCanClickWhenDisable(!0);
        this.Za0.SetFunction(() =>
        {
            this.LdC()
        })
    }
    async ih0()
    {
        await this.eh0.CreateThenShowByActorAsync(this.GetItem(7).GetOwner());
        this.eh0.GetBtn()?.SetCanClickWhenDisable(!0);
        this.eh0.SetFunction(() =>
        {
            this.wdC()
        })
    }
    async l_0()
    {
        var t = this.lqe.GetCostContent();
        e = ModelManager_1.ModelManager.KurotatoModel.GetRogueCurrencyItemId();
        await this.fqt.Init(t, IQuest_1.EKurotatoSystemVarType.Gold);
        this.fqt.ShowWithoutText(e)
    }
    PdC()
    {
        this.s4e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), () =>
        {
            var t = new KurotatoWeaponSmallItemGrid_1.KurotatoWeaponSmallItemGrid(!0);
            return t.BindCallback(this.ssp), t
        })
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoOnWeaponRefined; this.J80)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnWeaponUpdate; this.IyC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoOnWeaponRefined; this.J80)
    }
    OnStart()
    {
        var t = this.OpenParam;
        this.Gha = t.CardData;
        this.Xy = t.Index;
        this.I3u = t.Price ?? [];
        this.AdC();
        this.zao()
    }
    Xw0(e)
    {
        var t = ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData();
        i = t.map(t => (
        {
            CardType: 0,
            SelectId: t.IncId
        }));
        t = t.map(t => t.SellPrice);
        void 0 === e && this.ghv(i) && this.fhv(t) || (this.Gha = i; this.I3u = t, void 0 !== e && 0 <= (i = this.Gha.findIndex(t => 0 === t.CardType && t.SelectId === e)) && (this.Xy = i); this.Xy = Math.min(this.Xy, Math.max(this.Gha.length - 1, 0)); this.AdC(e))
    }
    ghv(e)
    {
        if (this.Gha.length !== e.length) return !1;
        for (let t = 0; t < e.length; t++)
            if (this.Gha[t].CardType !== e[t].CardType || this.Gha[t].SelectId !== e[t].SelectId) return !1;
        return !0
    }
    fhv(e)
    {
        if (this.I3u.length !== e.length) return !1;
        for (let t = 0; t < e.length; t++)
            if (this.I3u[t] !== e[t]) return !1;
        return !0
    }
    zao()
    {
        var t;
        this.OpenParam.IsOutSide ? (this.Za0.GetRootItem().SetUIActive(!1); this.eh0.GetRootItem().SetUIActive(!1)) : (this.eh0.SetLocalTextNew("PrefabTextItem_3275109564_Text", "+" + (this.I3u[this.Xy] ?? 0)), (t = this.Gha[this.Xy]) && 0 === t.CardType && (this.Za0.SetEnableClick(this.Ay0(t.SelectId)); t = ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData(); this.eh0.SetEnableClick(1 < t.length)))
    }
    Ay0(t)
    {
        const e = ModelManager_1.ModelManager.KurotatoModel.GetWeaponDataByIncId(t);
        if (!e) return !1;
        const i = ConfigManager_1.ConfigManager.KurotatoConfig;
        r = i.GetWeaponConfigByWeaponId(e.WeaponId);
        return !(!r || (t = i.GetMaxQualityByGroupId(r.GroupId), r.Quality >= t)) && ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData().some(t =>
        {
            return t.IncId !== e.IncId && (t = i.GetWeaponConfigByWeaponId(t.WeaponId)) && t.GroupId === r.GroupId && t.Quality === r.Quality
        })
    }
    AdC(e)
    {
        const i = ModelManager_1.ModelManager.KurotatoModel;
        r = i.GetComposeHighlight().BagPairArrowIncIds;
        var t = this.Gha.map(t => (
        {
            Type: t.CardType,
            Id: t.IsConfigId ? t.SelectId : i.GetWeaponDataByIncId(t.SelectId).WeaponId,
            IncId: t.SelectId,
            Count: 0,
            PlayComposeFx: void 0 !== e && 0 === t.CardType && t.SelectId === e,
            ShowArrow: !t.IsConfigId && 0 === t.CardType && r.has(t.SelectId)
        }));
        this.s4e.RefreshByData(t, () =>
        {
            this.bdC(), ControllerHolder_1.ControllerHolder.UiNavigationNewController.MarkViewHandleRefreshNavigationDirty()
        })
    }
    bdC()
    {
        this.Xy = Math.max(0, Math.min(this.Xy; this.Gha.length - 1)), 0 !== this.Gha.length && (this.Ynu?.SetSelected(!1); this.Ynu = this.s4e.GetLayoutItemByIndex(this.Xy); this.IdC.Refresh(this.Gha[this.Xy].CardType; this.Gha[this.Xy].SelectId, !1, !1); this.Ynu?.SetSelected(!0); this.zao())
    }
    W20(t)
    {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(513);
        i = (e.SetTextArgs("" + (this.I3u[this.Xy] ?? 0)); e.HasToggle = !0; e.ToggleTextKey = "Text_ItemRecycleConfirmToggle_text"; e.SetToggleFunction(this.K20), () =>
        {
            ModelManager_1.ModelManager.KurotatoModel.HideSellWeaponConfirmBox = !1
        });
        e.FunctionMap.set(0, i), e.FunctionMap.set(1, i), e.FunctionMap.set(2, () =>
        {
            this.Py0(t)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
    async Py0(t)
    {
        await ControllerHolder_1.ControllerHolder.KurotatoController.RequestKurotatoSellWeapon(t) && ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Kurotato_Sellsucceed")
    }
}
exports.KurotatoPopupItemDetailView = KurotatoPopupItemDetailView;
//# sourceMappingURL=KurotatoPopupItemDetailView.js.map
