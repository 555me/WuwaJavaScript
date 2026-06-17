"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoSettleRightPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
SyncGridProxyAbstract_1 = require("../../../Util/Grid/SyncGridProxyAbstract");
MultiTemplateScrollView_1 = require("../../../Util/ScrollView/MultiTemplateScrollView");
KurotatoWeaponSmallItemGrid_1 = require("../Components/KurotatoWeaponSmallItemGrid");
KurotatoSettleTipInfoItem_1 = require("./KurotatoSettleTipInfoItem");
class KurotatoSettleRightPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.$It = !1;
        this.ouf = !1;
        this.S1p = 1;
        this.M1p = new KurotatoSettleTipInfoItem_1.KurotatoSettleTipInfoItem;
        this.E1p = new KurotatoSettleTipInfoItem_1.KurotatoSettleTipInfoItem;
        this.I1p = new KurotatoSettleTipInfoItem_1.KurotatoSettleTipInfoItem;
        this.T1p = new KurotatoSettleTipInfoItem_1.KurotatoSettleTipInfoItem;
        this.Mcg = void 0;
        this.Scg = []
    }
    GetCurrentPageState()
    {

        return this.S1p
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UITexture], [3, UE.UITexture], [4, UE.UITexture], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIText], [14, UE.UIMultiTemplateScrollViewComponent], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.h6m();
        this.R1p(), await Promise.all([this.L1p();
this.b1p();
this.w1p();
this.P1p()])
    }
    h6m()
    {

        this.S1p = this.OpenParam
    }
    async L1p()
    {

        await this.M1p.CreateThenShowByActorAsync(this.GetItem(7).GetOwner())
    }
    async b1p()
    {

        await this.E1p.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())
    }
    async w1p()
    {

        await this.I1p.CreateThenShowByActorAsync(this.GetItem(11).GetOwner())
    }
    async P1p()
    {

        await this.T1p.CreateThenShowByActorAsync(this.GetItem(12).GetOwner())
    }
    R1p()
    {

        this.Mcg = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(14));
        this.kDt()
    }
    Ecg()
    {

        this.Scg.length = 0;
        1 === this.S1p ? this.Scg.push(...this.A1p()) : (this.Scg.push(...this.U1p()); this.Scg.push(...this.D1p()))
    }
    A1p()
    {

        var t = [];
        e = new RoleItemData;
        return t.push(e), t
    }
    U1p()
    {

        const i = [];
        var t = ModelManager_1.ModelManager.KurotatoModel.GetHoldWeaponData();
        e = new GridTitleItemData;
        return e.Data = {

            Title: "武器",
            Num: t.length.toString()
        }, i.push(e), t.forEach(t =>
        {

            var e = new GridItemData;
            e.Data = {

                Type: 0,
                Id: t.WeaponId,
                IncId: t.IncId,
                Count: 1
            }, i.push(e)
        }), i
    }
    D1p()
    {

        const i = [];
        var t = ModelManager_1.ModelManager.KurotatoModel.GetHoldItemData();
        e = new GridTitleItemData;
        return e.Data = {

            Title: "物品",
            Num: t.length.toString()
        }, i.push(e), t.forEach(t =>
        {

            var e = new GridItemData;
            e.Data = {

                Type: 1,
                Id: t.ItemId,
                IncId: 0,
                Count: t.Count
            }, i.push(e)
        }), i
    }
    OnStart()
    {

        this.$It ? this.RefreshNormalMode() : this.RefreshEndlessMode()
    }
    SetPageState(t)
    {

        this.S1p = t;
        this.kDt()
    }
    RefreshNormalMode()
    {

        this.x1p();
        this.M1p.Refresh("", "");
        this.E1p.Refresh("", "");
        this.kDt()
    }
    RefreshEndlessMode()
    {

        this.x1p();
        this.I1p.Refresh("", "");
        this.T1p.Refresh("", "");
        this.GetText(13).ShowTextNew("");
        this.kDt()
    }
    x1p()
    {

        this.GetText(5).ShowTextNew("");
        this.GetItem(0).SetUIActive(this.$It);
        this.GetItem(1).SetUIActive(!this.$It);
        this.GetTexture(2).SetUIActive(this.ouf);
        this.GetTexture(3).SetUIActive(!this.ouf);
        this.GetTexture(4).SetUIActive(this.ouf);
        this.GetItem(6).SetUIActive(!this.ouf);
        this.GetItem(10).SetUIActive(this.ouf)
    }
    kDt()
    {

        this.Ecg();
        var t = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg);
        t.ScrollToGridIndex = 0;
        this.Mcg.RefreshByData(t)
    }
}
exports.KurotatoSettleRightPanel = KurotatoSettleRightPanel;
class GridTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{

    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    Refresh(t)
    {

        this.GetText(0).ShowTextNew(t.Title);
        this.GetText(1).ShowTextNew(t.Num)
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
class GridItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.Q$l = new KurotatoWeaponSmallItemGrid_1.KurotatoWeaponSmallItemGrid;
        this.OnClickCb = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIItem]]
    }
    OnStart()
    {

        this.Q$l.CreateThenShowByActor(this.GetItem(1).GetOwner())
    }
    SetSelected(t)
    {

        this.Q$l.SetSelected(t)
    }
    Refresh(t)
    {

        -1 === (this.Data = t).Type ? (this.GetSprite(0).SetUIActive(!0); this.GetItem(1).SetUIActive(!1)) : (this.GetSprite(0).SetUIActive(!1); this.GetItem(1).SetUIActive(!0); this.Q$l.Refresh(t); this.Q$l.BindCallback((t, e, i) =>
        {

            this.OnClickCb?.(t, e, i)
        }))
    }
}
class GridItemData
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

        const s = new GridItem;
        return s.OnClickCb = (t, e, i) =>
        {

            this.OnClickCb(s; 1 === e)
        }, s
    }
}
class RoleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.Data = 0;
        this.OnClickCb = void 0;
        this.YP = () =>
        {

            this.OnClickCb?.(this.Data)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIText]];
        this.BtnBindInfo = [[0;
this.YP]]
    }
    OnStart()
    {}
    Refresh(t)
    {

        this.Data = t;
        var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetCharacterById(t);
        e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t.RelatedCharacterId);
        this.SetTextureByPath(e.RoleHeadIconLarge; this.GetTexture(1));
        this.GetText(2).ShowTextNew(t.Name)
    }
}
class RoleItemData
{

    constructor()
    {

        this.Data = 0;
        this.OnClickCb = void 0
    }
    GetTemplateIndex()
    {

        return 2
    }
    CreateProxy()
    {

        const e = new RoleItem;
        return e.OnClickCb = t =>
        {

            this.OnClickCb(e, !0)
        }, e
    }
}
//# sourceMappingURL=KurotatoSettleRightPanel.js.map
