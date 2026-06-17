"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchUnlockDataBase = void 0;
class FloroRanchUnlockDataBase
{

    constructor(t, s, o, e)
    {

        this.Id = 0;
        this.Type = 0;
        this.IsUnLock = !1;
        this.ConditionId = 0;
        this.Id = t;
        this.IsUnLock = s;
        this.ConditionId = o;
        this.Type = e
    }
    UpdateInfo(t, s)
    {

        this.IsUnLock = t;
        this.ConditionId = s
    }
    get IsDefaultUnlock()
    {

        return 0 === this.ConditionId
    }
}
exports.FloroRanchUnlockDataBase = FloroRanchUnlockDataBase;
//# sourceMappingURL=FloroRanchUnlockDataBase.js.map
