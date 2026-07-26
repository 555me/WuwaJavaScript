"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityNewcomerJourneyData = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ActivityData_1 = require("../../ActivityData");
NewcomerJourneyDefine_1 = require("./NewcomerJourneyDefine");
class ActivityNewcomerJourneyData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.QMd = new Map;
        this.SO0 = void 0;
        this.ChooseRoleChapterId = -1
    }
    PhraseEx(t)
    {
        if (t.iA0)
        {
            this.QMd.clear();
            for (const o of t.iA0.h8n)
            {
                var e = new NewcomerJourneyDefine_1.NewcomerJourneyChapterData(o.s5n);
                r = [];
                i = (e.TaskDataList = r; e.ChapterId = o.s5n; e.Data = o; this.QMd.set(o.s5n, e), new Map);
                for (const a of o.vlu)
                {
                    var n = new NewcomerJourneyDefine_1.NewcomerJourneyTaskData(a.s5n);
                    n.Config = ConfigManager_1.ConfigManager.ActivityNewcomerJourneyConfig.GetTaskById(a.s5n);
                    n.TaskData = a;
                    n.ChapterId = o.s5n, r.push(n), i.set(a.s5n, n)
                }
                e.TaskDataMap = i;
                e = ConfigManager_1.ConfigManager.ActivityNewcomerJourneyConfig.GetChapterById(o.s5n);
                e && 0 < e.Roles.length && (this.ChooseRoleChapterId = e.Id)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityViewRefreshCurrent; this.Id)
        }
    }
    GetExDataRedPointShowState()
    {
        for (const t of this.QMd.keys())
            if (this.GetChapterHasReward(t)) return !0;
        return !1
    }
    UpdateChapterData(t)
    {
        for (const n of t)
        {
            var e = this.QMd.get(n.s5n);
            if (e && e.TaskDataMap)
            {
                var r = e.TaskDataMap;
                e = n.vlu;
                if (e)
                    for (const o of e)
                    {
                        var i = r.get(o.s5n);
                        i && (i.TaskData = o)
                    }
            }
        }
    }
    GetPreviewCharacterList()
    {
        if (!this.SO0 || this.SO0.length <= 0)
        {
            this.SO0 = [];
            var t = ConfigManager_1.ConfigManager.ActivityNewcomerJourneyConfig.GetChapterById(this.ChooseRoleChapterId);
            if (t && 0 < t.Roles.length)
                for (const r of t.Roles)
                {
                    var e = ConfigManager_1.ConfigManager.ActivityNewcomerJourneyConfig.GetRoleById(r);
                    this.SO0.push(e.TrialRoleId)
                }
        }
        return this.SO0
    }
    GetCanGetCharacter()
    {
        var t, e;
        r = this.QMd.get(this.ChooseRoleChapterId);
        return !!r && (t = this.GetChapterCompleteNum(this.ChooseRoleChapterId), void 0 !== (e = ConfigManager_1.ConfigManager.ActivityNewcomerJourneyConfig.GetChapterById(this.ChooseRoleChapterId))) && e.RewardUnlockCount <= t && !r.Data.cA0
    }
    GetCharacterHasGet()
    {
        var t = this.QMd.get(this.ChooseRoleChapterId);
        return !!t && t.Data.cA0
    }
    GetChapterCanGetReward(t)
    {
        var e, r;
        i = this.QMd.get(t);
        return !!i && (e = this.GetChapterCompleteNum(t), void 0 !== (r = ConfigManager_1.ConfigManager.ActivityNewcomerJourneyConfig.GetChapterById(t))) && r.RewardUnlockCount <= e && !i.Data.dA0 && !this.GetChapterIsLock(t)
    }
    GetChapterRewardHasGet(t)
    {
        t = this.QMd.get(t);
        return !!t && t.Data.dA0
    }
    GetChapterHasReward(t)
    {
        if (!this.QMd.get(t)) return !1;
        if (this.GetChapterIsLock(t)) return !1;
        if (this.GetChapterCanGetReward(t)) return !0;
        let e = !1;
        for (const r of this.GetChapterTaskList(t))
            if (r.TaskData.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish)
            {
                e = !0;
                break
            } return e
    }
    GetChapterRewardList(t)
    {
        t = this.QMd.get(t);
        if (!t) return [];
        var t = ConfigManager_1.ConfigManager.ActivityNewcomerJourneyConfig.GetChapterById(t.Data.s5n);
        e = ConfigManager_1.ConfigManager.AdventureModuleConfig.GetDropShowInfo(t.DropId);
        r = new Array;
        for (const n of e.keys())
        {
            var i = [
            {
                IncId: 0,
                ItemId: n
            }, e.get(n)];
            r.push(i)
        }
        return r
    }
    GetChapterTaskList(t)
    {
        t = this.QMd.get(t);
        if (!t) return [];
        t = t.TaskDataList;
        const n = t =>
        {
            switch (t)
            {
                case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish:
                    return 0;
                case Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning:
                    return 1;
                default:
                    Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken;
                    return 2
            }
        };
        return t.sort((t, e) =>
        {
            var r = n(t.TaskData.H6n);
            i = n(e.TaskData.H6n);
            return r !== i ? r - i : t.TaskData.s5n - e.TaskData.s5n
        })
    }
    GetChapterList()
    {
        var t = [];
        for (const r of this.QMd.values())
        {
            var e = ConfigManager_1.ConfigManager.ActivityNewcomerJourneyConfig.GetChapterById(r.Data.s5n);
            t.push(e)
        }
        return t.sort((t, e) => t.Sort - e.Sort), t
    }
    GetChapterCompleteNum(t)
    {
        t = this.QMd.get(t);
        return t && t.Data.vlu ? t.Data.vlu.filter(t => t.H6n >= Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken).length : 0
    }
    GetChapterTaskAllComplete(t)
    {
        var e = this.GetChapterCompleteNum(t);
        r = this.QMd.get(t);
        return void 0 !== r && r.Data.vlu.length <= e && !this.GetChapterIsLock(t)
    }
    GetChapterIsLock(t)
    {
        var e = ConfigManager_1.ConfigManager.ActivityNewcomerJourneyConfig.GetChapterById(t);
        if (!e) return !0;
        if (1 === e.Sort) return !1;
        let r = void 0;
        for (const n of this.QMd.values())
        {
            var i = ConfigManager_1.ConfigManager.ActivityNewcomerJourneyConfig.GetChapterById(n.Data.s5n);
            if (i && i.Sort === e.Sort - 1)
            {
                r = i;
                break
            }
        }
        return !r || this.GetChapterCompleteNum(r.Id) < e.LevelUnlockCount
    }
    GetLastUnLockChapterIndex()
    {
        var t = this.GetChapterList();
        if (!t) return -1;
        let e = 1;
        for (const r of t) !this.GetChapterIsLock(r.Id) && e < r.Sort && (e = r.Sort);
        return e
    }
    GetExDataFinishShowState()
    {
        let t = !0;
        for (const e of this.QMd.keys())
            if (!this.GetChapterRewardHasGet(e) || !this.GetChapterTaskAllComplete(e))
            {
                t = !1;
                break
            } return t && this.GetCharacterHasGet()
    }
}
exports.ActivityNewcomerJourneyData = ActivityNewcomerJourneyData;
//# sourceMappingURL=ActivityNewcomerJourneyData.js.map
