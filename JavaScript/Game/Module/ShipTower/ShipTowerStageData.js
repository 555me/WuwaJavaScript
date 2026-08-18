"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ShipTowerStageData = void 0;
const Log_1 = require("../../../Core/Common/Log");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ScrollingTipsController_1 = require("../ScrollingTips/ScrollingTipsController");
ShipTowerDefine_1 = require("./ShipTowerDefine");
ShipTowerTeamData_1 = require("./ShipTowerTeamData");
class ShipTowerStageData
{
    constructor()
    {
        this.Id = 0;
        this.OrderIndex = 1;
        this.StageType = 0;
        this.Season = 0;
        this.IsEndLess = !1;
        this.IsQuickPass = !1;
        this.InstIds = [];
        this.PreLevel = [];
        this.TitleKey = "";
        this.DescKey = "";
        this.TargetScoreList = [];
        this.ScoreStageList = [];
        this.CurrentScore = 0;
        this.PassScore = 0;
        this.PassReward = 0;
        this.cs_ = [];
        this.TeamDataList = [];
        this.ProtoIsUnLocked = !1;
        this.NewChallengeScore = 0;
        this.IsHaveProtoData = !1;
        this.LastIsPass = !1;
        this.LastScore = 0;
        this.IsNeedSureScore = !1;
        this.BelongToSeason = 0;
        this.ProtoIsPassed = !1;
        this.TeamRecommendList = [];
        this.CurSelectTeamIndex = 0
    }
    Init(e)
    {
        this.Id = e.Id;
        this.Season = e.Season;
        this.IsEndLess = e.EndLess;
        this.InstIds = e.InstIds;
        this.PreLevel = e.PreLevel;
        this.PassScore = e.PassScore;
        this.PassReward = e.LevelPassReward;
        this.TitleKey = e.Title;
        this.DescKey = e.Desc;
        this.TargetScoreList = e.TargetScore;
        this.ScoreStageList = e.ScoreStage;
        this.BelongToSeason = e.Season;
        this.us_()
    }
    us_()
    {
        this.IsEndLess ? this.StageType = 2 : 0 === this.Season ? this.StageType = 0 : this.StageType = 1;
        this.InstIds.forEach((e, t) =>
        {
            var i = new ShipTowerTeamData_1.ShipTowerTeamData;
            i.Init(e, t; this.Id);
            this.TeamDataList.push(i)
        })
    }
    IsUnLocked()
    {
        return this.IsHaveProtoData ? this.ProtoIsUnLocked : 0 === this.PreLevel.length || this.PreLevel.every(e => ModelManager_1.ModelManager.ShipTowerModel.GetStageDataById(e).IsPassed())
    }
    IsPassed()
    {
        return this.IsHaveProtoData ? this.ProtoIsPassed : this.CurrentIsPassed()
    }
    CurrentIsPassed()
    {
        return this.CurrentScore >= this.PassScore
    }
    CanReset()
    {
        return this.IsTeamSetRoleFinish()
    }
    IsNewRecord(e)
    {
        return (e ?? this.CurrentScore) > this.LastScore
    }
    IsNotChallenge()
    {
        return !this.IsTeamSetBuffFinish() || !this.IsTeamSetRoleFinish()
    }
    SetOrderIndex(e)
    {
        this.OrderIndex = e
    }
    IsCurrent()
    {
        return this.IsUnLocked() && !this.IsPassed()
    }
    OpenViewStageDesc()
    {
        var e;
        this.IsUnLocked() ? ModelManager_1.ModelManager.ShipTowerModel.OpenViewDesc(
        {
            StageId: this.Id
        }) : (e = ShipTowerDefine_1.shipTowerTextKey.StageNotUnLock; e = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(e, e), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(e))
    }
    OpenViewPassBuffShow()
    {
        ModelManager_1.ModelManager.ShipTowerModel.OpenViewPassBuffShow(
        {
            StageData: this
        })
    }
    OpenViewTeamRecommend()
    {
        ModelManager_1.ModelManager.ShipTowerModel.OpenViewTeamRecommend(
        {
            StageData: this
        })
    }
    OpenViewMonsterDesc(e)
    {
        ModelManager_1.ModelManager.ShipTowerModel.OpenViewMonsterDesc(
        {
            StageData: this,
            InstId: e
        })
    }
    GetTargetScoreInfoList()
    {
        var e = [];
        t = this.ZH_();
        t = (t && e.push(t); this.e9_());
        return e.push(t), e
    }
    ZH_()
    {
        var e, t;
        if (!this.IsEndLess) return e = ShipTowerDefine_1.shipTowerTextKey.PassTarget;
        t = ShipTowerDefine_1.shipTowerTextKey.ScoreTarget,
        {
            Title: ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(e, e),
            TargetList: [
            {
                Title: ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(t, t),
                ScoreTarget: this.PassScore,
                IsFinish: this.CurrentIsPassed()
            }]
        }
    }
    e9_()
    {
        const i = ShipTowerDefine_1.shipTowerTextKey.ScoreTarget;
        var e = ShipTowerDefine_1.shipTowerTextKey.ChallengeTarget;
        const s = [];
        e = {
            Title: ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(e, e),
            TargetList: s
        };
        return this.TargetScoreList.forEach((e, t) =>
        {
            t = ModelManager_1.ModelManager.ShipTowerModel.GetStageGradeResId(this.ScoreStageList[t]);
            s.push(
            {
                Title: ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(i, i),
                ScoreTarget: e,
                IsFinish: this.CurrentScore >= e,
                ScoreGradeRes: t
            })
        }), e
    }
    GetStageGradeResIdByScore(e)
    {
        return ModelManager_1.ModelManager.ShipTowerModel.GetStageGradeResIdByScore(e; this.TargetScoreList; this.ScoreStageList)
    }
    GetShareStageGradeResIdByScore(e)
    {
        return ModelManager_1.ModelManager.ShipTowerModel.GetShareStageGradeResIdByScore(e; this.TargetScoreList; this.ScoreStageList)
    }
    GetPassUnlockBuffList()
    {
        return 0 < this.PassReward && 0 === this.cs_.length && ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(this.PassReward)?.DropPreview.forEach((e, t) =>
        {
            this.cs_.push([
            {
                ItemId: t,
                IncId: 0
            }, 0])
        });
        this.cs_
    }
    UpdateCurSelectTeamIndex(e)
    {
        this.CurSelectTeamIndex === e ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("ShipTower", 79, "UpdateCurSelectTeamIndex", ["index", e]) : this.CurSelectTeamIndex = e
    }
    UpdateOtherTeamRoleToModel(t)
    {
        ModelManager_1.ModelManager.ShipTowerModel.ClearOtherTeamRoleData();
        this.TeamDataList.forEach(e =>
        {
            e.Index !== t && (e.UpdateOtherTeamRoleToShipTowerModel(), e.UpdateRoleIndexInAllTeam())
        })
    }
    UpdateAllTeamRoleToModel()
    {
        ModelManager_1.ModelManager.ShipTowerModel.ClearAllTeamRoleData();
        this.TeamDataList.forEach(e =>
        {
            e.UpdateAllTeamRoleToShipTowerModel()
        })
    }
    UpdateOtherTeamRoleRepeat(t, i)
    {
        const s = this.TeamDataList[t];
        let r = !1;
        return this.TeamDataList.forEach(e =>
        {
            e.Index !== t && (r = e.UpdateOtherTeamRoleRepeat(s) || r, e.RemoveRoleIdEdit(i))
        });
        this.UpdateOtherTeamRoleToModel(t), r
    }
    ExchangeTeamData()
    {
        var e = this.TeamDataList.every(e => e.TeamIsEmpty());
        if (!e)
        {
            const t = this.GetCurSelectTeamData();
            e = this.TeamDataList.find(e => e !== t);
            t && e && (t.ExChangeTeamData(e); this.UpdateOtherTeamRoleToModel(t.Index); this.UpdateAllTeamRoleToModel())
        }
    }
    StartChallenge()
    {
        return this.IsTeamSetRoleFinishEdit() ? this.IsTeamSetBuffFinishEdit() ? (ModelManager_1.ModelManager.ShipTowerModel.StartChallenge(this), !0) : (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(ShipTowerDefine_1.shipTowerTextKey.BuffNotFull), !1) : (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(ShipTowerDefine_1.shipTowerTextKey.TeamNotFull), !1)
    }
    IsTeamSetRoleFinish()
    {
        return this.TeamDataList.every(e => e.IsSetRoleFinish())
    }
    IsTeamSetRoleFinishEdit()
    {
        return this.TeamDataList.every(e => e.IsSetRoleFinishEdit())
    }
    IsTeamSetBuffFinish()
    {
        return this.TeamDataList.every(e => e.IsSetBuffFinish())
    }
    IsTeamSetBuffFinishEdit()
    {
        return this.TeamDataList.every(e => e.IsSetBuffFinishEdit())
    }
    GetAllTeamBuffIdList()
    {
        return this.TeamDataList.map(e => e.BuffDataEdit?.Id ?? 0)
    }
    GetChallengeInstId()
    {
        return this.InstIds[0]
    }
    Cs_()
    {
        let t = 0;
        this.TeamDataList.forEach(e =>
        {
            t += e.CurrentScore
        });
        this.CurrentScore = t
    }
    pD_()
    {
        this.Cs_();
        this.SaveLastData()
    }
    ProtoUpdateDataBase(i)
    {
        this.IsHaveProtoData = !0;
        this.ProtoIsUnLocked = i.MT_;
        this.ProtoIsPassed = i.nA_;
        const s = this.TeamDataList[0];
        r = this.TeamDataList[1];
        this.IsQuickPass = i.EKc, i.UL_?.RL_.forEach((e, t) =>
        {
            s.ProtoSetRole(e, t);
            e = i.UL_?.sjC?.[t] ?? 0;
            s.ProtoSetSkillBranch(e, t)
        }), s.ProtoSetBuff(i.UL_?.AL_), s.UpdateCurrentScore(i.PL_), i.DL_?.RL_.forEach((e, t) =>
        {
            r.ProtoSetRole(e, t);
            e = i.DL_?.sjC?.[t] ?? 0;
            r.ProtoSetSkillBranch(e, t)
        }), r.ProtoSetBuff(i.DL_?.AL_), r.UpdateCurrentScore(i.xL_)
    }
    ProtoNotifyInitData(e)
    {
        this.ProtoUpdateDataBase(e);
        this.Cs_();
        this.SaveLastData(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShipTowerStageUpdate; this.Id)
    }
    ProtoNotifyUpdateData(e)
    {
        this.ProtoUpdateDataBase(e);
        this.Cs_(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShipTowerStageUpdate; this.Id)
    }
    SaveLastData()
    {
        this.LastIsPass = this.IsPassed();
        this.LastScore = this.CurrentScore;
        this.IsNeedSureScore = 0 < this.LastScore
    }
    CheckPass(e = 0)
    {
        return e >= this.PassScore
    }
    SureResultFromInstance()
    {
        ModelManager_1.ModelManager.ShipTowerModel.OpenViewMain(
        {
            StageId: this.Id,
            IsOpenStageDesc: !0,
            IsOpenCover: !0,
            IsFromInstanceDungeon: !0
        })
    }
    GotoDescFromInstance()
    {
        ModelManager_1.ModelManager.ShipTowerModel.OpenViewMain(
        {
            StageId: this.Id,
            IsOpenStageDesc: !0,
            IsFromInstanceDungeon: !0
        })
    }
    GotoNextDescFromInstance(e)
    {
        ModelManager_1.ModelManager.ShipTowerModel.OpenViewMain(
        {
            StageId: e.Id,
            IsOpenStageDesc: !0,
            IsFromInstanceDungeon: !0,
            ApplyTeamEditStageId: this.Id
        })
    }
    async SureResetStage()
    {
        await ControllerHolder_1.ControllerHolder.ShipTowerController.SlashAndTowerResetRequest(this.Id)
    }
    ResetStage()
    {
        this.TeamDataList.forEach(e =>
        {
            e.ResetStage()
        });
        this.w9d();
        this.pD_()
    }
    async SureCoverChallenge()
    {
        await ControllerHolder_1.ControllerHolder.ShipTowerController.SlashAndTowerSaveRecordRequest(this.Id)
    }
    CoverChallenge()
    {
        this.TeamDataList.forEach(e =>
        {
            e.CoverChallenge()
        });
        this.w9d();
        this.pD_()
    }
    UpdateNewChallengeScore()
    {
        this.NewChallengeScore = 0;
        this.TeamDataList.forEach(e =>
        {
            this.NewChallengeScore += e.NewChallengeScore
        })
    }
    UpdateToEdit()
    {
        this.TeamDataList.forEach(e =>
        {
            e.UpdateToEdit()
        })
    }
    CopyTeamRoleToEdit(e)
    {
        const i = ModelManager_1.ModelManager.ShipTowerModel.GetStageDataById(e);
        this.TeamDataList.forEach((e, t) =>
        {
            e.CopyTeamRoleToEdit(i.TeamDataList[t])
        })
    }
    ProtoTeamEditFromResult(e)
    {
        var t = this.TeamDataList[0];
        i = this.TeamDataList[1];
        s = (t.ProtoTeamEditFromResult(e.sA_), i.ProtoTeamEditFromResult(e.aA_), e.GL_ + e.FL_);
        e = e.NL_ + e.VL_;
        t.ProtoSetNewChallengeScore(s), i.ProtoSetNewChallengeScore(e);
        this.UpdateNewChallengeScore()
    }
    async RequestTeamRecommendList()
    {
        await ControllerHolder_1.ControllerHolder.ShipTowerController.SlashAndTowerRecommendRequest(this.Id)
    }
    ProtoUpdateTeamRecommendList(e)
    {
        this.TeamRecommendList.length = 0, e.Iuc.forEach((e, t) =>
        {
            const i = [];
            s = [];
            r = e.Muc?.sjC ?? [];
            a = e.Euc?.sjC ?? [];
            e.Muc?.RL_.forEach((e, t) =>
            {
                i.push(
                {
                    Id: e,
                    Count: 0,
                    SkillBranchId: r[t]
                })
            }), e.Euc?.RL_.forEach((e, t) =>
            {
                s.push(
                {
                    Id: e,
                    Count: 0,
                    SkillBranchId: a[t]
                })
            });
            t = {
                UseRate: e.PGs / 100,
                Name: "" + (t + 1),
                RoleIdList1: i,
                RoleIdList2: s,
                Buff1: e.Muc?.AL_ ?? 0,
                Buff2: e.Euc?.AL_ ?? 0,
                StageData: this
            };
            this.TeamRecommendList.push(t)
        })
    }
    UseTeamRecommend(e)
    {
        var t = this.TeamDataList[0];
        i = this.TeamDataList[1];
        return t.CopyIdsToEdit(e.RoleIdList1.map(e => e.Id)), i.CopyIdsToEdit(e.RoleIdList2.map(e => e.Id)), t.CopyBuffIdToEdit(e.Buff1; this.Id), i.CopyBuffIdToEdit(e.Buff2; this.Id), e.RoleIdList1.forEach(e =>
        {
            ModelManager_1.ModelManager.RoleModel.SetRoleSkillBranchGamePlayCache(e.Id, e.SkillBranchId, "ShipTower")
        }), e.RoleIdList2.forEach(e =>
        {
            ModelManager_1.ModelManager.RoleModel.SetRoleSkillBranchGamePlayCache(e.Id, e.SkillBranchId, "ShipTower")
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ShipTowerTeamRecommendApplyFinish; this.Id), !0
    }
    IsCanApplyTeamRecommend(e)
    {
        return !!ModelManager_1.ModelManager.ShipTowerModel.GetBuffDataByBuffId(e.Buff1)?.IsCanUse(this.Id) || !!ModelManager_1.ModelManager.ShipTowerModel.GetBuffDataByBuffId(e.Buff2)?.IsCanUse(this.Id) || !!e.RoleIdList1.some(e => ModelManager_1.ModelManager.ShipTowerModel.IsCanUseRole(e.Id)) || e.RoleIdList2.some(e => ModelManager_1.ModelManager.ShipTowerModel.IsCanUseRole(e.Id))
    }
    UpdateMainRoleToEdit()
    {
        this.TeamDataList.forEach(e =>
        {
            e.UpdateMainRoleToEdit()
        })
    }
    IsOldSeasonData()
    {
        return !(!this.IsTeamSetRoleFinish() || this.IsTeamSetBuffFinish()) || this.TeamDataList.some(e => !!e.BuffData && ModelManager_1.ModelManager.ShipTowerModel?.IsOldSeason(e.BuffData.Season))
    }
    GetCurrentTeamData()
    {
        const t = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        var e = this.TeamDataList.findIndex(e => e.InstId === t);
        return this.TeamDataList[0 <= e ? e : 0]
    }
    GetCurSelectTeamData()
    {
        return this.TeamDataList[this.CurSelectTeamIndex]
    }
    w9d()
    {
        this.IsQuickPass = !1
    }
}
exports.ShipTowerStageData = ShipTowerStageData;
//# sourceMappingURL=ShipTowerStageData.js.map
