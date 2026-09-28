"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoWeaponOverviewTabView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase");
UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence");
SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract");
MultiTemplateScrollView_1 = require("../../../Util/ScrollView/MultiTemplateScrollView");
KurotatoWeaponMediumItemGrid_1 = require("../Components/KurotatoWeaponMediumItemGrid");
KurotatoItemInfoTipPanel_1 = require("./KurotatoItemInfoTipPanel");
class KurotatoWeaponOverviewTabView extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.f6m = 0;
        this.KO1 = 0;
        this.A10 = void 0;
        this.Xpt = void 0;
        this.IdC = new KurotatoItemInfoTipPanel_1.KurotatoItemInfoTipPanel;
        this.Mcg = void 0;
        this.Scg = [];
        this.SMy = t => this.f6m === t.Type && (0 === t.Type ? this.KO1 === t.IncId : this.KO1 === t.Id);
        this.ywf = (t, e) =>
        {
            if (e)
            {
                e = t.Data;
                if (-1 !== e.Type)
                {
                    for (let t = 0; t < this.Scg.length; t++)
                    {
                        var i = this.Mcg?.GetProxyByGridIndex(t);
                        if (i instanceof WeaponGridItem && this.SMy(i.Data))
                        {
                            i.SetSelected(!1);
                            break
                        }
                    }
                    this.f6m = e.Type;
                    0 === e.Type ? (this.KO1 = e.IncId; this.A10 = e.PreWaveDealtDamage) : (this.KO1 = e.Id; this.A10 = void 0), (this.Xpt = t).SetSelected(!0);
                    this.bdC()
                }
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIMultiTemplateScrollViewComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        await Promise.all([this.RdC()]);
        this.TdC()
    }
    async RdC()
    {
        this.IdC.IsOutside = !!this.ExtraParams, await this.IdC.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())
    }
    TdC()
    {
        this.Mcg = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(0));
        var t = this.ExtraParams;
        t = (this.Ecg(t), new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg));
        t.ScrollToGridIndex = 0;
        this.Mcg.RefreshByData(t)
    }
    OnShowUiTabViewFromToggle()
    {
        var t;
        this.GetTabBehavior(UiTabSequence_1.UiTabSequence)?.PlaySequence("Switch");
        this.Mcg && (t = this.ExtraParams; this.Xpt?.SetSelected(!1); this.KO1 = 0; this.Xpt = void 0; this.Ecg(t), (t = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg)).ScrollToGridIndex = 0; this.Mcg.RefreshByData(t); this.bdC(); this.EyC())
    }
    Ecg(e)
    {
        const i = ConfigManager_1.ConfigManager.KurotatoConfig;
        this.Scg.length = 0;
        let t = !1;
        const s = new Map;
        var r = e ? (e.vJg?.RJg ?? []).map(t => (
        {
            ItemId: t.L8n,
            Count: t.m9n
        })).filter(t => 2 === i.GetItemConfigByItemId(t.ItemId)?.Type) : ModelManager_1.ModelManager.KurotatoModel.GetHoldItemData().filter(t => 2 === i.GetItemConfigByItemId(t.ItemId)?.Type);
        e = e ? (e.yJg?.xJg ?? []).map(t => (
        {
            WeaponId: t.zys,
            IncId: t.w5n,
            SellPrice: t.Lpp,
            PreWaveDealtDamage: t.Rpp
        })) : ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData();
        a = (r.sort((t, e) =>
        {
            s.has(t.ItemId) || s.set(t.ItemId; i.GetItemConfigByItemId(t.ItemId).Quality), s.has(e.ItemId) || s.set(e.ItemId; i.GetItemConfigByItemId(e.ItemId).Quality);
            t = s.get(t.ItemId) ?? 0;
            return (s.get(e.ItemId) ?? 0) - t
        }), ModelManager_1.ModelManager.KurotatoModel.GetActivityConfig()?.WeaponCount ?? e.length);
        h = new GridTitleItemData;
        h.Data = ["Kurotato_prefabTilte_weapon", e.length + "/" + a];
        this.Scg.push(h);
        for (const d of e)
        {
            t || (t = !0; this.KO1 = d.IncId; this.f6m = 0; this.A10 = d.PreWaveDealtDamage);
            var o = new OverviewGridItemData;
            o.Data = {
                Type: 0,
                Id: d.WeaponId,
                IncId: d.IncId,
                Count: 1,
                PreWaveDealtDamage: d.PreWaveDealtDamage
            };
            o.OnClickCb = this.ywf;
            o.IsSelectedCb = this.SMy;
            this.Scg.push(o)
        }
        for (let t = e.length; t < a; t++)
        {
            var n = new OverviewGridItemData;
            n.Data = {
                Type: -1,
                Id: 0,
                IncId: 0,
                Count: 0
            };
            n.OnClickCb = this.ywf;
            n.IsSelectedCb = this.SMy;
            this.Scg.push(n)
        }
        h = new GridTitleItemData;
        e = r.reduce((t, e) => t + e.Count, 0);
        h.Data = ["Kurotato_prefabTilte_item", e.toString()];
        this.Scg.push(h);
        for (const c of r)
        {
            t || (t = !0; this.KO1 = c.ItemId; this.f6m = 1);
            var l = new OverviewGridItemData;
            l.Data = {
                Type: 1,
                Id: c.ItemId,
                IncId: 0,
                Count: c.Count
            };
            l.OnClickCb = this.ywf;
            l.IsSelectedCb = this.SMy;
            this.Scg.push(l)
        }
        r.length <= 0 && this.Scg.push(new OverviewEmptyGridData)
    }
    OnStart()
    {
        this.bdC();
        this.EyC()
    }
    EyC()
    {
        this.Xpt = void 0;
        let e = !1;
        for (let t = 0; t < this.Scg.length; t++)
        {
            var i = this.Scg[t];
            if (i instanceof OverviewGridItemData && (e = !0; this.SMy(i.Data)))
            {
                this.Xpt = this.Mcg?.GetProxyByGridIndex(t);
                break
            }
        }
        this.GetMultiTemplateScrollViewComponent(0).RootUIComp.SetUIActive(e);
        this.GetItem(3).SetUIActive(!e)
    }
    bdC()
    {
        if (this.KO1 <= 0) this.IdC.SetUiActive(!1);
        else if (this.IdC.SetUiActive(!0); this.IdC.IsOutside && 0 === this.f6m)
        {
            for (const t of this.Scg)
                if (t instanceof OverviewGridItemData && t.Data.IncId === this.KO1)
                {
                    this.IdC.Refresh(this.f6m, t.Data.Id, !0, !1; this.A10);
                    break
                }
        }
        else this.IdC.Refresh(this.f6m; this.KO1, !0, !1; this.A10)
    }
}
exports.KurotatoWeaponOverviewTabView = KurotatoWeaponOverviewTabView;
class GridTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    Refresh(t)
    {
        this.GetText(0).ShowTextNew(t[0]);
        this.GetText(1).SetText(t[1])
    }
}
class GridTitleItemData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return 0
    }
    CreateProxy()
    {
        return new GridTitleItem
    }
}
class WeaponGridItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.Q$l = new KurotatoWeaponMediumItemGrid_1.KurotatoWeaponMediumItemGrid;
        this.OnClickCb = void 0;
        this.IsSelectedCb = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.Q$l.CreateThenShowByActor(this.GetItem(0).GetOwner())
    }
    SetSelected(t; e = !1)
    {
        this.Q$l.Refresh(this.Data);
        this.Q$l.SetSelected(t, e)
    }
    Refresh(t)
    {
        var e = -1 === (this.Data = t).Type;
        this.GetItem(0).SetUIActive(!e);
        this.GetItem(1).SetUIActive(e), e ? this.SetSelected(!1, !0) : (this.Q$l.Refresh(t); this.SetSelected(this.IsSelectedCb?.(t) ?? !1, !0); this.Q$l.BindCallback(t =>
        {
            this.OnClickCb?.(1 === t)
        }))
    }
}
class OverviewGridItemData
{
    constructor()
    {
        this.Data = void 0;
        this.OnClickCb = void 0;
        this.IsSelectedCb = void 0
    }
    GetTemplateIndex()
    {
        return 1
    }
    IsNavigable()
    {
        return -1 !== this.Data.Type
    }
    CreateProxy()
    {
        const e = new WeaponGridItem;
        return e.OnClickCb = t =>
        {
            this.OnClickCb?.(e, t)
        };
        e.IsSelectedCb = this.IsSelectedCb, e
    }
}
class EmptyGrid extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    Refresh(t)
    {}
}
class OverviewEmptyGridData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return 2
    }
    CreateProxy()
    {
        return new EmptyGrid
    }
}
//# sourceMappingURL=KurotatoWeaponOverviewTabView.js.map
