"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeLevelSelectData = void 0;
const EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class RoverlikeLevelSelectData
{
    constructor()
    {
        this.ActivityId = 0;
        this.LastSelectedInstId = 0;
        this.LastEnterPassed = !0;
        this.SelectedLootId = 0;
        this.SelectedLootLv = 0;
        this.pyv = new Map;
        this.hJv = new Map
    }
    GetSelectedRoleTypeId(e)
    {
        return this.hJv.get(e) ?? 0
    }
    SetSelectedRoleTypeId(e, t)
    {
        0 < e && this.hJv.set(e, t)
    }
    Reset()
    {
        this.LastSelectedInstId = 0;
        this.pyv.clear();
        this.hJv.clear()
    }
    PhraseEx(e, t)
    {
        this.ActivityId = e;
        e = t.igv;
        this.LastSelectedInstId = e?.T_v ?? 0;
        this.UpdateEntries(t.nkg ?? [])
    }
    UpdateEntries(e)
    {
        if (!(e.length <= 0))
        {
            for (const t of e) this.pyv.set(t.r6n, t);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeLevelInfoUpdate)
        }
    }
    IsUnlocked(e)
    {
        return !0 === this.pyv.get(e)?.V1v
    }
    GetUnlockedInsIdList()
    {
        var e, t;
        s = [];
        for ([e, t] of this.pyv) t.V1v && s.push(e);
        return s
    }
    IsPassed(e)
    {
        return this.vyv(this.pyv.get(e)?.H1v)
    }
    GetItemDataList()
    {
        return this.yyv().map(e => this.Syv(e.InstId))
    }
    GetItemData(e)
    {
        if (ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfig(e)) return this.Syv(e)
    }
    GetDefaultSelectInstId()
    {
        var e = this.yyv();
        if (0 === e.length) return 0;
        if (!this.LastEnterPassed && 0 < this.LastSelectedInstId && this.IsUnlocked(this.LastSelectedInstId)) return this.LastSelectedInstId;
        let t = 0;
        for (const s of e) this.IsUnlocked(s.InstId) && (t = s.InstId);
        return 0 < t ? t : e[0].InstId
    }
    GetMaxLevelSortId()
    {
        var e = this.yyv();
        return 0 === e.length ? 0 : e[e.length - 1].SortId
    }
    Syv(e)
    {
        var t = this.pyv.get(e);
        return {
            InstId: e,
            Unlocked: !0 === t?.V1v,
            Passed: this.vyv(t?.H1v)
        }
    }
    yyv()
    {
        return (ConfigManager_1.ConfigManager.RoverlikeConfig?.GetInsConfigList() ?? []).filter(e => this.ActivityId <= 0 || e.ActivityId === this.ActivityId).slice().sort((e, t) => e.SortId - t.SortId)
    }
    vyv(e)
    {
        return "number" == typeof e && 0 < e
    }
}
exports.RoverlikeLevelSelectData = RoverlikeLevelSelectData;
//# sourceMappingURL=RoverlikeLevelSelectData.js.map
