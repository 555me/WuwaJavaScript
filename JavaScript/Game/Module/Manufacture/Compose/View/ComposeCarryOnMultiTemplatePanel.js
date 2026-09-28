"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComposeItemGridProxy = exports.ComposeCarryOnMultiTemplatePanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
MultiTemplateScrollView_1 = require("../../../Util/ScrollView/MultiTemplateScrollView");
ComposeController_1 = require("../ComposeController");
ComposeMediumItemGrid_1 = require("../Item/ComposeMediumItemGrid");
class ComposeCarryOnMultiTemplatePanel
{
    constructor(t)
    {
        this.OnItemClick = void 0;
        this.ypt = [];
        this.RNo = -1;
        this.Delegate = {
            GetDatas: () => this.GetAllItemDataList()
        };
        this.wsy = t => 0 <= t && t === this.RNo;
        this.x1c = t =>
        {
            this.OnItemClick?.(t)
        };
        this.xqe = new MultiTemplateScrollView_1.MultiTemplateScrollView(t)
    }
    get GridNum()
    {
        return this.ypt.length
    }
    RefreshByData(t; e = !0)
    {
        this.RNo = -1;
        this.ypt = this.JXS(t);
        this.ZXS(e)
    }
    RefreshByExchangeData(t; e = !0; r = !1)
    {
        this.RNo = -1;
        this.ypt = this.eYS(t, r);
        this.ZXS(e)
    }
    ZXS(t)
    {
        var e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.ypt);
        t && (e.ScrollToGridIndex = 0);
        e.PlayGridAnim = !0;
        this.xqe.RefreshByData(e)
    }
    JXS(t)
    {
        return t.map(t => this.tYS(t))
    }
    eYS(t, e)
    {
        var r = [];
        t = t.filter(t => !t.IsSingleDirection || t.ConfigId === t.ExchangeTarget);
        i = new Map;
        for (const h of t)
        {
            var s = i.get(h.ExchangeTypeId) ?? [];
            s.push(h), i.set(h.ExchangeTypeId, s)
        }
        var o = [];
        for (const l of ConfigManager_1.ConfigManager.ComposeConfig.GetExchangeTypeList() ?? [])
        {
            var n = i.get(l.Id);
            n && o.push(
            {
                title: l.Desc ?? "",
                items: e ? [...n] : this.UMc([...n])
            })
        }
        o.sort((t, e) => t.items.length - e.items.length);
        for (const u of o)
            if (0 !== u.items.length)
            {
                var a = new ComposeGroupTitleData;
                a.Data = {
                    TitleTextId: u.title,
                    TitleParam: u.items.length.toString(),
                    IsEmpty: !1
                }, r.push(a);
                for (const d of u.items) r.push(this.tYS(d))
            } return r
    }
    tYS(t)
    {
        var e = new ComposeItemGridTemplateData;
        return e.Data = {
            ItemData: t,
            OnToggleStateChanged: this.x1c,
            IsSelectedProvider: this.wsy
        }, e
    }
    UMc(t)
    {
        return t.sort((t, e) =>
        {
            var r = this.iYS(t);
            return r !== this.iYS(e) ? r ? -1 : 1 : t.Quality !== e.Quality ? t.Quality - e.Quality : this.rYS(e) - this.rYS(t)
        }), t
    }
    iYS(t)
    {
        if (t.IsUnlock <= 0) return !1;
        switch (t.MainType)
        {
            case 4:
                return ComposeController_1.ComposeController.CheckCanExchange(t.ConfigId);
            case 5:
                return ComposeController_1.ComposeController.CheckCanCollect(t.ConfigId);
            default:
                return !1
        }
    }
    rYS(t)
    {
        return 4 === t.MainType ? t.ConfigId : ConfigManager_1.ConfigManager.ComposeConfig.GetSynthesisFormulaById(t.ConfigId)?.SortId ?? 0
    }
    SelectGridProxy(t; e = 0)
    {
        t < 0 || t >= this.ypt.length || 1 !== this.ypt[t].GetTemplateIndex() || (this.DeselectCurrentGridProxy(); this.RNo = t; this.xqe.GetProxyByGridIndex(t)?.SetSelected(!0))
    }
    DeselectCurrentGridProxy(t = 0)
    {
        this.RNo < 0 || (this.xqe.GetProxyByGridIndex(this.RNo)?.SetSelected(!1); this.RNo = -1)
    }
    RefreshGridProxy(t)
    {
        0 <= t && t < this.ypt.length && this.xqe.RefreshProxyByData(t; this.ypt[t])
    }
    ScrollToGridIndex(t)
    {
        var e;
        t < 0 || t >= this.ypt.length || ((e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.ypt)).ScrollToGridIndex = t; this.xqe.RefreshByData(e))
    }
    GetScrollAnchorGridIndex(t)
    {
        return 0 < t && t < this.ypt.length && 0 === this.ypt[t - 1].GetTemplateIndex() ? t - 1 : t
    }
    GetFirstItemConfigId()
    {
        for (const t of this.ypt)
            if (1 === t.GetTemplateIndex()) return t.Data.ItemData.ConfigId;
        return 0
    }
    GetGridIndexByConfigId(e)
    {
        return this.ypt.findIndex(t => 1 === t.GetTemplateIndex() && t.Data.ItemData.ConfigId === e)
    }
    GetGridIndexByItemIndex(e)
    {
        let r = 0;
        for (let t = 0; t < this.ypt.length; t++)
            if (1 === this.ypt[t].GetTemplateIndex() && r++ === e) return t;
        return -1
    }
    GetSelectedItemData()
    {
        if (!(this.RNo < 0 || 1 !== this.ypt[this.RNo]?.GetTemplateIndex())) return this.ypt[this.RNo].Data.ItemData
    }
    GetGridProxy(t)
    {
        return this.xqe.GetProxyByGridIndex(t)
    }
    GetGrid(t)
    {
        return this.xqe.ScrollView.GetGridItem(t)
    }
    IsGridDisplaying(t)
    {
        return this.xqe.IsGridDisplaying(t)
    }
    GetSelectedGridIndex()
    {
        return this.RNo
    }
    GetDataCount()
    {
        return this.ypt.length
    }
    GetAllItemDataList()
    {
        return this.ypt.filter(t => 1 === t.GetTemplateIndex()).map(t => t.Data.ItemData)
    }
}
exports.ComposeCarryOnMultiTemplatePanel = ComposeCarryOnMultiTemplatePanel;
class ComposeGroupTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    Refresh(t)
    {
        this.GetText(0)?.SetUIActive(!t.IsEmpty), t.IsEmpty || LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.TitleTextId, t.TitleParam)
    }
}
class ComposeGroupTitleData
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
        return new ComposeGroupTitleItem
    }
}
class ComposeItemGridProxy extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.oYS = new ComposeMediumItemGrid_1.ComposeMediumItemGrid;
        this.$8i = void 0;
        this.sui = t =>
        {
            this.$8i?.OnToggleStateChanged?.(t)
        }
    }
    OnStart()
    {
        this.oYS.SetUseFixedAsync(!0);
        this.oYS.Initialize(this.RootActor);
        this.oYS.SetToggleInteractive(!0);
        this.oYS.BindOnExtendToggleStateChanged(this.sui)
    }
    Refresh(t)
    {
        this.$8i = t;
        this.oYS.Refresh(t.ItemData, t.IsSelectedProvider?.(this.GridIndex) ?? !1; this.GridIndex)
    }
    SetSelected(t)
    {
        this.oYS.SetSelected(t)
    }
    GetInnerGrid()
    {
        return this.oYS
    }
}
exports.ComposeItemGridProxy = ComposeItemGridProxy;
class ComposeItemGridTemplateData
{
    constructor()
    {
        this.Data = void 0
    }
    GetTemplateIndex()
    {
        return 1
    }
    CreateProxy()
    {
        return new ComposeItemGridProxy
    }
}
//# sourceMappingURL=ComposeCarryOnMultiTemplatePanel.js.map
