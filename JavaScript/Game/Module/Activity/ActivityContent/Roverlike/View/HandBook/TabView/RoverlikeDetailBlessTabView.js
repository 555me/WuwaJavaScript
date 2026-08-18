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
        this.ERv = void 0;
        this.jly = void 0;
        this.BNv = void 0;
        this.Scg = [];
        this.RNo = -1;
        this.Vrf = [];
        this.Oiy = -1;
        this._oy = e =>
        {
            e -= this.Oiy;
            return this.Oiy < 0 || e < 0 || e >= this.Vrf.length ? 0 : this.Vrf[e]
        };
        this.xlh = (e, t) =>
        {
            t !== this.RNo && this.MHv(t)
        };
        this.EHv = (e, t) => t === this.RNo
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIMultiTemplateScrollViewComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UISprite], [9, UE.UIText], [10, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.BNv = new RoverlikeBlessingCardItem_1.RoverlikeBlessingCardItem, await this.BNv.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        var e = this.GetMultiTemplateScrollViewComponent(0);
        e = (this.ERv = new MultiTemplateScrollView_1.MultiTemplateScrollView(e); e.GetContent());
        this.jly = e?.GetComponentByClass(UE.UIInturnAnimController.StaticClass())
    }
    OnStart()
    {
        this.GetItem(5)?.SetUIActive(!1);
        this.GetItem(6)?.SetUIActive(!1);
        this.d4e()
    }
    OnShowUiTabViewFromToggle()
    {
        this.ERv && this.d4e()
    }
    OnBeforeDestroy()
    {
        this.jly = void 0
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
        this.IHv("RoverRogue_SystemShow_CoreBlessing");
        e = this.Scg.length;
        this.Vrf = t;
        this.Oiy = e;
        for (const a of t)
        {
            var o = r.get(a) ?? new RoverlikeGainEntry_1.RoverlikeGainEntry;
            this.THv(o, !0)
        }
        if (RoverlikeInstanceData_1.RoverlikeInstanceData.SortGainEntryList(s); this.IHv("RoverRogue_SystemShow_NormalBlessing"), 0 < s.length)
            for (const n of s) this.THv(n);
        else this.LHv("RoverRogue_BlessingNotGet");
        t = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg);
        t.ScrollToGridIndex = 0;
        this.ERv.RefreshByData(t);
        this.jly?.Play("", -1, !0);
        this.MHv(e)
    }
    IHv(e)
    {
        var t = new RoverlikeCollectTitleItem_1.RoverlikeCollectTitleTemplateData;
        t.Data = {
            TitleKey: e
        };
        this.Scg.push(t)
    }
    THv(e; t = !1)
    {
        var i = new RoverlikeEntryGridItem_1.RoverlikeEntryGridItemTemplateData;
        return i.Data = e;
        i.OnClickCb = this.xlh;
        i.IsSelected = this.EHv, t && (i.GetSlotId = this._oy);
        this.Scg.push(i);
        this.Scg.length - 1
    }
    LHv(e)
    {
        var t = new RoverlikeCollectEmptyItem_1.RoverlikeCollectEmptyItemTemplateData;
        t.Data = {
            Txt: e
        };
        this.Scg.push(t)
    }
    MHv(e)
    {
        var t = this.RNo;
        i = (this.RNo = e, 0 <= t && t !== e && this.ERv.RefreshProxyDirectly(t); this.ERv.RefreshProxyDirectly(e); this.Scg[e].Data);
        this.Wjt(i), 0 <= t && t !== e && this.UiViewSequence?.PlayOrReplaySequenceByName("Switch")
    }
    Wjt(e)
    {
        var t;
        !e || e.ConfigId <= 0 ? (t = this.RNo - this.Oiy, 0 <= this.Oiy && 0 <= t && t < this.Vrf.length ? this.Fiy(this.Vrf[t]) : this.wHv()) : (this.GetItem(4)?.SetUIActive(!0); this.GetItem(7)?.SetUIActive(!1); this.GetItem(10)?.SetUIActive(!1); t = {
            BlessId: e.ConfigId,
            IncId: e.IncId,
            AllowToggleInteract: !1
        }; this.BNv?.Refresh(t, !1, 0))
    }
    Fiy(e)
    {
        this.GetItem(4)?.SetUIActive(!1);
        this.GetItem(10)?.SetUIActive(!1);
        this.GetItem(7)?.SetUIActive(!0);
        var t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig();
        i = t?.SlotEmptyIcon.get(e);
        r = this.GetSprite(8);
        i = (r && (i ? (r.SetUIActive(!0); this.SetSpriteByPath(i, r, !1)) : r.SetUIActive(!1)), t?.SlotName.get(e));
        r = this.GetText(9);
        r && i && LguiUtil_1.LguiUtil.SetLocalTextNew(r, i)
    }
    wHv()
    {
        this.GetItem(4)?.SetUIActive(!1);
        this.GetItem(7)?.SetUIActive(!1);
        this.GetItem(10)?.SetUIActive(!0)
    }
}
exports.RoverlikeDetailBlessTabView = RoverlikeDetailBlessTabView;
//# sourceMappingURL=RoverlikeDetailBlessTabView.js.map
