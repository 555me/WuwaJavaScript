"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeOutsideBlessTabView = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../../../../Core/Define/Net/Protocol");
StringUtils_1 = require("../../../../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
RoverlikeGainEntry_1 = require("../../../Data/RoverlikeGainEntry");
RoverlikeBlessingCardItem_1 = require("../../Card/RoverlikeBlessingCardItem");
RoverlikeOutsideDefine_1 = require("./RoverlikeOutsideDefine");
RoverlikeOutsideTabViewBase_1 = require("./RoverlikeOutsideTabViewBase");
class RoverlikeOutsideBlessTabView extends RoverlikeOutsideTabViewBase_1.RoverlikeOutsideTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.Layout = RoverlikeOutsideTabViewBase_1.OUTSIDE_LAYOUT_WITH_ROLE;
        this.YQv = void 0;
        this.IsRoleRedDotVisible = e => this.VPy(e.RoleId)
    }
    async CreateDetailCardAsync()
    {
        this.YQv = new RoverlikeBlessingCardItem_1.RoverlikeBlessingCardItem, await this.YQv.CreateThenShowByActorAsync(this.GetSlotItem(10).GetOwner())
    }
    OnStart()
    {
        super.OnStart();
        this.ActivityData?.MarkBlessUnlockRedDotRead()
    }
    OnShowUiTabViewFromToggle()
    {
        super.OnShowUiTabViewFromToggle();
        this.ActivityData?.MarkBlessUnlockRedDotRead()
    }
    OnBeforeDestroy()
    {
        this.ActivityData?.ClearNewUnlockedBlessIds(), super.OnBeforeDestroy()
    }
    GetDetailItemComponent()
    {
        return this.GetSlotItem(10)
    }
    RefreshDetailCard(e)
    {
        e = {
            BlessId: e.ConfigId,
            AllowToggleInteract: !1
        };
        this.YQv?.Refresh(e, !1, 0)
    }
    ShouldShowRoleList()
    {
        return !0
    }
    OnRoleSelected()
    {
        this.PlaySequence("Switch01")
    }
    OnRefreshRoleLockedDesc(e)
    {
        var i = this.PTy();
        i && (StringUtils_1.StringUtils.IsEmpty(e) ? i.SetText("") : LguiUtil_1.LguiUtil.SetLocalTextNew(i, e))
    }
    ShouldShowToggle()
    {
        return !0
    }
    BuildRoleDataList()
    {
        var e = this.ActivityData?.Id ?? 0;
        i = [];
        for (const t of (ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessRoleConfigList() ?? []).slice().sort((e, i) => e.SortId - i.SortId)) 0 < e && t.ActivityId !== e || i.push(
        {
            RoleId: t.Id,
            IconPath: t.RoleIcon,
            Unlocked: this.ActivityData?.IsBlessRoleUnlocked(t.Id) ?? !1,
            UnlockDesc: t.UnlockDesc,
            HasRedDot: this.VPy(t.Id)
        });
        return i
    }
    VPy(e)
    {
        var i = this.ActivityData;
        if (i)
            for (const t of i.GetNewUnlockedBlessIds())
                if (ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessConfig(t)?.BlessRoleId === e) return !0;
        return !1
    }
    OnRoleRedDotClear(e)
    {
        var i = this.ActivityData;
        if (i)
        {
            for (const t of [...i.GetNewUnlockedBlessIds()]) ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessConfig(t)?.BlessRoleId === e && i.MarkBlessNewUnlockedRead(t);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, i.Id);
            this.RefreshRoleGrids()
        }
    }
    BuildScrollDataList()
    {
        var e;
        i = this.GetSelectedRoleId();
        t = this.IsShowAllChecked();
        r = this.ActivityData?.GetParamConfig().SlotList ?? [];
        o = new Set(r);
        s = [];
        n = [];
        for (const h of ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessConfigList() ?? []) 0 < i && h.BlessRoleId !== i || !t && 1 !== h.Level || (e = RoverlikeGainEntry_1.RoverlikeGainEntry.Create(Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainBless, h.Id), (o.has(h.SlotId) ? s : n).push(e));
        this.Bsy(s);
        this.Bsy(n);
        let a = -1;
        if (0 < s.length)
        {
            this.PushTitle(RoverlikeOutsideDefine_1.ROVERLIKE_OUTSIDE_TITLE_BLESS_CORE);
            for (const v of s)
            {
                var l = this.PushGrid(v);
                a < 0 && (a = l)
            }
        }
        if (0 < n.length)
        {
            this.PushTitle(RoverlikeOutsideDefine_1.ROVERLIKE_OUTSIDE_TITLE_BLESS_NORMAL);
            for (const f of n)
            {
                var u = this.PushGrid(f);
                a < 0 && (a = u)
            }
        }
        return a
    }
    IsEntryLocked(e)
    {
        return !this.ActivityData?.IsBlessUnlocked(e.ConfigId)
    }
    PTy()
    {
        var e = this.GetSlotItem(3)?.GetOwner();
        return e && 0 < (e = UE.LGUIBPLibrary.GetComponentsInChildren(e, UE.UIText.StaticClass(), !0)).Num() ? e.Get(0) : void 0
    }
    Bsy(e)
    {
        e.sort((e, i) =>
        {
            var t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e.ConfigId)?.Quality ?? 0;
            r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(i.ConfigId)?.Quality ?? 0;
            return t !== r ? r - t : e.ConfigId - i.ConfigId
        })
    }
}
exports.RoverlikeOutsideBlessTabView = RoverlikeOutsideBlessTabView;
//# sourceMappingURL=RoverlikeOutsideBlessTabView.js.map
