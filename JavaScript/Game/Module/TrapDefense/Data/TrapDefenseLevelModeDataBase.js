"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseLevelModeDataBase = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    TrapDefenseLevelData_1 = require("./TrapDefenseLevelData");
class TrapDefenseLevelModeDataBase {
    constructor(e) {
        this.ActivityId = 0, this.LevelDataList = [], this.CacheReachOpenTimeLevels = new Set, this
            .IsChangeCacheLevels = !1, this.ActivityId = e
    }
    static Create(e) {
        e = new this(e);
        return e.Init(), e.InitLocalData(), e
    }
    InitLocalData() {
        this.CacheReachOpenTimeLevels = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.TrapDefenseLevelReachOpenTime) ?? new Set
    }
    SaveCacheReachOpenTimeLevels() {
        this.IsChangeCacheLevels && (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.TrapDefenseLevelReachOpenTime, this.CacheReachOpenTimeLevels), this
            .IsChangeCacheLevels = !1)
    }
    AddLevelConfig(e) {
        e = TrapDefenseLevelData_1.TrapDefenseLevelData.Create(e);
        return this.LevelDataList.push(e), e
    }
    SortLevelDataList() {
        this.LevelDataList.sort((e, t) => {
            var r = e.Config.NextId,
                i = t.Config.NextId;
            return r === i ? e.Id - t.Id : 0 === r ? 1 : 0 === i ? -1 : r - i
        }), this.LevelDataList.forEach((e, t) => {
            e.SetPosition(t + 1)
        })
    }
    GetModeStarProgress() {
        return [this.GetModeAllGetStarNum(), this.GetModeTotalStar()]
    }
    GetModeAllGetStarNum() {
        return this.LevelDataList.reduce((e, t) => t.ReachTargetIndexList.length + e, 0)
    }
    GetModeTotalStar() {
        return this.LevelDataList.reduce((e, t) => t.Config.StarRatingConditions.length + e, 0)
    }
    GetNextChallengeData() {
        var e = this.LevelDataList.findIndex(e => !e.IsUnlock);
        return e < 0 ? this.LevelDataList[this.LevelDataList.length - 1] : 0 === e ? this.LevelDataList[0] : this
            .LevelDataList[e - 1]
    }
    RedDotLevelReachOpenTime() {
        for (const e of this.LevelDataList)
            if (!this.CacheReachOpenTimeLevels.has(e.Id) && e.IsReachOpenTimeIgnoreZero()) return !0;
        return !1
    }
    CheckLevelReachOpenTimeRedDotState(e) {
        return !!this.GetLevelReachOpenTimeRedDotState(e) && (this.IsChangeCacheLevels = !0, this
            .CacheReachOpenTimeLevels.add(e.Id), EventSystem_1.EventSystem.Emit(this
                .GetLevelReachOpenTimeRedDotEventName()), ActivityControllerHolder_1.ActivityControllerHolder
            .ActivityTrapDefenseController?.RefreshActivityRedDot(), !0)
    }
    GetLevelReachOpenTimeRedDotState(e) {
        return !this.CacheReachOpenTimeLevels.has(e.Id) && e.IsReachOpenTimeIgnoreZero()
    }
    GetLevelReachOpenTimeRedDotEventName() {
        return EventDefine_1.EEventName.RedDotUpdateTrapDefenseLevelModeLevelReachOpenTime
    }
}
exports.TrapDefenseLevelModeDataBase = TrapDefenseLevelModeDataBase;
//# sourceMappingURL=TrapDefenseLevelModeDataBase.js.map
