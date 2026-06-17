"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoActivityData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    PhotoFightActivityById_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoFightActivityById"),
    PhotoFightActivityByInstId_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoFightActivityByInstId"),
    PhotoFightActivityGroupByActivityId_1 = require(
        "../../../../../../Core/Define/ConfigQuery/PhotoFightActivityGroupByActivityId"),
    PhotoFightRewardByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/PhotoFightRewardByActivityId"),
    PhotoFightRewardTabByActivityId_1 = require(
        "../../../../../../Core/Define/ConfigQuery/PhotoFightRewardTabByActivityId"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ActivityCommonDefine_1 = require("../../../ActivityCommonDefine"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivityData_1 = require("../../../ActivityData"),
    FightPhotoLevelData_1 = require("./FightPhotoLevelData"),
    FightPhotoLevelGroupData_1 = require("./FightPhotoLevelGroupData"),
    FightPhotoTaskData_1 = require("./FightPhotoTaskData");
class FightPhotoActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this._Pd = new Map, this.uPd = new Map, this.cPd = [], this.IsNeedShowTip = !1,
            this.q6c = new Map, this.dPd = new Map, this.lVl = (t, i) => t.Status !== i.Status ? t.Status - i
            .Status : t.Id - i.Id, this.mPd = [], this.x9l = 0, this.dOd = !1
    }
    OnInit(t) {
        t = t.ULd;
        void 0 === t ? Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 71,
            "PhotoFightActivityData未初始化 无效activityInfo") : (this.fPd(), this.gPd(), this
            .UpdateLevelGroupData(t.BLd), this.UpdateTaskData(t.kLd))
    }
    GetExDataRedPointShowState() {
        return this.CheckRedDot()
    }
    CheckRedDot() {
        return !!this.IsUnLock() && !!this.GetPreGuideQuestFinishState() && (this.IsTaskHasRedDot() || this
            .IsLevelHasRedDot())
    }
    GetExDataFinishShowState() {
        for (const t of this.cPd)
            if (!t.IsFinished) return !1;
        for (const i of this.q6c.values())
            if (!i.IsFinished) return !1;
        return !0
    }
    fPd() {
        for (const e of PhotoFightActivityGroupByActivityId_1.configPhotoFightActivityGroupByActivityId
                .GetConfigList(this.Id)) {
            var t = new FightPhotoLevelGroupData_1.FightPhotoLevelGroupData(e);
            this._Pd.set(e.Id, t), this.cPd.push(t);
            for (const o of t.LevelIdList) {
                var i = PhotoFightActivityById_1.configPhotoFightActivityById.GetConfig(o);
                void 0 === i ? Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 71, "战斗拍照关卡配置不存在", [
                    "levelId", o
                ]) : ((i = new FightPhotoLevelData_1.FightPhotoLevelData(i))
                    .LevelGroupData = t, this.uPd.set(o, i), t.PushFightPhotoLevel(i))
            }
        }
        this.cPd.sort((t, i) => t.SortId - i.SortId)
    }
    CPd(t) {
        var i = this._Pd.get(t);
        return void 0 === i && Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 71, "战斗拍照关卡组配置不存在",
            ["levelGroupId", t]), i
    }
    GetLevelDataById(t) {
        return this.uPd.get(t)
    }
    GetNextLevelData(i) {
        const e = this.uPd.get(i);
        var t, o;
        if (e) return 0 <= (o = (t = e.LevelGroupData.LevelDataList)
                .findIndex(t => t.LevelId === i)) && o + 1 < t.length ? t[o + 1] : !((t = this.cPd
                .findIndex(t => t.Id === e.LevelGroupData.Id)) < 0 || t + 1 >= this.cPd.length) && 0 < (o =
                this.cPd[t + 1].LevelDataList)
            .length ? o[0] : void 0
    }
    pPd(t) {
        var i = this.uPd.get(t);
        return void 0 === i && Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 71, "战斗拍照关卡配置不存在", [
            "levelId", t
        ]), i
    }
    UpdateLevelGroupData(t) {
        for (const e of t) {
            var i = this.CPd(e.S9n);
            void 0 !== i && (i.UnlockTime = MathUtils_1.MathUtils.LongToNumber(e.pDs), this.UpdateLevelData(e
                .OLd))
        }
    }
    UpdateLevelData(t, i = !0) {
        for (const o of t) {
            var e = this.pPd(o.gG_);
            void 0 !== e && (!i && e.IsDifficulty && !e.IsUnLock && o.Sps && (this.IsNeedShowTip = !0), e
                .IsUnLock = o.Sps, e.IsFinished = 0 < o.qLd, e.SetRoleIdList(o.fUs))
        }
    }
    GetSelectLevelGroupDataIndex() {
        const i = this.GetCurrentLevelData(!1);
        return i ? this.cPd.findIndex(t => t.Id === i.LevelGroupData.Id) : this
            .GetFirstUnFinishedLevelGroupDataIndex()
    }
    GetFirstUnFinishedLevelGroupDataIndex() {
        var i = this.cPd.length;
        let e = -1;
        for (let t = 0; t < i; t++) {
            var o = this.cPd[t];
            if (o.IsUnLock && !o.IsFinished) return t; - 1 !== e || o.IsUnLock || (e = t)
        }
        return -1 === e ? i - 1 : e - 1
    }
    IsLevelHasRedDot() {
        for (const t of this.uPd.values())
            if (t.HasRedDot) return !0;
        return !1
    }
    GetLevelGroupDataList() {
        return this.cPd
    }
    GetTotalLevelNum() {
        return this._Pd.size
    }
    GetFinishedLevelNum() {
        let t = 0;
        for (const i of this._Pd.values()) i.IsFinished && t++;
        return t
    }
    gPd() {
        for (const i of PhotoFightRewardByActivityId_1.configPhotoFightRewardByActivityId.GetConfigList(this
            .Id)) {
            var t = new FightPhotoTaskData_1.FightPhotoTaskData(i);
            this.q6c.set(i.Id, t), this.dPd.set(t.TabType, [...this.dPd.get(t.TabType) ?? [], t])
        }
    }
    vPd(t) {
        var i = this.q6c.get(t);
        if (void 0 !== i) return i;
        Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 71, "战斗拍照任务配置不存在", ["taskId", t])
    }
    UpdateTaskData(t) {
        for (const i of t) this.vPd(i.s5n)
            .Status = ActivityCommonDefine_1.taskStateResolver[i.H6n]
    }
    RequestTaskReward(t) {
        var i = [];
        for (const e of this.GetTaskDataList(t)) e.IsUnclaimed && i.push(e.Id);
        ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController.RequestTaskReward(i)
    }
    UpdateTaskRewardStatus(t) {
        for (const i of t) this.vPd(i.s5n)
            .Status = ActivityCommonDefine_1.taskStateResolver[i.H6n];
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.Id)
    }
    IsTaskHasRedDot() {
        for (const t of this.q6c.values())
            if (t.IsUnclaimed) return !0;
        return !1
    }
    IsTaskHasRedDotByTab(t) {
        for (const i of this.dPd.get(t) ?? [])
            if (i.IsUnclaimed) return !0;
        return !1
    }
    GetTaskDataList(t) {
        return (this.dPd.get(t) ?? [])
            .sort(this.lVl)
    }
    GetTotalTaskNum() {
        return this.q6c.size
    }
    GetFinishedTaskNum() {
        let t = 0;
        for (const i of this.q6c.values()) i.IsFinished && t++;
        return t
    }
    GetFightPhotoTaskTabList() {
        var t;
        return 0 === this.mPd.length && (t = PhotoFightRewardTabByActivityId_1
            .configPhotoFightRewardTabByActivityId.GetConfigList(this.Id), this.mPd = [...t]), this.mPd
    }
    GetCurrentLevelData(t = !0) {
        var i;
        return 0 !== this.x9l || (ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController
            .CheckInFightPhotoDungeon() && (i = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(),
                i = PhotoFightActivityByInstId_1.configPhotoFightActivityByInstId.GetConfig(i), this.x9l = i
                .Id), 0 !== this.x9l) ? this.pPd(this.x9l) : void(t && Log_1.Log.CheckError() && Log_1.Log
            .Error("FightPhotograph", 71, "当前不存在正在进行的战斗拍照关卡"))
    }
    SetCurrentLevelId(t) {
        this.x9l = t
    }
    get IsNeedShowFightPhotoMainView() {
        return this.dOd
    }
    set IsNeedShowFightPhotoMainView(t) {
        this.dOd = t
    }
}
exports.FightPhotoActivityData = FightPhotoActivityData;
//# sourceMappingURL=FightPhotoActivityData.js.map
