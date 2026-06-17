"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseRougeModeData = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    TrapDefenseBdData_1 = require("./TrapDefenseBdData"),
    TrapDefenseLevelModeDataBase_1 = require("./TrapDefenseLevelModeDataBase");
class TrapDefenseRougeModeData extends TrapDefenseLevelModeDataBase_1.TrapDefenseLevelModeDataBase {
    constructor() {
        super(...arguments), this.BdDataList = [], this.BdDataListIgnoreZero = [], this.BdDataMap = new Map,
            this.BdBuffDataMap = new Map, this.BdBuffDataList = [], this.LastGetBdBuffData = void 0, this
            .IsCheckBdProgress = !1, this.CacheIsOpenMode = void 0, this.CacheUnlockBdBuffs = new Set, this
            .IsChangeCacheBdBuffs = !1
    }
    Init() {
        this.I5u()
    }
    I5u() {
        for (const t of ConfigManager_1.ConfigManager.TrapDefenseConfig.GetAllBdList()) {
            var e = TrapDefenseBdData_1.TrapDefenseBdData.Create(t);
            this.BdDataList.push(e), this.BdDataMap.set(e.Id, e), e.BdBuffDataList.forEach(e => {
                this.BdBuffDataMap.set(e.Id, e), this.BdBuffDataList.push(e)
            }), e.IsZeroBdType() || this.BdDataListIgnoreZero.push(e)
        }
        this.BdDataList.sort((e, t) => e.Id - t.Id), this.BdDataListIgnoreZero.sort((e, t) => e.Id - t.Id)
    }
    InitLocalData() {
        super.InitLocalData(), this.CacheIsOpenMode = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.TrapDefenseRougeModeOpen), this.CacheUnlockBdBuffs = LocalStorage_1
            .LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.TrapDefenseBdBuffUnlock) ??
            new Set
    }
    SaveCacheUnlockBdBuffs() {
        this.IsChangeCacheBdBuffs && (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.TrapDefenseBdBuffUnlock, this.CacheUnlockBdBuffs), this
            .IsChangeCacheBdBuffs = !1)
    }
    GetBdDataListIsActive() {
        return this.BdDataList.filter(e => e.IsActive())
    }
    SetLastGetBdBuffData(e) {
        this.LastGetBdBuffData = e
    }
    SetIsCheckBdProgress(e) {
        this.IsCheckBdProgress = e
    }
    GetEndlessPassedMaxWaveTimes() {
        let t = 0;
        return this.LevelDataList.filter(e => e.IsEndless)
            .forEach(e => {
                e.MaxFinishWaveTimes > t && (t = e.MaxFinishWaveTimes)
            }), t
    }
    GetUnlockTime() {
        let t = 1 / 0;
        return this.LevelDataList.forEach(e => {
            t = Math.min(t, e.UnlockTime)
        }), t
    }
    GetUnlockRemainTime() {
        var e, t = this.GetUnlockTime();
        return 0 === t ? 0 : (e = TimeUtil_1.TimeUtil.GetServerTime(), Math.max(0, t - e))
    }
    CanEnterRougeMode() {
        return !!this.ModeIsOpen() && this.LevelDataList.some(e => e.IsUnlockCondition)
    }
    ModeIsOpen() {
        return this.LevelDataList.some(e => e.IsReachOpenTime())
    }
    RedDotModeOpen() {
        return void 0 !== this.CacheIsOpenMode ? this.CacheIsOpenMode : !!this.ModeIsOpen() && (LocalStorage_1
            .LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.TrapDefenseRougeModeOpen, !
                0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .TrapDefenseRougeModeOpenSub, !0), this.CacheIsOpenMode = !0)
    }
    CheckModeOpenRedDotState() {
        return !!this.CacheIsOpenMode && (this.CacheIsOpenMode = !1, LocalStorage_1.LocalStorage.SetPlayer(
                LocalStorageDefine_1.ELocalStoragePlayerKey.TrapDefenseRougeModeOpen, !1), EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateTrapDefenseRougeModeOpen),
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityTrapDefenseController
            ?.RefreshActivityRedDot(), !0)
    }
    GetLevelReachOpenTimeRedDotEventName() {
        return EventDefine_1.EEventName.RedDotUpdateTrapDefenseRougeModeLevelReachOpenTime
    }
    RedDotNewUnlockBdBuff() {
        return this.BdBuffDataList.some(e => e.IsUnlock && !this.CacheUnlockBdBuffs.has(e.Id))
    }
    CheckBdBuffUnlockRedDotState(e) {
        return !!this.GetBdBuffNewTagState(e) && (this.IsChangeCacheBdBuffs = !0, this.CacheUnlockBdBuffs.add(e
                .Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .RedDotUpdateTrapDefenseBdBuffNewUnlock), ActivityControllerHolder_1
            .ActivityControllerHolder.ActivityTrapDefenseController?.RefreshActivityRedDot(), !0)
    }
    GetBdBuffNewTagState(e) {
        return !!e.IsUnlock && !ModelManager_1.ModelManager.TrapDefenseModel?.ViewModelBdSum.IsInstance && !this
            .CacheUnlockBdBuffs.has(e.Id)
    }
    IsShowRougeModeTipsToActivity() {
        return !!this.CacheIsOpenMode && !!LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
            .ELocalStoragePlayerKey.TrapDefenseRougeModeOpenSub)
    }
    CheckModeOpenSubState() {
        if (!this.CacheIsOpenMode) return !1;
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .TrapDefenseRougeModeOpenSub, !1);
        var e = ModelManager_1.ModelManager.TrapDefenseModel.GetActivityId();
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e), !0
    }
    GetUnlockBdBuffSum() {
        return this.BdBuffDataList.filter(e => e.IsUnlock)
            .length
    }
    CheckBdBuffGetUpdate(e, t) {
        var a = this.BdBuffDataMap.get(e);
        a && (a.SetActive(!0), a.SetLevel(t), a.IsStrengthenFinish() ? ModelManager_1.ModelManager
            .TrapDefenseModel?.OpenViewBdBuffStrengthen(e) : ModelManager_1.ModelManager.TrapDefenseModel
            ?.OpenViewBdBuffNewGet(e))
    }
}
exports.TrapDefenseRougeModeData = TrapDefenseRougeModeData;
//# sourceMappingURL=TrapDefenseRougeModeData.js.map
