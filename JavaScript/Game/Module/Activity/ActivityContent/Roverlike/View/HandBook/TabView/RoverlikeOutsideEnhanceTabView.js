"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeOutsideEnhanceTabView = void 0;
const Protocol_1 = require("../../../../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
RoverlikeGainEntry_1 = require("../../../Data/RoverlikeGainEntry");
RoverlikeReinforcementCardItem_1 = require("../../Card/RoverlikeReinforcementCardItem");
RoverlikeOutsideTabViewBase_1 = require("./RoverlikeOutsideTabViewBase");
class RoverlikeOutsideEnhanceTabView extends RoverlikeOutsideTabViewBase_1.RoverlikeOutsideTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.Layout = RoverlikeOutsideTabViewBase_1.OUTSIDE_LAYOUT_COMPACT;
        this.UQv = void 0
    }
    async CreateDetailCardAsync()
    {
        this.UQv = new RoverlikeReinforcementCardItem_1.RoverlikeReinforcementCardItem, await this.UQv.CreateThenShowByActorAsync(this.GetSlotItem(12).GetOwner())
    }
    GetDetailItemComponent()
    {
        return this.GetSlotItem(12)
    }
    RefreshDetailCard(e)
    {
        e = {
            ConfigId: e.ConfigId,
            AllowToggleInteract: !1
        };
        this.UQv?.Refresh(e, !1, 0)
    }
    BuildScrollDataList()
    {
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleEnhanceConfigList() ?? [];
        let r = -1;
        for (const o of ConfigManager_1.ConfigManager.RoverlikeConfig?.GetRoleTypeConfigList() ?? [])
        {
            var i = e.filter(e => (e.RoleType ?? []).includes(o.Id));
            if (0 !== i.length)
            {
                this.PushTitleIconWithText(o.ElementIcon, o.Element);
                for (const a of i)
                {
                    var t = RoverlikeGainEntry_1.RoverlikeGainEntry.Create(Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainRoleEnhance, a.Id);
                    t = this.PushGrid(t);
                    r < 0 && (r = t)
                }
            }
        }
        return r
    }
    IsEntryLocked(e)
    {
        return !1
    }
}
exports.RoverlikeOutsideEnhanceTabView = RoverlikeOutsideEnhanceTabView;
//# sourceMappingURL=RoverlikeOutsideEnhanceTabView.js.map
