"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.sheriffCriminalIdentityTxt = exports.sheriffShopTabMenuName = exports.sheriffQuestMarkIconRecord = exports.SheriffAnomalyInfo = exports.SheriffCriminalInfo = void 0;
const CommonDefine_1 = require("../../../Core/Define/CommonDefine");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
class SheriffCriminalInfo
{
    constructor()
    {
        this.ZoneId = 0;
        this.CriminalId = 0;
        this.Identity = 0;
        this.State = 0;
        this.AnomalyId = 0
    }
    UpdateByProto(t, s)
    {
        s && (this.ZoneId = s);
        this.CriminalId = t.ai0;
        this.Identity = t.ca0;
        this.State = t.Y4n;
        this.Identity = t.ca0;
        s = ConfigManager_1.ConfigManager.SheriffConfig?.GetCriminalConfigById(this.CriminalId);
        s && (this.AnomalyId = s.SheriffAnomalyId)
    }
}
exports.SheriffCriminalInfo = SheriffCriminalInfo;
class SheriffAnomalyInfo
{
    constructor()
    {
        this.ZoneId = 0;
        this.AnomalyId = 0;
        this.ClueIds = [];
        this.ProgressIds = [];
        this.EndingId = 0;
        this.EndingTime = 0;
        this.Progress = 0;
        this.State = 0;
        this.IsActivated = !1;
        this.CriminalId = 0;
        this.IsUnlocked = !1;
        this.MarkId = 0;
        this.HasInit = !1;
        this.NeedOpenReport = !1
    }
    UpdateByProto(t, s)
    {
        s && (this.ZoneId = s);
        this.AnomalyId = t.hi0;
        this.ClueIds = t.li0 ? [...t.li0] : this.ClueIds, t._i0 && this.DoProgressIdLogic(t._i0);
        this.Progress = this.LI0();
        this.EndingId = t.ax1;
        var s = MathUtils_1.MathUtils.LongToNumber(t.i4m) / CommonDefine_1.MILLIONSECOND_PER_SECOND;
        i = 0 !== (ConfigManager_1.ConfigManager.SheriffConfig?.GetAnomalyConfigById(this.AnomalyId))?.MarkId;
        i = (this.NeedOpenReport = this.HasInit && 0 === this.EndingTime && 0 != s && i; this.HasInit = !0; this.EndingTime = s; this.IsActivated = t.qp0, ConfigManager_1.ConfigManager.SheriffConfig?.GetAnomalyConfigById(this.AnomalyId));
        this.CriminalId = i?.CriminalId ?? 0;
        this.MarkId = i?.MarkId ?? 0;
        this.IsUnlocked = t.srv;
        this.State = this.CalAnomalyState()
    }
    DoProgressIdLogic(t)
    {
        this.ProgressIds.length = 0;
        var s;
        i = new Map;
        e = new Set;
        for (const r of t)
        {
            var o = ConfigManager_1.ConfigManager.SheriffConfig.GetProgressConfigById(r);
            0 !== o.GroupId ? (!i.has(o.GroupId) || i.get(o.GroupId)[1] < o.GroupPriority) && i.set(o.GroupId, [r, o.GroupPriority]) : e.add(r)
        }
        for ([, [s]] of i) e.add(s);
        for (const h of t) e.has(h) && this.ProgressIds.push(h)
    }
    LI0()
    {
        let t = 0;
        for (const i of this.ProgressIds)
        {
            var s = ConfigManager_1.ConfigManager.SheriffConfig?.GetProgressConfigById(i);
            s && (t = Math.max(t, s.Percent))
        }
        return t
    }
    CalAnomalyState()
    {
        var t = ConfigManager_1.ConfigManager.SheriffConfig?.GetAnomalyConfigById(this.AnomalyId);
        if (!t) return 0;
        if (!this.IsUnlocked) return 0;
        if (0 < this.EndingTime) return 4;
        let s = !1;
        for (const i of t.UnlockMarkIds)
            if (ModelManager_1.ModelManager.MapModel.IsTeleportLocked(i))
            {
                s = !0;
                break
            } return !this.IsActivated && s ? 1 : 0 === this.Progress ? 2 : 3
    }
}
exports.SheriffAnomalyInfo = SheriffAnomalyInfo;
exports.sheriffQuestMarkIconRecord = {
    [1]:
    {
        [0]: "SP_IconMap_Task_10_05_UI",
        1: "SP_IconMap_Task_10_1_UI",
        2: "SP_IconMap_Task_10_UI",
        3: "SP_IconMap_Task_10_UI"
    },
    2:
    {
        [0]: "SP_IconMap_Task_02_4_UI",
        1: "SP_IconMap_Task_02_1_UI",
        2: "SP_IconMap_Task_02_UI",
        3: "SP_IconMap_Task_02_UI"
    }
};
exports.sheriffShopTabMenuName = {
    [1]: "Sheriff_Shop_3",
    2: "Sheriff_Shop_4",
    3: "Sheriff_Shop_5"
};
exports.sheriffCriminalIdentityTxt = {
    [0]: "Sheriff_HudDesc_4",
    1: "Sheriff_HudDesc_5"
};
//# sourceMappingURL=SheriffDefine.js.map
