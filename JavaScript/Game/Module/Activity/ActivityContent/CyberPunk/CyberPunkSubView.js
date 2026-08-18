"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CyberPunkSubView = void 0;
const UE = require("ue");
ConditionGroupById_1 = require("../../../../../Core/Define/ConfigQuery/ConditionGroupById");
EdgeRunnerLordGymByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerLordGymByActivityId");
EdgeRunnerTrialByCyberPunkActivityId_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerTrialByCyberPunkActivityId");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
LguiUtil_1 = require("../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
ConditionGroupData_1 = require("../../ConditionGroupData");
ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase");
ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA");
CyberPunkDefine_1 = require("./CyberPunkDefine");
CyberPunkEntranceItem_1 = require("./Item/CyberPunkEntranceItem");
class CyberPunkSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.LNe = void 0;
        this.sKp = void 0;
        this.aKp = void 0;
        this.hKp = void 0;
        this.lKp = void 0;
        this.S6_ = !0;
        this.PWa = e =>
        {
            this.ActivityBaseData && this.ActivityBaseData.Id === e && this.M3C()
        };
        this.lXp = () =>
        {
            this.M3C()
        };
        this._Kp = () =>
        {
            var e = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.GetCurrentActivityData();
            if (e)
            {
                var i = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerConfigById(e.Id);
                if (i)
                {
                    var t = i.EndQuestId;
                    if (0 < t)
                        if (3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t)) return void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Edgerunners_QuestFinish");
                    e.IsFunctionUnlocked(1) ? (i = 2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i.QuestId) ? i.QuestId : t, UiManager_1.UiManager.OpenView("QuestView", i)) : (t = ConfigManager_1.ConfigManager.CyberPunkConfig.GetEdgeRunnerUnlockConfigById(1)) && (e.IsFunctionPreUnlocked(1) ? this.wXp(t) : 2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(CyberPunkDefine_1.COLLAB_DIRECT_TRAIN_TASK_ID) || 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(CyberPunkDefine_1.COLLAB_DIRECT_TRAIN_TASK_ID) ? this.cKp(t.ConditionGroup) : this._Xp())
                }
            }
        };
        this.dKp = () =>
        {
            var e;
            i = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.GetCurrentActivityData();
            i && (0 < (e = this.hKp?.GetConfigId() ?? 0) ? ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerUnlockConfigById(e) : void 0) && (e = ConfigManager_1.ConfigManager.CyberPunkConfig.GetEdgeRunnerUnlockConfigById(5)) && (i.IsFunctionUnlocked(5) ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(CyberPunkDefine_1.ADAM_SMASHER_ENTRANCE_ID) : 2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(CyberPunkDefine_1.COLLAB_DIRECT_TRAIN_TASK_ID) || 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(CyberPunkDefine_1.COLLAB_DIRECT_TRAIN_TASK_ID) ? this.cKp(e.ConditionGroup) : this._Xp())
        };
        this.mKp = () =>
        {
            UiManager_1.UiManager.OpenView("CyberPunkTrialRoleView")
        };
        this.gKp = () =>
        {
            UiManager_1.UiManager.OpenView("CyberPunkTaskView")
        };
        this.PHp = () =>
        {
            ControllerHolder_1.ControllerHolder.GachaController.OpenGachaView(CyberPunkDefine_1.TRIAL_ROLE_JUMPPOOL_ID)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UIText], [8, UE.SpineSkeletonAnimationComponent]];
        this.BtnBindInfo = [[6;
this.PHp]]
    }
    async OnBeforeStartAsync()
    {
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig.GetAllEdgeRunnerUnlockConfigList();
        i = this.GetItem(0);
        this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await Promise.all([this.LNe.CreateThenShowByActorAsync(i.GetOwner());
this.fKp(e)])
    }
    OnRefreshView()
    {
        this.mGe();
        this.M3C();
        this.S6_ ? this.S6_ = !1 : this.LevelSequencePlayer?.PlayOrReplaySequenceByName("Start")
    }
    OnStart()
    {
        this.Pqe();
        this.gO0()
    }
    gO0()
    {
        var e = this.GetSpine(8);
        e?.IsValid() && e.SetAnimation(0, "idle", !0)
    }
    Pqe()
    {
        var e = this.ActivityBaseData.LocalConfig.DescTheme;
        i = !StringUtils_1.StringUtils.IsEmpty(e);
        this.LNe.SetSubTitleVisible(i), i && this.LNe.SetSubTitleByTextId(e)
    }
    mGe()
    {
        var e, i;
        this.LNe && (this.LNe.SetActivityBaseData(this.ActivityBaseData); this.LNe.SetTitleByText(this.ActivityBaseData.GetTitle()), [e, i] = this.GetTimeVisibleAndRemainTime(); this.LNe.SetTimeTextVisible(e), e) && this.LNe.SetTimeTextByText(i)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.PWa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCyberPunkItemUnLock; this.lXp)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.PWa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCyberPunkItemUnLock; this.lXp)
    }
    async fKp(e)
    {
        await Promise.all([this.CKp();
this.pKp();
this.vKp();
this.yKp()])
    }
    async CKp()
    {
        this.sKp = new CyberPunkEntranceItem_1.CyberPunkEntranceItem;
        this.sKp.SetOnClick(this._Kp);
        this.sKp.SetOnLockClick(this._Kp);
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerUnlockConfigById(1);
        e && this.sKp.SetConfig(e), await this.sKp.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    async pKp()
    {
        this.aKp = new CyberPunkEntranceItem_1.CyberPunkEntranceItem;
        this.aKp.SetOnClick(this.mKp);
        this.aKp.SetOnLockClick(this.mKp);
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerUnlockConfigById(3);
        e && this.aKp.SetConfig(e), await this.aKp.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
        this.aKp.BindRedDot("RedDotCyberPunkTrialRole")
    }
    async vKp()
    {
        this.hKp = new CyberPunkEntranceItem_1.CyberPunkEntranceItem;
        this.hKp.SetOnClick(this.dKp);
        this.hKp.SetOnLockClick(this.dKp);
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerUnlockConfigById(5);
        e && this.hKp.SetConfig(e), await this.hKp.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.hKp.BindRedDot("RedDotCyberPunkBoss")
    }
    async yKp()
    {
        this.lKp = new CyberPunkEntranceItem_1.CyberPunkEntranceItem;
        this.lKp.SetOnClick(this.gKp);
        this.lKp.SetOnLockClick(this.gKp);
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerUnlockConfigById(2);
        e && this.lKp.SetConfig(e), await this.lKp.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        this.lKp.BindRedDot("RedDotCyberPunkTask");
        this.lKp.BindRedDot("RedDotCyberPunkReward")
    }
    M3C()
    {
        this.SKp();
        this.MKp(this.sKp, 1);
        this.MKp(this.aKp, 2);
        this.MKp(this.hKp, 3);
        this.MKp(this.lKp, 4)
    }
    SKp()
    {
        var e;
        i = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.GetCurrentActivityData();
        i && (this.GetItem(1)?.SetUIActive(!i.IsFunctionUnlocked(1)), (e = 0 < (e = this.sKp?.GetConfigId() ?? 0) ? ConfigManager_1.ConfigManager.CyberPunkConfig.GetEdgeRunnerUnlockConfigById(e) : void 0) && (e = ConditionGroupById_1.configConditionGroupById.GetConfig(e.PreConditionGroup))?.HintText && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), e.HintText), !(e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerConfigById(i.Id)) || (i = e.EndQuestId, 3 !== ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i))) || this.GetItem(1)?.SetUIActive(!1)
    }
    MKp(e, i)
    {
        var t;
        !e || (t = e.GetConfigId()) <= 0 || (t = ConfigManager_1.ConfigManager.CyberPunkConfig.GetEdgeRunnerUnlockConfigById(t); t = this.EKp(t, i); i = this.Xlp(i), e.Refresh(t, i))
    }
    EKp(e, i)
    {
        var t;
        return !(4 === i || (t = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.GetCurrentActivityData()) && e && (1 === i && t.IsFunctionPreUnlocked(1) || (e = e.Id, t.IsEntranceUnlockedByProtocol(i, e) && (1 !== i && 3 !== i || !t || t.IsRecommendTaskAccepted()))))
    }
    Xlp(e)
    {
        const i = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.GetCurrentActivityData();
        if (!i) return "";
        switch (e)
        {
            case 1:
            {
                let e = 0;
                var t = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerConfigById(i.Id);
                return t ? (0 < (t = t.EndQuestId) && 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t) && e++, e + "/1") : ""
            }
            case 3:
            {
                t = EdgeRunnerLordGymByActivityId_1.configEdgeRunnerLordGymByActivityId.GetConfigList(i.Id)?.length ?? 0;
                let e = 0;
                for (const n of i.GetAllLordGymPassRecords().values()) 0 < n && e++;
                return e + "/" + t
            }
            case 2:
            {
                t = EdgeRunnerTrialByCyberPunkActivityId_1.configEdgeRunnerTrialByCyberPunkActivityId.GetConfigList(i.Id);
                if (!t || 0 === t.length) return "";
                let e = 0;
                for (const a of t)
                {
                    const i = ModelManager_1.ModelManager.ActivityModel.GetActivityById(a.ActivityId);
                    2 <= i.GetRewardStateByRoleId(a.Id) && e++
                }
                return e + "/" + t.length
            }
            case 4:
                var [t, r] = i.GetTaskProgress();
                return t + "/" + r;
            default:
                return ""
        }
    }
    cKp(e)
    {
        if (!(e <= 0))
        {
            var i = [];
            for (const a of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(e))
            {
                var t;
                r = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(a);
                let e = -1;
                r.AccessId && (t = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(r.AccessId); e = t.SkipName);
                const n = {
                    ConditionId: a,
                    ConditionTextId: r.Description,
                    IsFinished: !1,
                    AccessId: r.AccessId,
                    AccessType: e
                };
                i.push(n)
            }
            const n = new ConditionGroupData_1.ConditionGroupData(e, i);
            UiManager_1.UiManager.OpenView("CommonConditionView", n)
        }
    }
    wXp(e)
    {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(501);
        let t = 0;
        e.RecommendTask.forEach(e =>
        {
            2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e) && (t = e)
        }), i.FunctionMap.set(1, () =>
        {
            0 < t ? UiManager_1.UiManager.OpenView("QuestView", t) : UiManager_1.UiManager.OpenView("QuestView")
        }), i.FunctionMap.set(2, () =>
        {
            ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(CyberPunkDefine_1.COLLAB_DIRECT_PRE_TRAIN_ACTIVITY_ID)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    _Xp()
    {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(507);
        e.FunctionMap.set(2, () =>
        {
            ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(CyberPunkDefine_1.COLLAB_DIRECT_TRAIN_ACTIVITY_ID)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
}
exports.CyberPunkSubView = CyberPunkSubView;
//# sourceMappingURL=CyberPunkSubView.js.map
