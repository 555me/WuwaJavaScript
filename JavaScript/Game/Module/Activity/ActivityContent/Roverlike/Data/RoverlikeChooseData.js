"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeChooseData = void 0;
const Protocol_1 = require("../../../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../../../Manager/ModelManager");
RoverlikeGainEntry_1 = require("./RoverlikeGainEntry");
class RoverlikeChooseData
{
    constructor(e)
    {
        if (this.BindId = 0; this.SubViewIncId = 0; this.Type = Protocol_1.Aki.Protocol.vgv.Proto_RoverRogueBlessSelect; this.Layer = 0; this.IsSelect = !1; this.MaxTime = 0; this.UseTime = 0; this.RefreshCost = 0; this.Entries = []; this.BindId = e.RHn; this.Type = e.h5n; this.Layer = e.AHn; this.IsSelect = e.k2s; this.MaxTime = e.X2s; this.UseTime = e.Y2s; this.RefreshCost = e.fm1; this.Entries = [], e.BHn)
            for (const t of e.BHn) this.Entries.push(new RoverlikeGainEntry_1.RoverlikeGainEntry(t))
    }
    EnableRefresh()
    {
        return 0 < this.MaxTime
    }
    HasRefreshTime()
    {
        return this.UseTime < this.MaxTime
    }
    HasRefreshCost()
    {
        return (ModelManager_1.ModelManager.RoverlikeModel.Gold ?? 0) >= this.RefreshCost
    }
    CanRefresh()
    {
        return !!this.EnableRefresh() && !(this.UseTime >= this.MaxTime || (ModelManager_1.ModelManager.RoverlikeModel.Gold ?? 0) < this.RefreshCost)
    }
}
exports.RoverlikeChooseData = RoverlikeChooseData;
//# sourceMappingURL=RoverlikeChooseData.js.map
