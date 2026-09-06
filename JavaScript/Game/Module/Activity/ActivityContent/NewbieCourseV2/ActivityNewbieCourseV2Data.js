"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityNewbieCourseV2Data = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
ActivityNewbieCourseV2Config_1 = require("./ActivityNewbieCourseV2Config");
class ActivityNewbieCourseV2Data extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.B2e = new Set;
        this.osv = 0
    }
    OnInit(t)
    {
        this.nsv(t)
    }
    PhraseEx(t)
    {
        this.nsv(t);
        this.B2e.clear();
        this.SetReceiveData(t.tA0?.Tps ?? [])
    }
    nsv(t)
    {
        var e = t.tA0;
        void 0 !== e?.Pps ? this.osv = Number(MathUtils_1.MathUtils.LongToBigInt(e.Pps)) : void 0 !== t.Pps ? this.osv = Number(MathUtils_1.MathUtils.LongToBigInt(t.Pps)) : this.osv = 0
    }
    GetProtocolBeginOpenTime()
    {
        return this.osv
    }
    GetExDataRedPointShowState()
    {
        return this.b2e()
    }
    GetExDataFinishShowState()
    {
        var t = ActivityNewbieCourseV2Config_1.activityNewbieCourseV2Config.GetConfigList(this.Id);
        if (t.length <= 0) return !1;
        for (const e of t)
            if (3 !== this.GetRewardState(e.TargetLevel)) return !1;
        return !0
    }
    SetReceiveData(t)
    {
        this.B2e.clear();
        for (const e of t) this.B2e.add(e)
    }
    AddReceivedData(t)
    {
        this.B2e.add(t)
    }
    GetRewardState(t)
    {
        return (ModelManager_1.ModelManager.PlayerInfoModel?.GetPlayerLevel() ?? 0) < t ? 1 : this.B2e.has(t) ? 3 : 2
    }
    b2e()
    {
        for (const t of ActivityNewbieCourseV2Config_1.activityNewbieCourseV2Config.GetConfigList(this.Id))
            if (2 === this.GetRewardState(t.TargetLevel)) return !0;
        return !1
    }
}
exports.ActivityNewbieCourseV2Data = ActivityNewbieCourseV2Data;
//# sourceMappingURL=ActivityNewbieCourseV2Data.js.map
