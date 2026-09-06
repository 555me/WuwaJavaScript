"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeOutsidePropTabView = void 0;
const Protocol_1 = require("../../../../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
RoverlikeGainEntry_1 = require("../../../Data/RoverlikeGainEntry");
RoverlikePropCardItem_1 = require("../../Card/RoverlikePropCardItem");
RoverlikeOutsideDefine_1 = require("./RoverlikeOutsideDefine");
RoverlikeOutsideTabViewBase_1 = require("./RoverlikeOutsideTabViewBase");
class RoverlikeOutsidePropTabView extends RoverlikeOutsideTabViewBase_1.RoverlikeOutsideTabViewBase
{
    constructor()
    {
        super(...arguments);
        this.Layout = RoverlikeOutsideTabViewBase_1.OUTSIDE_LAYOUT_COMPACT;
        this.YQv = void 0
    }
    async CreateDetailCardAsync()
    {
        this.YQv = new RoverlikePropCardItem_1.RoverlikePropCardItem, await this.YQv.CreateThenShowByActorAsync(this.GetSlotItem(11).GetOwner())
    }
    GetDetailItemComponent()
    {
        return this.GetSlotItem(11)
    }
    RefreshDetailCard(e)
    {
        e = {
            ConfigId: e.ConfigId,
            IsInGame: !1
        };
        this.YQv?.Refresh(e, !1, 0)
    }
    ShouldShowCollectProgress()
    {
        return !1
    }
    BuildScrollDataList()
    {
        var e = (ConfigManager_1.ConfigManager.RoverlikeConfig?.GetItemConfigList() ?? []).filter(e => 2 === e.Classify).slice().sort((e, r) => e.Quality !== r.Quality ? r.Quality - e.Quality : r.Id - e.Id);
        let r = -1;
        if (0 < e.length)
        {
            this.PushTitle(RoverlikeOutsideDefine_1.ROVERLIKE_OUTSIDE_TITLE_ITEM);
            for (const t of e)
            {
                var i = RoverlikeGainEntry_1.RoverlikeGainEntry.Create(Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainItem, t.Id);
                i = this.PushGrid(i);
                r < 0 && (r = i)
            }
        }
        return r
    }
    IsEntryLocked(e)
    {
        return !1
    }
}
exports.RoverlikeOutsidePropTabView = RoverlikeOutsidePropTabView;
//# sourceMappingURL=RoverlikeOutsidePropTabView.js.map
