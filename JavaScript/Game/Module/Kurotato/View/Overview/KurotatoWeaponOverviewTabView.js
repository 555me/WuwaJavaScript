"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoWeaponOverviewTabView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    UiTabSequence_1 = require("../../../DynamicTab/UiTabViewBehavior/UiTabSequence"),
    SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract"),
    MultiTemplateScrollView_1 = require("../../../Util/ScrollView/MultiTemplateScrollView"),
    KurotatoWeaponMediumItemGrid_1 = require("../Components/KurotatoWeaponMediumItemGrid"),
    KurotatoItemInfoTipPanel_1 = require("./KurotatoItemInfoTipPanel");
class KurotatoWeaponOverviewTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.f6m = 0, this.KO1 = 0, this.I10 = void 0, this.Xpt = void 0, this.IdC =
            new KurotatoItemInfoTipPanel_1.KurotatoItemInfoTipPanel, this.Mcg = void 0, this.Scg = [], this
            .ywf = (t, e) => {
                e && (this.Xpt?.SetSelected(!1), e = t.Data, this.f6m = e.Type, 0 === e.Type ? (this.KO1 = this
                    .IdC.IsOutside ? e.Id : e.IncId, this.I10 = e.PreWaveDealtDamage) : (this.KO1 = e
                    .Id, this.I10 = void 0), this.Xpt = t, this.bdC())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIMultiTemplateScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.RdC()]), this.TdC()
    }
    async RdC() {
        this.IdC.IsOutside = !!this.ExtraParams, await this.IdC.CreateThenShowByActorAsync(this.GetItem(5)
            .GetOwner())
    }
    TdC() {
        this.Mcg = new MultiTemplateScrollView_1.MultiTemplateScrollView(this
            .GetMultiTemplateScrollViewComponent(0));
        var t = this.ExtraParams,
            t = (this.Ecg(t), new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg));
        t.ScrollToGridIndex = 0, this.Mcg.RefreshByData(t)
    }
    OnShowUiTabViewFromToggle() {
        var t;
        this.GetTabBehavior(UiTabSequence_1.UiTabSequence)
            ?.PlaySequence("Switch"), this.Mcg && (t = this.ExtraParams, this.Xpt?.SetSelected(!1), this.KO1 =
                0, this.Xpt = void 0, this.Ecg(t), (t = new MultiTemplateScrollView_1
                    .MultiTemplateScrollViewRefreshContext(this.Scg))
                .ScrollToGridIndex = 0, this.Mcg.RefreshByData(t), this.bdC(), this.EyC())
    }
    Ecg(e) {
        const i = ConfigManager_1.ConfigManager.KurotatoConfig;
        this.Scg.length = 0;
        let t = !1;
        const r = new Map;
        var s = e ? (e.vJg?.RJg ?? [])
            .map(t => ({
                ItemId: t.L8n,
                Count: t.m9n
            }))
            .filter(t => 2 === i.GetItemConfigByItemId(t.ItemId)
                ?.Type) : ModelManager_1.ModelManager.KurotatoModel.GetHoldItemData()
            .filter(t => 2 === i.GetItemConfigByItemId(t.ItemId)
                ?.Type),
            e = e ? (e.yJg?.xJg ?? [])
            .map(t => ({
                WeaponId: t.zys,
                IncId: t.w5n,
                SellPrice: t.Lpp,
                PreWaveDealtDamage: t.Rpp
            })) : ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData(),
            a = (s.sort((t, e) => {
                    r.has(t.ItemId) || r.set(t.ItemId, i.GetItemConfigByItemId(t.ItemId)
                        .Quality), r.has(e.ItemId) || r.set(e.ItemId, i.GetItemConfigByItemId(e.ItemId)
                        .Quality);
                    t = r.get(t.ItemId) ?? 0;
                    return (r.get(e.ItemId) ?? 0) - t
                }), ModelManager_1.ModelManager.KurotatoModel.GetActivityConfig()
                ?.WeaponCount ?? e.length),
            o = new GridTitleItemData;
        o.Data = ["Kurotato_prefabTilte_weapon", e.length + "/" + a], this.Scg.push(o);
        for (const d of e) {
            t || (t = !0, this.KO1 = this.IdC.IsOutside ? d.WeaponId : d.IncId, this.f6m = 0, this.I10 = d
                .PreWaveDealtDamage);
            var n = new OverviewGridItemData;
            n.Data = {
                Type: 0,
                Id: d.WeaponId,
                IncId: d.IncId,
                Count: 1,
                PreWaveDealtDamage: d.PreWaveDealtDamage
            }, n.OnClickCb = this.ywf, this.Scg.push(n)
        }
        for (let t = e.length; t < a; t++) {
            var h = new OverviewGridItemData;
            h.Data = {
                Type: -1,
                Id: 0,
                IncId: 0,
                Count: 0
            }, this.Scg.push(h)
        }
        o = new GridTitleItemData, e = s.reduce((t, e) => t + e.Count, 0);
        o.Data = ["Kurotato_prefabTilte_item", e.toString()], this.Scg.push(o);
        for (const c of s) {
            t || (t = !0, this.KO1 = c.ItemId, this.f6m = 1);
            var l = new OverviewGridItemData;
            l.Data = {
                Type: 1,
                Id: c.ItemId,
                IncId: 0,
                Count: c.Count
            }, l.OnClickCb = this.ywf, this.Scg.push(l)
        }
        s.length <= 0 && this.Scg.push(new OverviewEmptyGridData)
    }
    OnStart() {
        this.bdC(), this.EyC()
    }
    EyC() {
        this.Xpt = void 0;
        for (let t = 0; t < this.Scg.length; t++) {
            var e;
            if (this.Scg[t] instanceof OverviewGridItemData) return (e = this.Mcg?.GetProxyByGridIndex(t))
                .SetSelected(!0), void(this.Xpt = e)
        }
        this.Xpt ? (this.GetMultiTemplateScrollViewComponent(0)
            .RootUIComp.SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!0)) : (this.GetMultiTemplateScrollViewComponent(0)
            .RootUIComp.SetUIActive(!0), this.GetItem(3)
            .SetUIActive(!1))
    }
    bdC() {
        this.KO1 <= 0 ? this.IdC.SetUiActive(!1) : (this.IdC.SetUiActive(!0), this.IdC.Refresh(this.f6m, this
            .KO1, !0, !1, this.I10))
    }
}
exports.KurotatoWeaponOverviewTabView = KurotatoWeaponOverviewTabView;
class GridTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    Refresh(t) {
        this.GetText(0)
            .ShowTextNew(t[0]), this.GetText(1)
            .SetText(t[1])
    }
}
class GridTitleItemData {
    constructor() {
        this.Data = void 0
    }
    GetTemplateIndex() {
        return 0
    }
    CreateProxy() {
        return new GridTitleItem
    }
}
class WeaponGridItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0, this.Q$l = new KurotatoWeaponMediumItemGrid_1
            .KurotatoWeaponMediumItemGrid, this.OnClickCb = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.Q$l.CreateThenShowByActor(this.GetItem(0)
            .GetOwner())
    }
    SetSelected(t) {
        this.Q$l.SetSelected(t)
    }
    Refresh(t) {
        var e = -1 === (this.Data = t)
            .Type;
        this.GetItem(0)
            .SetUIActive(!e), this.GetItem(1)
            .SetUIActive(e), e || (this.Q$l.Refresh(t), this.Q$l.BindCallback(t => {
                this.OnClickCb?.(1 === t)
            }))
    }
}
class OverviewGridItemData {
    constructor() {
        this.Data = void 0, this.OnClickCb = void 0
    }
    GetTemplateIndex() {
        return 1
    }
    CreateProxy() {
        const e = new WeaponGridItem;
        return e.OnClickCb = t => {
            this.OnClickCb(e, t)
        }, e
    }
}
class EmptyGrid extends SyncGridProxyAbstract_1.SyncGridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    Refresh(t) {}
}
class OverviewEmptyGridData {
    constructor() {
        this.Data = void 0
    }
    GetTemplateIndex() {
        return 2
    }
    CreateProxy() {
        return new EmptyGrid
    }
}
//# sourceMappingURL=KurotatoWeaponOverviewTabView.js.map
