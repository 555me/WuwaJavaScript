"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoActivityData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
PhotoFightActivityById_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoFightActivityById");
PhotoFightActivityByInstId_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoFightActivityByInstId");
PhotoFightActivityGroupByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoFightActivityGroupByActivityId");
PhotoFightRewardByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoFightRewardByActivityId");
PhotoFightRewardTabByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoFightRewardTabByActivityId");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
ActivityCommonDefine_1 = require("../../../ActivityCommonDefine");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
ActivityData_1 = require("../../../ActivityData");
FightPhotoLevelData_1 = require("./FightPhotoLevelData");
FightPhotoLevelGroupData_1 = require("./FightPhotoLevelGroupData");
FightPhotoTaskData_1 = require("./FightPhotoTaskData");
class FightPhotoActivityData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this._Pd = new Map;
        this.uPd = new Map;
        this.cPd = [];
        this.IsNeedShowTip = !1;
        this.q6c = new Map;
        this.dPd = new Map;
        this.lVl = (t, e) => t.Status !== e.Status ? t.Status - e.Status : t.Id - e.Id;
        this.mPd = [];
        this.x9l = 0;
        this.dOd = !1
    }
    OnInit(t)
    {
        t = t.ULd;
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "PhotoFightActivityData未初始化 无效activityInfo") : (this.fPd(); this.gPd(); this.UpdateLevelGroupData(t.BLd); this.UpdateTaskData(t.kLd))
    }
    GetExDataRedPointShowState()
    {
        return this.CheckRedDot()
    }
    CheckRedDot()
    {
        return !!this.IsUnLock() && !!this.GetPreGuideQuestFinishState() && (this.IsTaskHasRedDot() || this.IsLevelHasRedDot())
    }
    GetExDataFinishShowState()
    {
        for (const t of this.cPd)
            if (!t.IsFinished) return !1;
        for (const e of this.q6c.values())
            if (!e.IsFinished) return !1;
        return !0
    }
    fPd()
    {
        for (const i of PhotoFightActivityGroupByActivityId_1.configPhotoFightActivityGroupByActivityId.GetConfigList(this.Id))
        {
            var t = new FightPhotoLevelGroupData_1.FightPhotoLevelGroupData(i);
            this._Pd.set(i.Id, t);
            this.cPd.push(t);
            for (const o of t.LevelIdList)
            {
                var e = PhotoFightActivityById_1.configPhotoFightActivityById.GetConfig(o);
                void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "战斗拍照关卡配置不存在", ["levelId", o]) : ((e = new FightPhotoLevelData_1.FightPhotoLevelData(e)).LevelGroupData = t; this.uPd.set(o, e), t.PushFightPhotoLevel(e))
            }
        }
        this.cPd.sort((t, e) => t.SortId - e.SortId)
    }
    CPd(t)
    {
        var e = this._Pd.get(t);
        return void 0 === e && Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "战斗拍照关卡组配置不存在", ["levelGroupId", t]), e
    }
    GetLevelDataById(t)
    {
        return this.uPd.get(t)
    }
    GetNextLevelData(e)
    {
        const i = this.uPd.get(e);
        var t, o;
        if (i) return 0 <= (o = (t = i.LevelGroupData.LevelDataList).findIndex(t => t.LevelId === e)) && o + 1 < t.length ? t[o + 1] : !((t = this.cPd.findIndex(t => t.Id === i.LevelGroupData.Id)) < 0 || t + 1 >= this.cPd.length) && 0 < (o = this.cPd[t + 1].LevelDataList).length ? o[0] : void 0
    }
    GetLevelData(t)
    {
        var e = this.uPd.get(t);
        return void 0 === e && Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "战斗拍照关卡配置不存在", ["levelId", t]), e
    }
    UpdateLevelGroupData(t)
    {
        for (const i of t)
        {
            var e = this.CPd(i.S9n);
            void 0 !== e && (e.UnlockTime = MathUtils_1.MathUtils.LongToNumber(i.pDs); this.UpdateLevelData(i.OLd))
        }
    }
    UpdateLevelData(t; e = !0)
    {
        for (const o of t)
        {
            var i = this.GetLevelData(o.gG_);
            void 0 !== i && (!e && i.IsDifficulty && !i.IsUnLock && o.Sps && (this.IsNeedShowTip = !0); i.IsUnLock = o.Sps; i.IsFinished = 0 < o.qLd; i.SetRoleIdList(o.fUs))
        }
    }
    GetSelectLevelGroupDataIndex()
    {
        const e = this.GetCurrentLevelData(!1);
        return e ? this.cPd.findIndex(t => t.Id === e.LevelGroupData.Id) : this.GetFirstUnFinishedLevelGroupDataIndex()
    }
    GetFirstUnFinishedLevelGroupDataIndex()
    {
        var e = this.cPd.length;
        let i = -1;
        for (let t = 0; t < e; t++)
        {
            var o = this.cPd[t];
            if (o.IsUnLock && !o.IsFinished) return t; -
            1 !== i || o.IsUnLock || (i = t)
        }
        return -1 === i ? e - 1 : i - 1
    }
    IsLevelHasRedDot()
    {
        for (const t of this.uPd.values())
            if (t.HasRedDot) return !0;
        return !1
    }
    GetLevelGroupDataList()
    {
        return this.cPd
    }
    GetTotalLevelNum()
    {
        return this._Pd.size
    }
    GetFinishedLevelNum()
    {
        let t = 0;
        for (const e of this._Pd.values()) e.IsFinished && t++;
        return t
    }
    gPd()
    {
        for (const e of PhotoFightRewardByActivityId_1.configPhotoFightRewardByActivityId.GetConfigList(this.Id))
        {
            var t = new FightPhotoTaskData_1.FightPhotoTaskData(e);
            this.q6c.set(e.Id, t);
            this.dPd.set(t.TabType, [...this.dPd.get(t.TabType) ?? [], t])
        }
    }
    vPd(t)
    {
        var e = this.q6c.get(t);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "战斗拍照任务配置不存在", ["taskId", t])
    }
    UpdateTaskData(t)
    {
        for (const e of t) this.vPd(e.s5n).Status = ActivityCommonDefine_1.taskStateResolver[e.H6n]
    }
    RequestTaskReward(t)
    {
        var e = [];
        for (const i of this.GetTaskDataList(t)) i.IsUnclaimed && e.push(i.Id);
        ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.RequestTaskReward(e)
    }
    UpdateTaskRewardStatus(t)
    {
        for (const e of t) this.vPd(e.s5n).Status = ActivityCommonDefine_1.taskStateResolver[e.H6n];
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    IsTaskHasRedDot()
    {
        for (const t of this.q6c.values())
            if (t.IsUnclaimed) return !0;
        return !1
    }
    IsTaskHasRedDotByTab(t)
    {
        for (const e of this.dPd.get(t) ?? [])
            if (e.IsUnclaimed) return !0;
        return !1
    }
    GetTaskDataList(t)
    {
        return (this.dPd.get(t) ?? []).sort(this.lVl)
    }
    GetTotalTaskNum()
    {
        return this.q6c.size
    }
    GetFinishedTaskNum()
    {
        let t = 0;
        for (const e of this.q6c.values()) e.IsFinished && t++;
        return t
    }
    GetFightPhotoTaskTabList()
    {
        var t;
        return 0 === this.mPd.length && (t = PhotoFightRewardTabByActivityId_1.configPhotoFightRewardTabByActivityId.GetConfigList(this.Id); this.mPd = [...t]);
        this.mPd
    }
    GetCurrentLevelData(t = !0)
    {
        var e;
        return 0 !== this.x9l || (ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.CheckInFightPhotoDungeon() && (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(); e = PhotoFightActivityByInstId_1.configPhotoFightActivityByInstId.GetConfig(e); this.x9l = e.Id), 0 !== this.x9l) ? this.GetLevelData(this.x9l) : void(t && Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "当前不存在正在进行的战斗拍照关卡"))
    }
    GetCurrentLevelId()
    {
        return this.x9l
    }
    SetCurrentLevelId(t)
    {
        this.x9l = t
    }
    get IsNeedShowFightPhotoMainView()
    {
        return this.dOd
    }
    set IsNeedShowFightPhotoMainView(t)
    {
        this.dOd = t
    }
}
exports.FightPhotoActivityData = FightPhotoActivityData;
//# sourceMappingURL=FightPhotoActivityData.js.map
