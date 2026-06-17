"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityMapExploreData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ServerStorageUtil_1 = require("../../../../ServerStorage/ServerStorageUtil"),
    ActivityData_1 = require("../../ActivityData");
class ActivityMapExploreData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.ETt = 3, this.TaskList = []
    }
    OnInit(e) {
        ServerStorageUtil_1.ServerStorageUtil.OverrideLocalNumberToServerNumber(LocalStorageDefine_1
            .ELocalStoragePlayerKey.ExploreActivityFirstUnlock, Protocol_1.Aki.Protocol.Wjg
            .Proto_ExploreActivityFirstUnlock)
    }
    GetExDataRedPointShowState() {
        return !!this.IsFirstUnlockState(1) || this.IsCanGetReward()
    }
    GetExDataFinishShowState() {
        return !this.TaskList.some(e => !e.IsComplete)
    }
    IsCanGetReward() {
        return this.TaskList.some(e => e.IsCanGet)
    }
    soc() {
        var e = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_ExploreActivityFirstUnlock)
            .Get();
        return void 0 === e ? 0 : e
    }
    SetFirstUnlockState(e) {
        ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg
                .Proto_ExploreActivityFirstUnlock)
            .Set(e)
    }
    IsFirstUnlockState(e) {
        return this.soc() === e
    }
    PhraseEx(e) {
        this.TaskList.length = 0;
        var t = e.ltc;
        if (t) {
            for (const o of ConfigManager_1.ConfigManager.ActivityMapExploreConfig.GetExploreTaskList(e.s5n)) {
                var r = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(o.DropId);
                const a = [];
                r?.DropPreview.forEach((e, t) => {
                    a.push([t, e])
                }), this.TaskList.push({
                    TaskId: o.TaskId,
                    RewardDesc: o.Desc,
                    RewardItemId: a[0][0] ?? this.ETt,
                    RewardItemCount: a[0][1],
                    IsComplete: !1,
                    IsCanGet: !1,
                    IsRunning: !0
                })
            }
            this.IsFirstUnlockState(0) && this.CanPreOpen() && this.SetFirstUnlockState(1), this
                .UpdateTaskState(t.E$s)
        }
    }
    UpdateTaskState(e) {
        if (e) {
            for (const r of this.TaskList) {
                var t = e[r.TaskId.toString()];
                t && (r.IsComplete = t === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskTaken, r.IsCanGet =
                    t === Protocol_1.Aki.Protocol.I$s.Proto_ActivityTaskFinish, r.IsRunning = !r
                    .IsComplete && !r.IsCanGet)
            }
            this.aoc(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityMapExploreStateUpdate)
        }
    }
    aoc() {
        this.TaskList.sort((e, t) => e.IsCanGet !== t.IsCanGet ? e.IsCanGet ? -1 : 1 : e.IsRunning !== t
            .IsRunning ? e.IsRunning ? -1 : 1 : e.TaskId - t.TaskId)
    }
}
exports.ActivityMapExploreData = ActivityMapExploreData;
//# sourceMappingURL=ActivityMapExploreData.js.map
