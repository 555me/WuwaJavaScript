"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeOutsideTabViewBase = exports.OUTSIDE_LAYOUT_COMPACT = exports.OUTSIDE_LAYOUT_WITH_ROLE = void 0;
const UE = require("ue");
UiTabViewBase_1 = require("../../../../../../../Ui/Base/UiTabViewBase");
LoopScrollView_1 = require("../../../../../../Util/ScrollView/LoopScrollView");
MultiTemplateScrollView_1 = require("../../../../../../Util/ScrollView/MultiTemplateScrollView");
ActivityControllerHolder_1 = require("../../../../../ActivityControllerHolder");
RoverlikeOutsideEntryGridItem_1 = require("./Item/RoverlikeOutsideEntryGridItem");
RoverlikeOutsideRoleItem_1 = require("./Item/RoverlikeOutsideRoleItem");
RoverlikeOutsideTitleItem_1 = require("./Item/RoverlikeOutsideTitleItem");
RoverlikeOutsideDefine_1 = require("./RoverlikeOutsideDefine");
roleColumn = [[0, UE.UIItem], [1, UE.UILoopScrollViewComponent], [2, UE.UIExtendToggle], [3, UE.UIItem]];
mainBody = [[4, UE.UIItem], [5, UE.UIMultiTemplateScrollViewComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIExtendToggle]];
exports.OUTSIDE_LAYOUT_WITH_ROLE = [...roleColumn, ...mainBody];
exports.OUTSIDE_LAYOUT_COMPACT = mainBody;
class RoverlikeOutsideTabViewBase extends UiTabViewBase_1.UiTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.J9y = new Map;
        this.MultiList = void 0;
        this.y2y = void 0;
        this.ScrollDataList = [];
        this.SelectedGridIndex = -1;
        this.Vlo = void 0;
        this.m0o = [];
        this.HI1 = 0;
        this.sby = !1;
        this.N0y = () =>
        {
            var t = new RoverlikeOutsideRoleItem_1.RoverlikeOutsideRoleItem;
            return t.OnClickCb = this.sa_;
            t.IsGridSelected = this.lft;
            t.GetHasRedDot = this.IsRoleRedDotVisible, t
        };
        this.sa_ = t =>
        {
            this.OnRoleRedDotClear(t.RoleId);
            t.RoleId === this.HI1 ? this.Vlo?.RefreshAllGridProxies() : (this.HI1 = t.RoleId; this.Vlo?.RefreshAllGridProxies(); this.OnRoleSelected(); this.RefreshList())
        };
        this.IsRoleRedDotVisible = (t, i) => t.HasRedDot ?? !1;
        this.lft = t => t.RoleId === this.HI1;
        this.sui = t =>
        {
            this.sby = 1 === t;
            this.RefreshList()
        };
        this.xlh = (t, i) =>
        {
            i !== this.SelectedGridIndex && (this.PlaySequence("Switch"); this.Rsy(i))
        };
        this.wsy = (t, i) => i === this.SelectedGridIndex;
        this.Pdy = (t, i) => this.IsEntryLocked(t)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = this.Layout.map((t, i) => [i, t[1]]);
        this.J9y.clear();
        this.Layout.forEach((t, i) => this.J9y.set(t[0], i))
    }
    SlotIndex(t)
    {
        return this.J9y.get(t) ?? -1
    }
    GetSlotItem(t)
    {
        return this.GetItem(this.SlotIndex(t))
    }
    get ActivityData()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()
    }
    async OnBeforeStartAsync()
    {
        var t = this.GetMultiTemplateScrollViewComponent(this.SlotIndex(5));
        t = (this.MultiList = new MultiTemplateScrollView_1.MultiTemplateScrollView(t); t.GetContent());
        this.y2y = t?.GetComponentByClass(UE.UIInturnAnimController.StaticClass()), await this.CreateDetailCardAsync()
    }
    OnStart()
    {
        this.V0y();
        this.H0y();
        this.ShouldShowToggle() && this.aby();
        this.ShouldShowRoleList() && this.j0y();
        this.RefreshList()
    }
    OnShowUiTabViewFromToggle()
    {
        this.MultiList && (this.PlaySequence("Start"); this.ShouldShowRoleList() && this.$0y(); this.RefreshList())
    }
    OnBeforeDestroy()
    {
        this.ShouldShowToggle() && this.GetExtendToggle(this.SlotIndex(16))?.OnStateChange.Remove(this.sui);
        this.MultiList = void 0;
        this.y2y = void 0;
        this.Vlo = void 0;
        this.ScrollDataList.length = 0;
        this.m0o = []
    }
    V0y()
    {
        this.GetSlotItem(0)?.SetUIActive(this.ShouldShowRoleList());
        this.GetSlotItem(15)?.SetUIActive(this.ShouldShowToggle());
        this.GetSlotItem(8)?.SetUIActive(this.ShouldShowCollectProgress());
        this.DTy(!1);
        this.GetSlotItem(13)?.SetUIActive(!1)
    }
    DTy(t)
    {
        this.GetSlotItem(3)?.SetUIActive(t);
        this.GetSlotItem(14)?.SetUIActive(!t)
    }
    j0y()
    {
        var t = this.GetLoopScrollViewComponent(this.SlotIndex(1));
        i = this.GetExtendToggle(this.SlotIndex(2))?.GetOwner();
        t && i && (this.Vlo = new LoopScrollView_1.LoopScrollView(t, i; this.N0y); this.$0y())
    }
    $0y()
    {
        this.m0o = this.BuildRoleDataList(), 0 !== this.m0o.length && (this.m0o.some(t => t.RoleId === this.HI1) || (this.HI1 = this.m0o[0].RoleId); this.Vlo?.RefreshByData(this.m0o))
    }
    BuildRoleDataList()
    {
        return []
    }
    OnRoleSelected()
    {}
    OnRoleRedDotClear(t)
    {}
    RefreshRoleGrids()
    {
        this.Vlo?.RefreshAllGridProxies()
    }
    IsSelectedRoleUnlocked()
    {
        return this.m0o.find(t => t.RoleId === this.HI1)?.Unlocked ?? !0
    }
    GetSelectedRoleId()
    {
        return this.HI1
    }
    aby()
    {
        var t = this.GetExtendToggle(this.SlotIndex(16));
        t && (this.sby = !1; t.SetToggleState(0, !1), t.OnStateChange.Add(this.sui))
    }
    IsShowAllChecked()
    {
        return this.sby
    }
    W0y()
    {
        var t;
        this.ShouldShowCollectProgress() && (t = this.ActivityData?.GetItemUnlockProgress() ??
        {
            Unlocked: 0,
            Total: 0
        }; this.GetText(this.SlotIndex(9))?.SetText(t.Unlocked + "/" + t.Total))
    }
    RefreshList()
    {
        var t, i;
        this.ScrollDataList.length = 0;
        this.SelectedGridIndex = -1;
        this.ShouldShowRoleList() && !this.IsSelectedRoleUnlocked() ? this.K0y() : (this.DTy(!1); this.GetSlotItem(4)?.SetUIActive(!0); t = this.BuildScrollDataList(), (i = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.ScrollDataList)).ScrollToGridIndex = 0; this.MultiList.RefreshByData(i); this.S2y(); this.W0y(), 0 <= t ? this.Rsy(t) : this.Dsy())
    }
    K0y()
    {
        var t = this.m0o.find(t => t.RoleId === this.HI1);
        i = (this.GetSlotItem(4)?.SetUIActive(!1); this.DTy(!0), new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.ScrollDataList));
        i = (this.MultiList.RefreshByData(i); this.Dsy(), t?.UnlockDesc ? t.UnlockDesc : RoverlikeOutsideDefine_1.ROVERLIKE_OUTSIDE_ROLE_LOCKED);
        this.OnRefreshRoleLockedDesc(i)
    }
    OnRefreshRoleLockedDesc(t)
    {}
    PushTitle(t)
    {
        var i = new RoverlikeOutsideTitleItem_1.RoverlikeOutsideTitleTemplateData;
        i.Data = {
            TitleKey: t
        };
        this.ScrollDataList.push(i)
    }
    PushTitleIcon(t)
    {
        var i = new RoverlikeOutsideTitleItem_1.RoverlikeOutsideTitleTemplateData;
        i.Data = {
            IconPath: t
        };
        this.ScrollDataList.push(i)
    }
    PushTitleIconWithText(t, i)
    {
        var e = new RoverlikeOutsideTitleItem_1.RoverlikeOutsideTitleTemplateData;
        e.Data = {
            IconPath: t,
            TitleKey: i
        };
        this.ScrollDataList.push(e)
    }
    PushGrid(t)
    {
        var i = new RoverlikeOutsideEntryGridItem_1.RoverlikeOutsideEntryGridItemTemplateData;
        return i.Data = t;
        i.OnClickCb = this.xlh;
        i.IsSelected = this.wsy;
        i.GetLockState = this.Pdy;
        this.ScrollDataList.push(i);
        this.ScrollDataList.length - 1
    }
    Rsy(t)
    {
        var i = this.SelectedGridIndex;
        i = (this.SelectedGridIndex = t, 0 <= i && i !== t && this.MultiList.RefreshProxyDirectly(i); this.MultiList.RefreshProxyDirectly(t); this.ScrollDataList[t].Data);
        this.Wjt(i)
    }
    Wjt(t)
    {
        !t || t.ConfigId <= 0 ? this.Dsy() : (this.GetDetailItemComponent()?.SetUIActive(!0); this.RefreshDetailCard(t))
    }
    Dsy()
    {
        this.GetDetailItemComponent()?.SetUIActive(!1)
    }
    H0y()
    {
        var t = this.GetDetailItemComponent();
        for (const e of [10, 11, 12])
        {
            var i = this.GetSlotItem(e);
            i && i !== t && i.SetUIActive(!1)
        }
    }
    PlaySequence(t)
    {
        this.UiViewSequence?.PlayOrReplaySequenceByName(t)
    }
    S2y()
    {
        this.y2y?.Play("", -1, !0)
    }
    ShouldShowRoleList()
    {
        return !1
    }
    ShouldShowToggle()
    {
        return !1
    }
    ShouldShowCollectProgress()
    {
        return !1
    }
}
exports.RoverlikeOutsideTabViewBase = RoverlikeOutsideTabViewBase;
//# sourceMappingURL=RoverlikeOutsideTabViewBase.js.map
