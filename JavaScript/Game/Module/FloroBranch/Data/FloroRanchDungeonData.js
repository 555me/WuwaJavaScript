"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchDungeonData = void 0;
class FloroRanchDungeonData
{

    constructor(t)
    {

        this.Lo = void 0;
        this.ynu = [];
        this.P4e = !1;
        this.Qmu = 0;
        this.Lo = t
    }
    PushSubDungeonData(t)
    {

        this.ynu.push(t)
    }
    UpdateUnLockState(t)
    {

        this.P4e = t;
        for (const e of this.ynu) e.IsInstanceUnlock = !0
    }
    get IsUnLock()
    {

        return this.P4e
    }
    set ConditionId(t)
    {

        this.Qmu = t
    }
    get ConditionId()
    {

        return this.Qmu
    }
    get Id()
    {

        return this.Lo.Id
    }
    get SortId()
    {

        return this.Lo.SortId
    }
    get DelayTime()
    {

        return this.Lo.DelayTime
    }
    GetDungeonName()
    {

        return this.Lo.Name
    }
    GetSubDungeonData()
    {

        return this.ynu
    }
    GetLatestSubDungeonData()
    {

        let t = this.ynu[0];
        for (const e of this.ynu)
        {

            if (!e.IsUnLock) return t;
            t = e
        }
        return t
    }
    get IsDifficulty()
    {

        return 1 === this.Lo.Difficulty
    }
    get RomeNumIcon()
    {

        return this.Lo.RomeIconPath
    }
    get HasRedDot()
    {

        if (this.IsUnLock)
            for (const t of this.ynu)
                if (t.HasRedDot) return !0;
        return !1
    }
}
exports.FloroRanchDungeonData = FloroRanchDungeonData;
//# sourceMappingURL=FloroRanchDungeonData.js.map
