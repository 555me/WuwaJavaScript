"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoLevelData = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ModelManager_1 = require("../../../Manager/ModelManager");
class KurotatoLevelData
{
    constructor(t, e)
    {
        this.Lo = void 0;
        this.LOe = 0;
        this.P4e = !1;
        this.jqc = !1;
        this.cTp = 0;
        this.dTp = 0;
        this.mTp = 0;
        this.gTp = 0;
        this.xs0 = void 0;
        this.Lo = t;
        this.LOe = e
    }
    set UnlockTime(t)
    {
        this.cTp = t
    }
    get UnlockTime()
    {
        return this.cTp
    }
    IsReachUnlockTime()
    {
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        return 0 === this.cTp || this.UnlockTime < t
    }
    set IsUnLock(t)
    {
        this.P4e = t
    }
    get IsUnLock()
    {
        return !!this.IsReachUnlockTime() && this.P4e
    }
    set IsFinished(t)
    {
        this.jqc = t
    }
    get IsFinished()
    {
        return this.jqc
    }
    set HistoryWave(t)
    {
        this.dTp = t
    }
    get HistoryWave()
    {
        return this.dTp
    }
    set HistoryKillNum(t)
    {
        this.mTp = t
    }
    get HistoryKillNum()
    {
        return this.mTp
    }
    set HistoryRoleId(t)
    {
        this.gTp = t
    }
    get HistoryRoleId()
    {
        return this.gTp
    }
    get ArchiveWave()
    {
        return this.xs0?.PEp ?? -1
    }
    get IsArchiveSpecialWave()
    {
        return 1 === this.xs0?.xMy
    }
    set ArchivedData(t)
    {
        this.xs0 = t
    }
    get ArchivedData()
    {
        return this.xs0
    }
    get HasArchivedData()
    {
        return void 0 !== this.xs0
    }
    get HasHistory()
    {
        return 0 !== this.gTp
    }
    get HasRedDot()
    {
        return !!this.IsUnLock && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.LOe, 0, 4; this.Id, 0)
    }
    ReadRedDot()
    {
        this.IsUnLock && this.HasRedDot && (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.LOe, 4; this.Id, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.LOe))
    }
    get Id()
    {
        return this.Lo.Id
    }
    get Name()
    {
        return this.Lo.Name
    }
    get PreId()
    {
        return this.Lo.PerId
    }
    get Number()
    {
        return this.Lo.Number
    }
    get IsEndless()
    {
        return 3 === this.Lo.LevelGroup
    }
    get TotalWave()
    {
        return this.Lo.TotalWave
    }
    get SortId()
    {
        return this.Lo.SortId
    }
    get LevelGroup()
    {
        return this.Lo.LevelGroup
    }
    get Difficulty()
    {
        return this.Lo.Difficulty
    }
}
exports.KurotatoLevelData = KurotatoLevelData;
//# sourceMappingURL=KurotatoLevelData.js.map
