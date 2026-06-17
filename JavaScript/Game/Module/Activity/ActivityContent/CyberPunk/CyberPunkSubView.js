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
        this.B6p = void 0;
        this.k6p = void 0;
        this.q6p = void 0;
        this.G6p = void 0;
        this.S6_ = !0;
        this.PWa = e =>
        {

            this.ActivityBaseData && this.ActivityBaseData.Id === e && this.M3C()
        };
        this.L7p = () =>
        {

            this.M3C()
        };
        this.O6p = () =>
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
                    e.IsFunctionUnlocked(1) ? (i = 2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i.QuestId) ? i.QuestId : t, UiManager_1.UiManager.OpenView("QuestView", i)) : (t = ConfigManager_1.ConfigManager.CyberPunkConfig.GetEdgeRunnerUnlockConfigById(1)) && (e.IsFunctionPreUnlocked(1) ? this.T9p(t) : 2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(CyberPunkDefine_1.COLLAB_DIRECT_TRAIN_TASK_ID) || 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(CyberPunkDefine_1.COLLAB_DIRECT_TRAIN_TASK_ID) ? this.N6p(t.ConditionGroup) : this.w7p())
                }
            }
        };
        this.V6p = () =>
        {

            var e;
            i = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.GetCurrentActivityData();
            i && (0 < (e = this.q6p?.GetConfigId() ?? 0) ? ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerUnlockConfigById(e) : void 0) && (e = ConfigManager_1.ConfigManager.CyberPunkConfig.GetEdgeRunnerUnlockConfigById(5)) && (i.IsFunctionUnlocked(5) ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(CyberPunkDefine_1.ADAM_SMASHER_ENTRANCE_ID) : 2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(CyberPunkDefine_1.COLLAB_DIRECT_TRAIN_TASK_ID) || 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(CyberPunkDefine_1.COLLAB_DIRECT_TRAIN_TASK_ID) ? this.N6p(e.ConditionGroup) : this.w7p())
        };
        this.H6p = () =>
        {

            UiManager_1.UiManager.OpenView("CyberPunkTrialRoleView")
        };
        this.j6p = () =>
        {

            UiManager_1.UiManager.OpenView("CyberPunkTaskView")
        };
        this.W3p = () =>
        {

            ControllerHolder_1.ControllerHolder.GachaController.OpenGachaView(CyberPunkDefine_1.TRIAL_ROLE_JUMPPOOL_ID)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIButtonComponent], [7, UE.UIText], [8, UE.SpineSkeletonAnimationComponent]];
        this.BtnBindInfo = [[6;
this.W3p]]
    }
    async OnBeforeStartAsync()
    {

        var e = ConfigManager_1.ConfigManager.CyberPunkConfig.GetAllEdgeRunnerUnlockConfigList();
        i = this.GetItem(0);
        this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await Promise.all([this.LNe.CreateThenShowByActorAsync(i.GetOwner());
this.$6p(e)])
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
        this.Ns0()
    }
    Ns0()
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

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.PWa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCyberPunkItemUnLock; this.L7p)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.PWa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCyberPunkItemUnLock; this.L7p)
    }
    async $6p(e)
    {

        await Promise.all([this.W6p();
this.K6p();
this.Q6p();
this.X6p()])
    }
    async W6p()
    {

        this.B6p = new CyberPunkEntranceItem_1.CyberPunkEntranceItem;
        this.B6p.SetOnClick(this.O6p);
        this.B6p.SetOnLockClick(this.O6p);
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerUnlockConfigById(1);
        e && this.B6p.SetConfig(e), await this.B6p.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    async K6p()
    {

        this.k6p = new CyberPunkEntranceItem_1.CyberPunkEntranceItem;
        this.k6p.SetOnClick(this.H6p);
        this.k6p.SetOnLockClick(this.H6p);
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerUnlockConfigById(3);
        e && this.k6p.SetConfig(e), await this.k6p.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
        this.k6p.BindRedDot("RedDotCyberPunkTrialRole")
    }
    async Q6p()
    {

        this.q6p = new CyberPunkEntranceItem_1.CyberPunkEntranceItem;
        this.q6p.SetOnClick(this.V6p);
        this.q6p.SetOnLockClick(this.V6p);
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerUnlockConfigById(5);
        e && this.q6p.SetConfig(e), await this.q6p.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.q6p.BindRedDot("RedDotCyberPunkBoss")
    }
    async X6p()
    {

        this.G6p = new CyberPunkEntranceItem_1.CyberPunkEntranceItem;
        this.G6p.SetOnClick(this.j6p);
        this.G6p.SetOnLockClick(this.j6p);
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerUnlockConfigById(2);
        e && this.G6p.SetConfig(e), await this.G6p.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
        this.G6p.BindRedDot("RedDotCyberPunkTask");
        this.G6p.BindRedDot("RedDotCyberPunkReward")
    }
    M3C()
    {

        this.Y6p();
        this.z6p(this.B6p, 1);
        this.z6p(this.k6p, 2);
        this.z6p(this.q6p, 3);
        this.z6p(this.G6p, 4)
    }
    Y6p()
    {

        var e;
        i = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.GetCurrentActivityData();
        i && (this.GetItem(1)?.SetUIActive(!i.IsFunctionUnlocked(1)), (e = 0 < (e = this.B6p?.GetConfigId() ?? 0) ? ConfigManager_1.ConfigManager.CyberPunkConfig.GetEdgeRunnerUnlockConfigById(e) : void 0) && (e = ConditionGroupById_1.configConditionGroupById.GetConfig(e.PreConditionGroup))?.HintText && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), e.HintText), !(e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetEdgeRunnerConfigById(i.Id)) || (i = e.EndQuestId, 3 !== ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i))) || this.GetItem(1)?.SetUIActive(!1)
    }
    z6p(e, i)
    {

        var t;
        !e || (t = e.GetConfigId()) <= 0 || (t = ConfigManager_1.ConfigManager.CyberPunkConfig.GetEdgeRunnerUnlockConfigById(t); t = this.J6p(t, i); i = this.$hp(i), e.Refresh(t, i))
    }
    J6p(e, i)
    {

        var t;
        return !(4 === i || (t = ActivityControllerHolder_1.ActivityControllerHolder.CyberPunkController?.GetCurrentActivityData()) && e && (1 === i && t.IsFunctionPreUnlocked(1) || (e = e.Id, t.IsEntranceUnlockedByProtocol(i, e) && (1 !== i && 3 !== i || !t || t.IsRecommendTaskAccepted()))))
    }
    $hp(e)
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
    N6p(e)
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
    T9p(e)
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
    w7p()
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
