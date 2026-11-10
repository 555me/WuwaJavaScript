"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeDetailEnhanceTabView = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../../../../Ui/Base/UiTabViewBase");
MultiTemplateScrollView_1 = require("../../../../../../Util/ScrollView/MultiTemplateScrollView");
RoverlikeInstanceData_1 = require("../../../Data/RoverlikeInstanceData");
RoverlikePropCardItem_1 = require("../../Card/RoverlikePropCardItem");
RoverlikeReinforcementCardItem_1 = require("../../Card/RoverlikeReinforcementCardItem");
RoverlikeEntryGridItem_1 = require("../../InGame/Item/RoverlikeEntryGridItem");
RoverlikeCollectEmptyItem_1 = require("./Item/RoverlikeCollectEmptyItem");
RoverlikeCollectTitleItem_1 = require("./Item/RoverlikeCollectTitleItem");
class RoverlikeDetailEnhanceTabView extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this._Uv = void 0;
        this.p5y = void 0;
        this.Vhy = void 0;
        this.Hhy = void 0;
        this.Scg = [];
        this.RNo = -1;
        this.xlh = (e, t) =>
        {
            t !== this.RNo && this.Bhy(t)
        };
        this.khy = (e, t) => t === this.RNo
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIMultiTemplateScrollViewComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        var e = [];
        e = (this.Vhy = new RoverlikeReinforcementCardItem_1.RoverlikeReinforcementCardItem, e.push(this.Vhy.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())); this.Hhy = new RoverlikePropCardItem_1.RoverlikePropCardItem, e.push(this.Hhy.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())), await Promise.all(e); this.GetMultiTemplateScrollViewComponent(0));
        e = (this._Uv = new MultiTemplateScrollView_1.MultiTemplateScrollView(e); e.GetContent());
        this.p5y = e?.GetComponentByClass(UE.UIInturnAnimController.StaticClass())
    }
    OnStart()
    {
        this.GetItem(4)?.SetUIActive(!1);
        this.d4e()
    }
    OnShowUiTabViewFromToggle()
    {
        this._Uv && this.d4e()
    }
    OnBeforeDestroy()
    {
        this.p5y = void 0
    }
    d4e()
    {
        this.Scg.length = 0;
        this.RNo = -1;
        var e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetRoleEnhanceList() ?? [];
        t = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetItemList() ?? [];
        RoverlikeInstanceData_1.RoverlikeInstanceData.SortGainEntryList(e), RoverlikeInstanceData_1.RoverlikeInstanceData.SortGainEntryList(t);
        let i = -1;
        if (this.Ghy("RoverRogue_SystemShow_Enhance"), 0 < e.length)
            for (const o of e)
            {
                var r = this.qhy(o);
                i < 0 && (i = r)
            }
        else this.Fhy("RoverRogue_EnhanceNotGet");
        if (this.Ghy("RoverRogue_SystemShow_Item"), 0 < t.length)
            for (const a of t)
            {
                var s = this.qhy(a);
                i < 0 && (i = s)
            }
        else this.Fhy("RoverRogue_ItemNotGet");
        e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg);
        e.ScrollToGridIndex = 0;
        this._Uv.RefreshByData(e);
        this.p5y?.Play("", -1, !0), 0 <= i ? this.Bhy(i) : this.Nhy()
    }
    Ghy(e)
    {
        var t = new RoverlikeCollectTitleItem_1.RoverlikeCollectTitleTemplateData;
        t.Data = {
            TitleKey: e
        };
        this.Scg.push(t)
    }
    qhy(e)
    {
        var t = new RoverlikeEntryGridItem_1.RoverlikeEntryGridItemTemplateData;
        return t.Data = e;
        t.OnClickCb = this.xlh;
        t.IsSelected = this.khy;
        this.Scg.push(t);
        this.Scg.length - 1
    }
    Fhy(e)
    {
        var t = new RoverlikeCollectEmptyItem_1.RoverlikeCollectEmptyItemTemplateData;
        t.Data = {
            Txt: e
        };
        this.Scg.push(t)
    }
    Bhy(e)
    {
        var t = this.RNo;
        i = (this.RNo = e, 0 <= t && t !== e && this._Uv.RefreshProxyDirectly(t); this._Uv.RefreshProxyDirectly(e); this.Scg[e].Data);
        this.Wjt(i), 0 <= t && t !== e && this.UiViewSequence?.PlayOrReplaySequenceByName("Switch")
    }
    Wjt(e)
    {
        var t = e.Type === Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainRoleEnhance;
        this.GetItem(7)?.SetUIActive(!1);
        this.GetItem(10)?.SetUIActive(!1);
        this.GetItem(6)?.SetUIActive(t);
        this.GetItem(5)?.SetUIActive(!t), t ? (t = {
            ConfigId: e.ConfigId,
            IncId: e.IncId,
            AllowToggleInteract: !1
        }; this.Vhy?.Refresh(t, !1, 0)) : (t = {
            ConfigId: e.ConfigId,
            IsInGame: !0,
            IncId: e.IncId
        }; this.Hhy?.Refresh(t, !1, 0))
    }
    Nhy()
    {
        this.GetItem(6)?.SetUIActive(!1);
        this.GetItem(5)?.SetUIActive(!1);
        this.GetItem(7)?.SetUIActive(!1);
        this.GetItem(10)?.SetUIActive(!0)
    }
}
exports.RoverlikeDetailEnhanceTabView = RoverlikeDetailEnhanceTabView;
//# sourceMappingURL=RoverlikeDetailEnhanceTabView.js.map
