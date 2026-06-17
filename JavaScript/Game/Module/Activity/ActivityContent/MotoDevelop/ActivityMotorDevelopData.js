"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityMotorDevelopData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
FIRSTOPEN = 1;
FIRSTUNLOCK = 2;
class ActivityMotorDevelopData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.QY = new Map
    }
    PhraseEx(t)
    {

        t = t.Vkg?.vlu;
        t && this.InitMotorDevelopTask(t)
    }
    InitMotorDevelopTask(t)
    {

        this.QY.clear();
        for (const e of t) this.QY.set(e.s5n, e)
    }
    UpdateMotorDevelopTask(t)
    {

        for (const e of t) this.QY.set(e.s5n, e)
    }
    GetMotorDevelopTaskList()
    {

        return Array.from(this.QY.values())
    }
    SetActivityFirstUnlockUnReadFlag(t)
    {

        ModelManager_1.ModelManager.ActivityModel?.SaveActivityData(this.Id, FIRSTUNLOCK, 0, 0, t)
    }
    CheckAndCloseFirstUnlockReadFlag()
    {

        this.IsUnLock() && this.SetActivityFirstUnlockUnReadFlag(0)
    }
    GetExDataRedPointShowState()
    {

        if (ModelManager_1.ModelManager.ActivityModel?.GetActivityCacheData(this.Id, 0, FIRSTOPEN, 0, 0)) return !0;
        if (ModelManager_1.ModelManager.ActivityModel?.GetActivityCacheData(this.Id, 0, FIRSTUNLOCK, 0, 0)) return !0;
        for (const t of Array.from(this.QY.values()))
            if (t.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish) return !0;
        return !1
    }
    GetExDataFinishShowState()
    {

        for (const t of Array.from(this.QY.values()))
            if (t.H6n !== Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken) return !1;
        return !0
    }
}
exports.ActivityMotorDevelopData = ActivityMotorDevelopData;
//# sourceMappingURL=ActivityMotorDevelopData.js.map
