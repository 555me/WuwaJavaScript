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
        this.Xpt = void 0;
        this.IdC = new KurotatoItemInfoTipPanel_1.KurotatoItemInfoTipPanel;
        this.Mcg = void 0;
        this.Scg = [];
        this.ywf = (t, e) =>
        {

            e && (this.Xpt?.SetSelected(!1); e = t.Data; this.f6m = e.Type; 0 === e.Type ? this.KO1 = e.IncId : this.KO1 = e.Id; this.Xpt = t; this.bdC())
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIMultiTemplateScrollViewComponent], [1, UE.UIItem], [5, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.TdC(), await Promise.all([this.RdC()])
    }
    async RdC()
    {

        await this.IdC.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())
    }
    TdC()
    {

        this.Mcg = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(0));
        this.Ecg();
        var t = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg);
        t.ScrollToGridIndex = 0;
        this.Mcg.RefreshByData(t)
    }
    Ecg()
    {

        this.Scg.length = 0;
        let t = !1;
        const i = new Map;
        var e = ModelManager_1.ModelManager.KurotatoModel.GetHoldItemData().sort((t, e) =>
        {

            i.has(t.ItemId) || i.set(t.ItemId, ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(t.ItemId).Quality), i.has(e.ItemId) || i.set(e.ItemId, ConfigManager_1.ConfigManager.KurotatoConfig.GetItemConfigByItemId(e.ItemId).Quality);
            t = i.get(t.ItemId) ?? 0;
            return (i.get(e.ItemId) ?? 0) - t
        });
        r = ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData();
        if (r.length + e.length <= 0) this.Scg.push(new OverviewEmptyGridData);
        else
        {

            var s = new GridTitleItemData;
            s.Data = ["武器", ""];
            this.Scg.push(s);
            for (const o of r)
            {

                t || (t = !0; this.KO1 = o.IncId; this.f6m = 0);
                var a = new OverviewGridItemData;
                a.Data = {

                    Type: 0,
                    Id: o.WeaponId,
                    IncId: o.IncId,
                    Count: 1
                };
                a.OnClickCb = this.ywf;
                this.Scg.push(a)
            }
            s = new GridTitleItemData;
            s.Data = ["物品", ""];
            this.Scg.push(s);
            for (const h of e)
            {

                t || (t = !0; this.KO1 = h.ItemId; this.f6m = 1);
                var n = new OverviewGridItemData;
                n.Data = {

                    Type: 1,
                    Id: h.ItemId,
                    IncId: 0,
                    Count: h.Count
                };
                n.OnClickCb = this.ywf;
                this.Scg.push(n)
            }
        }
    }
    OnStart()
    {

        this.bdC();
        this.EyC()
    }
    EyC()
    {

        this.Xpt = void 0;
        var t = this.Mcg?.GetProxyByGridIndex(1);
        t && (t.SetSelected(!0); this.Xpt = t)
    }
    bdC()
    {

        this.KO1 <= 0 ? this.IdC.SetUiActive(!1) : (this.IdC.SetUiActive(!0); this.IdC.Refresh(this.f6m; this.KO1))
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
        this.OnClickCb = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    OnStart()
    {

        this.Q$l.CreateThenShowByActor(this.GetItem(0).GetOwner())
    }
    SetSelected(t)
    {

        this.Q$l.SetSelected(t)
    }
    Refresh(t)
    {

        this.Data = t;
        this.Q$l.Refresh(t);
        this.Q$l.BindCallback(t =>
        {

            this.OnClickCb?.(1 === t)
        })
    }
}
class OverviewGridItemData
{

    constructor()
    {

        this.Data = void 0;
        this.OnClickCb = void 0
    }
    GetTemplateIndex()
    {

        return 1
    }
    CreateProxy()
    {

        const e = new WeaponGridItem;
        return e.OnClickCb = t =>
        {

            this.OnClickCb(e, t)
        }, e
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
