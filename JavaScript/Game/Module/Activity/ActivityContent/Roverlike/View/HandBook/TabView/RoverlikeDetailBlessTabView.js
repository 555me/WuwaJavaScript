"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeDetailBlessTabView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
UiTabViewBase_1 = require("../../../../../../../Ui/Base/UiTabViewBase");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
MultiTemplateScrollView_1 = require("../../../../../../Util/ScrollView/MultiTemplateScrollView");
ActivityControllerHolder_1 = require("../../../../../ActivityControllerHolder");
RoverlikeGainEntry_1 = require("../../../Data/RoverlikeGainEntry");
RoverlikeInstanceData_1 = require("../../../Data/RoverlikeInstanceData");
RoverlikeBlessingCardItem_1 = require("../../Card/RoverlikeBlessingCardItem");
RoverlikeEntryGridItem_1 = require("../../InGame/Item/RoverlikeEntryGridItem");
RoverlikeCollectEmptyItem_1 = require("./Item/RoverlikeCollectEmptyItem");
RoverlikeCollectTitleItem_1 = require("./Item/RoverlikeCollectTitleItem");
class RoverlikeDetailBlessTabView extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this._Uv = void 0;
        this.y2y = void 0;
        this.YQv = void 0;
        this.Scg = [];
        this.RNo = -1;
        this.Vrf = [];
        this.ZTy = -1;
        this.oLy = e =>
        {
            e -= this.ZTy;
            return this.ZTy < 0 || e < 0 || e >= this.Vrf.length ? 0 : this.Vrf[e]
        };
        this.xlh = (e, t) =>
        {
            t !== this.RNo && this.Rsy(t)
        };
        this.wsy = (e, t) => t === this.RNo
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIMultiTemplateScrollViewComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UITexture], [9, UE.UIText], [10, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.YQv = new RoverlikeBlessingCardItem_1.RoverlikeBlessingCardItem, await this.YQv.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        var e = this.GetMultiTemplateScrollViewComponent(0);
        e = (this._Uv = new MultiTemplateScrollView_1.MultiTemplateScrollView(e); e.GetContent());
        this.y2y = e?.GetComponentByClass(UE.UIInturnAnimController.StaticClass())
    }
    OnStart()
    {
        this.GetItem(5)?.SetUIActive(!1);
        this.GetItem(6)?.SetUIActive(!1);
        this.d4e()
    }
    OnShowUiTabViewFromToggle()
    {
        this._Uv && this.d4e()
    }
    OnBeforeDestroy()
    {
        this.y2y = void 0
    }
    d4e()
    {
        this.Scg.length = 0;
        this.RNo = -1;
        var e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetBlessList() ?? [];
        t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig().SlotList ?? [];
        i = new Set(t);
        r = new Map;
        s = [];
        for (const h of e)
        {
            var l = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(h.ConfigId);
            l && i.has(l.SlotId) ? r.set(l.SlotId, h) : s.push(h)
        }
        this.Lsy("RoverRogue_SystemShow_CoreBlessing");
        e = this.Scg.length;
        this.Vrf = t;
        this.ZTy = e;
        for (const a of t)
        {
            var o = r.get(a) ?? new RoverlikeGainEntry_1.RoverlikeGainEntry;
            this.bsy(o, !0)
        }
        if (RoverlikeInstanceData_1.RoverlikeInstanceData.SortGainEntryList(s); this.Lsy("RoverRogue_SystemShow_NormalBlessing"), 0 < s.length)
            for (const n of s) this.bsy(n);
        else this.Asy("RoverRogue_BlessingNotGet");
        t = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg);
        t.ScrollToGridIndex = 0;
        this._Uv.RefreshByData(t);
        this.y2y?.Play("", -1, !0);
        this.Rsy(e)
    }
    Lsy(e)
    {
        var t = new RoverlikeCollectTitleItem_1.RoverlikeCollectTitleTemplateData;
        t.Data = {
            TitleKey: e
        };
        this.Scg.push(t)
    }
    bsy(e; t = !1)
    {
        var i = new RoverlikeEntryGridItem_1.RoverlikeEntryGridItemTemplateData;
        return i.Data = e;
        i.OnClickCb = this.xlh;
        i.IsSelected = this.wsy, t && (i.GetSlotId = this.oLy);
        this.Scg.push(i);
        this.Scg.length - 1
    }
    Asy(e)
    {
        var t = new RoverlikeCollectEmptyItem_1.RoverlikeCollectEmptyItemTemplateData;
        t.Data = {
            Txt: e
        };
        this.Scg.push(t)
    }
    Rsy(e)
    {
        var t = this.RNo;
        i = (this.RNo = e, 0 <= t && t !== e && this._Uv.RefreshProxyDirectly(t); this._Uv.RefreshProxyDirectly(e); this.Scg[e].Data);
        this.Wjt(i), 0 <= t && t !== e && this.UiViewSequence?.PlayOrReplaySequenceByName("Switch")
    }
    Wjt(e)
    {
        var t;
        !e || e.ConfigId <= 0 ? (t = this.RNo - this.ZTy, 0 <= this.ZTy && 0 <= t && t < this.Vrf.length ? this.eRy(this.Vrf[t]) : this.Dsy()) : (this.GetItem(4)?.SetUIActive(!0); this.GetItem(7)?.SetUIActive(!1); this.GetItem(10)?.SetUIActive(!1); t = {
            BlessId: e.ConfigId,
            IncId: e.IncId,
            AllowToggleInteract: !1
        }; this.YQv?.Refresh(t, !1, 0))
    }
    eRy(e)
    {
        this.GetItem(4)?.SetUIActive(!1);
        this.GetItem(10)?.SetUIActive(!1);
        this.GetItem(7)?.SetUIActive(!0);
        var t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig();
        i = t?.SlotEmptyIcon.get(e);
        r = this.GetTexture(8);
        i = (r && (i ? this.SetTextureShowUntilLoaded(i, r) : r.SetUIActive(!1)), t?.SlotName.get(e));
        r = this.GetText(9);
        r && i && LguiUtil_1.LguiUtil.SetLocalTextNew(r, i)
    }
    Dsy()
    {
        this.GetItem(4)?.SetUIActive(!1);
        this.GetItem(7)?.SetUIActive(!1);
        this.GetItem(10)?.SetUIActive(!0)
    }
}
exports.RoverlikeDetailBlessTabView = RoverlikeDetailBlessTabView;
//# sourceMappingURL=RoverlikeDetailBlessTabView.js.map
