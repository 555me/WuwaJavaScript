"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FeiXuePreheatTaskData = exports.ActivityFeiXuePreheatData = void 0;
const FeiXuePreheatById_1 = require("../../../../../Core/Define/ConfigQuery/FeiXuePreheatById");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityData_1 = require("../../ActivityData");
class ActivityFeiXuePreheatData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.A$g = new Map;
        this.D$g = new Map
    }
    PhraseEx(t)
    {

        t = t.S8g?.M8g;
        t && this.InitFeiXuePreheatData(t)
    }
    InitFeiXuePreheatData(t)
    {

        this.A$g.clear();
        for (const i of t)
        {

            this.A$g.set(i.s5n, i);
            var e = new FeiXuePreheatTaskData(i);
            this.D$g.set(i.s5n, e)
        }
    }
    UpdateFeiXuePreheatInfo(t)
    {

        this.A$g.set(t.s5n, t);
        var e = this.D$g.get(t.s5n);
        e && e.UpdateTaskData(t)
    }
    GetExDataFinishShowState()
    {

        return !!this.IsUnLock() && this.IsAllTaskFinish()
    }
    GetExDataRedPointShowState()
    {

        return this.IsExistClaimableTask() || this.IsFirstDoingTaskIsUnClick()
    }
    GetTaskDataList()
    {

        return [...this.D$g.values()]
    }
    GetTaskDataSortList()
    {

        var t = [...this.D$g.values()];
        return t.sort((t, e) => this.Jue(t) - this.Jue(e)), t
    }
    Jue(t)
    {

        return t.IsUnclaimed ? 0 : t.IsDoing ? 1 : t.IsLock ? 2 : 3
    }
    GetTotalTaskNum()
    {

        return this.A$g.size
    }
    GetClaimableOrFinishedTaskNum()
    {

        let t = 0;
        for (const e of this.A$g.values()) 2 <= e.Y4n && t++;
        return t
    }
    GetFinishedTaskNum()
    {

        let t = 0;
        for (const e of this.A$g.values()) 3 === e.Y4n && t++;
        return t
    }
    IsExistClaimableTask()
    {

        for (const t of this.A$g.values())
            if (2 === t.Y4n) return !0;
        return !1
    }
    GetFirstDoingTaskIndex()
    {

        var e = [...this.A$g.values()];
        for (let t = 0; t < this.A$g.size; t++)
            if (1 === e[t].Y4n) return t;
        return -1
    }
    GetLastFinishedTaskIndex()
    {

        var e = [...this.A$g.values()];
        for (let t = e.length - 1; 0 <= t; t--)
            if (2 === e[t].Y4n) return t;
        return -1
    }
    IsFirstDoingTaskIsUnClick()
    {

        var t;
        e = this.GetFirstDoingTaskIndex();
        return -1 !== e && ((t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FeiXuePreheatSubViewRedDot)).Has(e) ? 1 === t.Get(e) : (t.Set(e, 1), !0))
    }
    CancelFirstDoingTaskRedDot()
    {

        var t;
        e = this.GetFirstDoingTaskIndex(); -
        1 !== e && ((t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_FeiXuePreheatSubViewRedDot)).Has(e) && t.Set(e, 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id))
    }
    IsAllTaskClaimable()
    {

        for (const t of this.A$g.values())
            if (t.Y4n < 2) return !1;
        return !0
    }
    IsAllTaskFinish()
    {

        for (const t of this.A$g.values())
            if (3 !== t.Y4n) return !1;
        return !0
    }
    IsAllTaskDone()
    {

        for (const t of this.A$g.values())
            if (2 !== t.Y4n && 3 !== t.Y4n) return !1;
        return !0
    }
    GetTaskData(t)
    {

        return this.A$g.get(t)
    }
    GetClaimableTaskIdList()
    {

        var t = [];
        for (const e of this.A$g.values()) 2 === e.Y4n && t.push(e.s5n);
        return t
    }
    GetBtnGoShowTaskData()
    {

        let t = void 0;
        e = void 0;
        i = !1;
        for (const r of this.A$g.values()) 1 === r.Y4n && (e = new FeiXuePreheatTaskData(r)), i || 0 !== r.Y4n || (t = new FeiXuePreheatTaskData(r); i = !0);
        return e ?? t
    }
    GetLastTaskData()
    {

        var t = [...this.A$g.values()];
        return new FeiXuePreheatTaskData(t[t.length - 1])
    }
    GetHasPlayFinishAnimation(t)
    {

        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 100, t, 0)
    }
    SetHasPlayFinishAnimation(t)
    {

        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, 100, t, 0, 1)
    }
    GetHasPlaySearchInAnimation(t)
    {

        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 101, t, 0)
    }
    SetHasPlaySearchInAnimation(t)
    {

        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, 101, t, 0, 1)
    }
    GetHasPlayAllDoneAnimation()
    {

        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 102, 0, 0)
    }
    SetHasPlayAllDoneAnimation()
    {

        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, 102, 0, 0, 1)
    }
}
exports.ActivityFeiXuePreheatData = ActivityFeiXuePreheatData;
class FeiXuePreheatTaskData
{

    constructor(t)
    {

        this.Config = void 0;
        this.Data = void 0;
        this.Status = 0;
        this.RewardList = [];
        this.Current = 0;
        this.Target = 1;
        this.Data = t;
        this.Status = t.Y4n;
        this.Current = 2 <= t.Y4n ? 1 : 0;
        this.Config = FeiXuePreheatById_1.configFeiXuePreheatById.GetConfig(t.s5n);
        this.RewardList = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(this.Config.DropId)
    }
    UpdateTaskData(t)
    {

        this.Data = t;
        this.Status = t.Y4n;
        this.Current = 2 <= t.Y4n ? 1 : 0
    }
    get IsLock()
    {

        return 0 === this.Status
    }
    get IsDoing()
    {

        return 1 === this.Status
    }
    get IsUnclaimed()
    {

        return 2 === this.Status
    }
    get IsFinished()
    {

        return 3 === this.Status
    }
    get Id()
    {

        return this.Data.s5n
    }
    get QuestName()
    {

        return this.Config.QuestName
    }
    get UnlockTime()
    {

        return MathUtils_1.MathUtils.LongToNumber(this.Data.BS_)
    }
    get QuestDesc()
    {

        return this.Config.QuestDesc
    }
}
exports.FeiXuePreheatTaskData = FeiXuePreheatTaskData;
//# sourceMappingURL=ActivityFeiXuePreheatData.js.map
