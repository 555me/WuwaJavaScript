"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsActivityData = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
ActivityCommonDefine_1 = require("../../Activity/ActivityCommonDefine");
ActivityData_1 = require("../../Activity/ActivityData");
SurvivorsActivityDefine_1 = require("./SurvivorsActivityDefine");
class SurvivorsActivityData extends ActivityData_1.ActivityBaseData
{

    constructor()
    {

        super(...arguments);
        this.ActId = 0;
        this.RewardTaskMap = new Map;
        this.RewardType2TaskIdList = new Map;
        this.ox_ = new Map;
        this.MilestoneRewardMaxCount = 0;
        this.MilestoneItemId = 0;
        this.LevelMap = new Map;
        this.TalentNodeMap = new Map;
        this.TalentAreaMap = new Map;
        this.CurrentSelectNode = void 0;
        this.RoleMap = new Map;
        this.WeaponMap = new Map;
        this.ItemMap = new Map
    }
    OnInit(t)
    {

        var e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsActivityConfigByActivityId(this.Id);
        e && (this.ActId = e.Id; this.bfm(); this.sx_(); this.OKs(); this.QSd(); this.sGe(); this.KSd())
    }
    PhraseEx(t)
    {

        this.CheckIfInShowTime() && ModelManager_1.ModelManager.SurvivorsRogueModel.SetCurrentActivityId(this.Id);
        var e = t.LDd;
        if (e)
        {

            for (const i of e.ZBd) this.LevelMap.set(i.gG_, i);
            if (e.TDd)
                for (const r of e.TDd.E$s) this.RefreshRewardTaskData(r);
            for (const s of e.bOd) this.RefreshGotMilestoneReward(s);
            for (const n of e.zBd) this.RoleMap.set(n, !0);
            for (const o of e.YBd) this.WeaponMap.set(o, !0);
            for (const a of e.JBd) this.ItemMap.set(a, !0);
            for (const h of Object.keys(e.Mqs)) this.RefreshTalentTreeNode(Number(h), e.Mqs[h])
        }
    }
    GetExDataRedPointShowState()
    {

        return this.GetActivityRedDotState()
    }
    GetActivityRedDotState()
    {

        return this.GetActivityUnlockRedDotState() || this.GetRewardRedDotState() || this.GetLevelUnlockRedDotState()
    }
    GetActivityUnlockRedDotState()
    {

        for (const t of this.LevelMap.values())
            if (t.Qkd?.CM_) return !1;
        return 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 0, 0, 0)
    }
    SaveCacheState(t, e; i = 0; r = 1)
    {

        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, t, e, i) === r || (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.Id, t, e, i, r), !1)
    }
    RefreshActivityRedDot()
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    OnQuestStateChange(t, e)
    {

        !this.LocalConfig.PreShowGuideQuest.includes(t) || e < Protocol_1.Aki.Protocol.hTs.a3_ || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.Id)
    }
    get NotTipsEnterInst()
    {

        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 6, 0, 0)
    }
    set NotTipsEnterInst(t)
    {

        this.SaveCacheState(6, 0, 0, t ? 1 : 0)
    }
    bfm()
    {

        for (const t of ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsTaskByActId(this.ActId)) this.Rfm(t.Id)
    }
    RefreshRewardTaskData(t)
    {

        let e = this.RewardTaskMap.get(t.s5n);
        (e = e || this.Rfm(t.s5n)).Refresh(t)
    }
    Rfm(t)
    {

        var e = new ActivityCommonDefine_1.ActivityTaskData;
        i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsTask(t)?.PageType ?? 0;
        e.TypeId = i;
        e.Id = t;
        this.RewardTaskMap.set(t, e);
        let r = this.RewardType2TaskIdList.get(i);
        return (r = r || new Array).push(t);
        this.RewardType2TaskIdList.set(i, r), e
    }
    SetRewardTaskDataDone(t)
    {

        this.RewardTaskMap.get(t).Status = 2
    }
    GetFinishedRewardTaskCount()
    {

        let t = 0;
        for (const e of this.RewardTaskMap.values()) 2 === e.Status && t++;
        return t
    }
    GetRewardTaskDataListByTypeId(t)
    {

        var e = [];
        for (const r of this.RewardType2TaskIdList.get(t))
        {

            var i = this.RewardTaskMap.get(r);
            e.push(i)
        }
        return e.sort(this.lVl()), e
    }
    GetTypeRedDotState(t)
    {

        t = this.RewardType2TaskIdList.get(t);
        if (t)
            for (const e of t)
                if (0 === this.RewardTaskMap.get(e).Status) return !0;
        return !1
    }
    GetRewardRedDotState()
    {

        if (0 < this.GetAllAvailableGetMilestoneRewardIds().length) return !0;
        for (const t of this.RewardTaskMap.values())
            if (0 === t.Status) return !0;
        return !1
    }
    lVl()
    {

        return (t, e) =>
        {

            var i, r;
            return t.Status === e.Status ? (i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsTask(t.Id); r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsTask(e.Id); i.SortId === r.SortId ? t.Id - e.Id : i.SortId - r.SortId) : t.Status - e.Status
        }
    }
    GetAvailableGetTaskRewardIdsByType(t)
    {

        var e = [];
        t = this.RewardType2TaskIdList.get(t);
        if (t)
            for (const i of t) 0 === this.RewardTaskMap.get(i).Status && e.push(i);
        return e
    }
    sx_()
    {

        var t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsActivityConfigByActivityId(this.Id);
        this.MilestoneItemId = t.ScoreItemId;
        this.ox_.clear();
        let e = -1;
        for (const r of ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetAllSurvivorsScoreRewardByActId(this.ActId))
        {

            var i = new SurvivorsActivityDefine_1.SurvivorsMilestoneData(r.Id, r.Index, r.Score, r.DropId);
            this.ox_.set(r.Id, i);
            e = Math.max(e, r.Score)
        }
        this.MilestoneRewardMaxCount = e
    }
    RefreshGotMilestoneReward(t)
    {

        t = this.ox_.get(t);
        t && (t.IsGot = !0)
    }
    GetMilestoneItemCount()
    {

        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.MilestoneItemId)
    }
    GetAllMilestoneReward()
    {

        return Array.from(this.ox_.values()).sort((t, e) => t.SortId - e.SortId)
    }
    GetAllAvailableGetMilestoneRewardIds()
    {

        var t, e;
        i = [];
        r = this.GetMilestoneItemCount();
        for ([t, e] of this.ox_.entries()) e.IsReceivable(r) && i.push(t);
        return i
    }
    GetAllLevelId()
    {

        return Array.from(this.LevelMap.keys()).sort((t, e) => t - e)
    }
    GetCurrentLevelInfoByLevelId(t)
    {

        var e = this.LevelMap.get(t);
        if (e)
        {

            t = this.IsEndlessMode(t);
            if (!t || e.Kkd) return {

                LevelId: e.gG_,
                OpenTime: Number(MathUtils_1.MathUtils.LongToBigInt(e.pDs)),
                IsEndlessMode: t,
                Info: t ? e.Kkd : e.Qkd
            }
        }
    }
    IsEndlessMode(t)
    {

        return 1 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 3, t, 0)
    }
    GetLevelUnlockRedDotState()
    {

        if (this.GetPreGuideQuestFinishState())
            for (const t of this.LevelMap.values())
                if (this.uOd(t)) return !0;
        return !1
    }
    uOd(t)
    {

        var e = t.Qkd;
        if (e && this.GetLevelUnlockState(t.gG_, !1) && !e.CM_ && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 1, t.gG_, 0)) return !0;
        e = t.Kkd;
        if (e && this.GetLevelUnlockState(t.gG_, !0) && !e.vDd && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 1, t.gG_, 1)) return !0;
        return !1
    }
    TryRemoveLevelNewUnlock(t, e)
    {

        if (this.LevelMap.get(t))
            if (e)
            {

                if (this.GetLevelUnlockState(t, !0)) return !this.SaveCacheState(1, t, 1)
            }
        else if (this.GetLevelUnlockState(t, !1)) return !this.SaveCacheState(1, t, 0);
        return !1
    }
    TryRemoveLevelNewFinished(t)
    {

        var e = this.LevelMap.get(t);
        return !!e && !!e.Qkd?.CM_ && !this.SaveCacheState(5, t, 0)
    }
    IsEndlessFirstOpenCheck()
    {

        let t = !1;
        for (const e of this.LevelMap.values())
            if (this.GetLevelUnlockState(e.gG_, !0))
            {

                t = !0;
                break
            } return !!t && 0 === ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.Id, 0, 4, 0, 0)
    }
    GetLevelUnlockRemainTime(t)
    {

        t = this.LevelMap.get(t);
        if (t)
        {

            t = Number(MathUtils_1.MathUtils.LongToBigInt(t.pDs));
            if (!(t <= TimeUtil_1.TimeUtil.GetServerTime())) return TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(t - TimeUtil_1.TimeUtil.GetServerTime()).CountDownText
        }
    }
    GetLevelTimeUnlockState(t)
    {

        t = this.LevelMap.get(t);
        return !!t && Number(MathUtils_1.MathUtils.LongToBigInt(t.pDs)) <= TimeUtil_1.TimeUtil.GetServerTime()
    }
    GetLevelUnlockState(t, e)
    {

        t = this.LevelMap.get(t);
        if (!t) return !1;
        let i = !1;
        return !!(i = (e && t.Kkd ? t.Kkd : t.Qkd).K6n) && Number(MathUtils_1.MathUtils.LongToBigInt(t.pDs)) <= TimeUtil_1.TimeUtil.GetServerTime()
    }
    GetFocusLevelId()
    {

        var t = this.GetAllLevelId();
        let e = t[0];
        for (const s of t)
        {

            var i = this.LevelMap.get(s);
            if (this.uOd(i))
            {

                e = s;
                break
            }
            var r = this.GetCurrentLevelInfoByLevelId(s);
            if (this.GetLevelUnlockState(i.gG_, r.IsEndlessMode) && (e = s; 0 === r.Info.AEs))
            {

                e = s;
                break
            }
        }
        return e
    }
    GetCurrentUnlockDiffId()
    {

        var e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsActivityConfigByActivityId(this.Id).AreaBoundLevelId;
        let i = 0;
        for (let t = 1; t < e.length; t++)
        {

            var r = e[t];
            r = this.LevelMap.get(r);
            if (!this.GetLevelUnlockState(r.gG_, !1)) break;
            if (this.uOd(r)) break;
            i++
        }
        return i
    }
    get AreaDataList()
    {

        const i = [];
        return this.TalentAreaMap.forEach((t, e) =>
        {

            0 !== e && i.push(t)
        }), i
    }
    GetTalentTreeRed()
    {

        let t = !1;
        for (const r of this.TalentNodeMap.keys())
        {

            var e = this.TalentNodeMap.get(r);
            if (e)
            {

                var i = this.IsEnoughUpgradeNode(e);
                if (0 === e.Status && i)
                {

                    t = !0;
                    break
                }
            }
        }
        return t
    }
    GetTalentNodeById(t)
    {

        return this.TalentNodeMap.get(t)
    }
    GetFirstTalentNode()
    {

        let t = void 0;
        for (const e of this.TalentNodeMap.values())
            if (0 === e.AreaId)
            {

                t = e;
                break
            } return t
    }
    RefreshTalentTreeNode(t, e)
    {

        t = this.GetTalentNodeById(t);
        t && (t.Status = e)
    }
    IsPreNodeUpgraded(t)
    {

        let e = !1;
        t.PreNodeIds && 0 !== t.PreNodeIds.length || (e = !0);
        for (const r of t.PreNodeIds)
        {

            if (0 === r)
            {

                e = !0;
                break
            }
            var i = this.GetTalentNodeById(r);
            if (i && 1 === i.Status)
            {

                e = !0;
                break
            }
        }
        return e
    }
    IsEnoughUpgradeNode(t)
    {

        t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetTalentTreeEffect(t.EffectId);
        if (!t) return !1;
        if (!t.Consume) return !0;
        let e = !0;
        var i = t.Consume;
        for (const n of i.keys())
        {

            var r = i.get(n);
            s = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(n);
            if (r && s < r)
            {

                e = !1;
                break
            }
        }
        return e
    }
    CheckCurrentTalentTreeNode()
    {

        let t = void 0;
        e = void 0;
        var i = [];
        r = [];
        for (const a of this.TalentNodeMap.values()) r.push(a);
        r.sort((t, e) => t.IndexSortId - e.IndexSortId);
        for (const h of r)
        {

            var s = -1 === h.Status;
            n = 0 === h.Status;
            o = this.IsEnoughUpgradeNode(h);
            if (n)
            {

                if (o)
                {

                    t = h;
                    break
                }
                i.push(h)
            }
            else s && !e && (e = h)
        }
        this.CurrentSelectNode = e || this.GetFirstTalentNode(), t ? this.CurrentSelectNode = t : 0 < i.length && (this.CurrentSelectNode = i[0])
    }
    KSd()
    {

        this.TalentNodeMap.clear();
        this.TalentAreaMap.clear();
        for (const i of ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetAllTalentTreeNodeByActId(this.ActId))
        {

            let t = this.TalentAreaMap.get(i.Area);
            e = (t || ((t = new SurvivorsActivityDefine_1.SurvivorsTalentAreaData).AreaId = i.Area; t.NodeIds = new Array), t.NodeIds.push(i.Id); this.TalentAreaMap.set(i.Area, t); this.TalentNodeMap.get(i.Id));
            e || ((e = new SurvivorsActivityDefine_1.SurvivorsTalentNode(i.Id, i.Area, i.PreNode, i.Effect, i.IndexId, i.IndexSortId)).Status = -1);
            this.TalentNodeMap.set(i.Id, e)
        }
    }
    OKs()
    {

        this.RoleMap.clear();
        for (const t of ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetAllSurvivorsRoleByActId(this.ActId)) this.RoleMap.set(t.Id, !1)
    }
    QSd()
    {

        this.WeaponMap.clear();
        for (const t of ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetAllSurvivorsWeaponByActId(this.ActId)) this.WeaponMap.set(t.Id, !1)
    }
    sGe()
    {

        this.ItemMap.clear();
        for (const t of ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetAllSurvivorsItemByActId(this.ActId)) this.ItemMap.set(t.Id, !1)
    }
    GetShowRoleList()
    {

        var t = [];
        for (const e of this.RoleMap.keys()) this.IsRoleIdCanShow(e) && t.push(e);
        return t.sort((t, e) =>
        {

            var i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(t);
            r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(e);
            s = this.RoleMap.get(t);
            return s !== this.RoleMap.get(e) ? s ? -1 : 1 : i.SortId === r.SortId ? t - e : i.SortId - r.SortId
        })
    }
    IsRoleIdCanShow(t)
    {

        t = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(t);
        if (!t) return !1;
        var t = t.TrialRoleId;
        e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(t);
        if (!e) return !1;
        var i = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender();
        e = e.GetRoleId();
        r = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(e);
        r = 0 !== r.ParentId ? r.ParentId : e;
        if (ModelManager_1.ModelManager.RoleModel.IsMainRole(r) && ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleConfig(t).Gender !== i) return !1;
        return !0
    }
    GetAllNeedPopupWeaponId()
    {

        const i = [];
        return this.WeaponMap.forEach((t, e) =>
        {

            t && !this.SaveCacheState(2, e) && i.push(e)
        }), i
    }
    GetAllItemUnlockCount()
    {

        let t = 0;
        for (const e of this.GetShowRoleList()) this.RoleMap.get(e) && t++;
        for (const i of this.WeaponMap.values()) i && t++;
        for (const r of this.ItemMap.values()) r && t++;
        return t
    }
    GetAllItemCount()
    {

        var t = 0;
        return (t += this.GetShowRoleList().length) + this.WeaponMap.size + this.ItemMap.size
    }
}
exports.SurvivorsActivityData = SurvivorsActivityData;
//# sourceMappingURL=SurvivorsActivityData.js.map
