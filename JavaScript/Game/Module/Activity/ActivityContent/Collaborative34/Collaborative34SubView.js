"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Collaborative34SubView = void 0;
const UE = require("ue"),
    ConditionGroupById_1 = require("../../../../../Core/Define/ConfigQuery/ConditionGroupById"),
    EdgeRunnerLordGymByActivityId_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerLordGymByActivityId"),
    EdgeRunnerTrialByCyberPunkActivityId_1 = require("../../../../../Core/Define/ConfigQuery/EdgeRunnerTrialByCyberPunkActivityId"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ConditionGroupData_1 = require("../../ConditionGroupData"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityTitleTypeA_1 = require("../UniversalComponents/Title/ActivityTitleTypeA"),
    Collaborative34Define_1 = require("./Collaborative34Define"),
    Collaborative34EntranceItem_1 = require("./Item/Collaborative34EntranceItem");
class Collaborative34SubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.LNe = void 0, this.B6p = void 0, this.k6p = void 0, this.q6p = void 0, this.G6p = void 0, this.PWa = e => {
            this.ActivityBaseData && this.ActivityBaseData.Id === e && this.M3C()
        }, this.L7p = () => {
            this.M3C()
        }, this.O6p = () => {
            var e = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData();
            if (e) {
                var i = ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerConfigById(e.Id);
                if (i) {
                    var t = i.EndQuestId;
                    if (0 < t)
                        if (3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t)) return void ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Edgerunners_QuestFinish");
                    e.IsFunctionUnlocked(1) ? (i = 2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i.QuestId) ? i.QuestId : t, UiManager_1.UiManager.OpenView("QuestView", i)) : (t = ConfigManager_1.ConfigManager.Collaborative34Config.GetEdgeRunnerUnlockConfigById(1)) && (e.IsFunctionPreUnlocked(1) ? this.T9p(t) : 2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(Collaborative34Define_1.COLLAB_DIRECT_TRAIN_TASK_ID) ? this.N6p(t.ConditionGroup) : this.w7p())
                }
            }
        }, this.V6p = () => {
            var e, i = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData();
            i && (0 < (e = this.q6p?.GetConfigId() ?? 0) ? ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerUnlockConfigById(e) : void 0) && (e = ConfigManager_1.ConfigManager.Collaborative34Config.GetEdgeRunnerUnlockConfigById(5)) && (i.IsFunctionUnlocked(5) ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(Collaborative34Define_1.ADAM_SMASHER_ENTRANCE_ID) : this.N6p(e.ConditionGroup))
        }, this.H6p = () => {
            UiManager_1.UiManager.OpenView("Collaborative34TrialRoleView")
        }, this.j6p = () => {
            UiManager_1.UiManager.OpenView("CyberPunkTaskView")
        }, this.W3p = () => {
            ControllerHolder_1.ControllerHolder.GachaController.OpenGachaView(Collaborative34Define_1.TRIAL_ROLE_JUMPPOOL_ID)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.W3p]
        ]
    }
    async OnBeforeStartAsync() {
        var e = ConfigManager_1.ConfigManager.Collaborative34Config.GetAllEdgeRunnerUnlockConfigList(),
            i = this.GetItem(0);
        this.LNe = new ActivityTitleTypeA_1.ActivityTitleTypeA, await Promise.all([this.LNe.CreateThenShowByActorAsync(i.GetOwner()), this.$6p(e)])
    }
    OnRefreshView() {
        this.mGe(), this.M3C()
    }
    OnStart() {
        this.Pqe()
    }
    Pqe() {
        var e = this.ActivityBaseData.LocalConfig.DescTheme,
            i = !StringUtils_1.StringUtils.IsEmpty(e);
        this.LNe.SetSubTitleVisible(i), i && this.LNe.SetSubTitleByTextId(e)
    }
    mGe() {
        var e, i;
        this.LNe && (this.LNe.SetActivityBaseData(this.ActivityBaseData), this.LNe.SetTitleByText(this.ActivityBaseData.GetTitle()), [e, i] = this.GetTimeVisibleAndRemainTime(), this.LNe.SetTimeTextVisible(e), e) && this.LNe.SetTimeTextByText(i)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCollaborative34ItemUnLock, this.L7p)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCollaborative34ItemUnLock, this.L7p)
    }
    async $6p(e) {
        await Promise.all([this.W6p(), this.K6p(), this.Q6p(), this.X6p()])
    }
    async W6p() {
        this.B6p = new Collaborative34EntranceItem_1.Collaborative34EntranceItem, this.B6p.SetOnClick(this.O6p), this.B6p.SetOnLockClick(this.O6p);
        var e = ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerUnlockConfigById(1);
        e && this.B6p.SetConfig(e), await this.B6p.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    async K6p() {
        this.k6p = new Collaborative34EntranceItem_1.Collaborative34EntranceItem, this.k6p.SetOnClick(this.H6p), this.k6p.SetOnLockClick(this.H6p);
        var e = ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerUnlockConfigById(3);
        e && this.k6p.SetConfig(e), await this.k6p.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())
    }
    async Q6p() {
        this.q6p = new Collaborative34EntranceItem_1.Collaborative34EntranceItem, this.q6p.SetOnClick(this.V6p), this.q6p.SetOnLockClick(this.V6p);
        var e = ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerUnlockConfigById(5);
        e && this.q6p.SetConfig(e), await this.q6p.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())
    }
    async X6p() {
        this.G6p = new Collaborative34EntranceItem_1.Collaborative34EntranceItem, this.G6p.SetOnClick(this.j6p), this.G6p.SetOnLockClick(this.j6p);
        var e = ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerUnlockConfigById(2);
        e && this.G6p.SetConfig(e), await this.G6p.CreateThenShowByActorAsync(this.GetItem(5).GetOwner()), this.G6p.BindRedDot("RedDotCyberPunkTask")
    }
    M3C() {
        this.Y6p(), this.z6p(this.B6p, 1), this.z6p(this.k6p, 2), this.z6p(this.q6p, 3), this.z6p(this.G6p, 4)
    }
    Y6p() {
        var e, i = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData();
        i && !i.IsFunctionPreUnlocked(1) && (this.GetItem(1)?.SetUIActive(!0), (e = 0 < (e = this.B6p?.GetConfigId() ?? 0) ? ConfigManager_1.ConfigManager.Collaborative34Config.GetEdgeRunnerUnlockConfigById(e) : void 0) && (e = ConditionGroupById_1.configConditionGroupById.GetConfig(e.PreConditionGroup))?.HintText && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), e.HintText), !(e = ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerConfigById(i.Id)) || (i = e.EndQuestId, 3 !== ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i))) || this.GetItem(1)?.SetUIActive(!1)
    }
    z6p(e, i) {
        var t, r;
        !e || (r = e.GetConfigId()) <= 0 || (r = ConfigManager_1.ConfigManager.Collaborative34Config.GetEdgeRunnerUnlockConfigById(r), t = this.J6p(r, i), r = r?.ConditionGroup ?? 0, r = this.Z6p(r), i = this.$hp(i), e.Refresh(t, r, i))
    }
    J6p(e, i) {
        var t;
        return 4 !== i && !((t = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData()) && e && (e = e.Id, t.IsEntranceUnlockedByProtocol(i, e)) && (1 !== i && 3 !== i || !t || t.IsRecommendTaskAccepted()))
    }
    Z6p(e) {
        var i = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData();
        return !!i && i.IsConditionGroupCompletedByProtocol(e)
    }
    $hp(e) {
        const i = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData();
        if (!i) return "";
        switch (e) {
            case 1: {
                let e = 0;
                const i = ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.GetCurrentActivityData();
                return i ? (t = ConfigManager_1.ConfigManager.Collaborative34Config?.GetEdgeRunnerConfigById(i.Id)) ? (0 < (t = t.EndQuestId) && 3 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t) && e++, e + "/1") : "" : ""
            }
            case 3:
                var t = EdgeRunnerLordGymByActivityId_1.configEdgeRunnerLordGymByActivityId.GetConfigList(i.Id)?.length ?? 0;
                return i.GetAllLordGymPassRecords().size + "/" + t;
            case 2: {
                t = EdgeRunnerTrialByCyberPunkActivityId_1.configEdgeRunnerTrialByCyberPunkActivityId.GetConfigList(i.Id);
                if (!t || 0 === t.length) return "";
                let e = 0;
                for (const n of t) {
                    const i = ModelManager_1.ModelManager.ActivityModel.GetActivityById(n.ActivityId);
                    1 <= i.GetRewardStateByRoleId(n.Id) && e++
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
    N6p(e) {
        if (!(e <= 0)) {
            var i = [];
            for (const o of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(e)) {
                var t, r = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(o);
                let e = -1;
                r.AccessId && (t = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(r.AccessId), e = t.SkipName);
                const n = {
                    ConditionId: o,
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
    T9p(e) {
        var i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(501);
        let t = 0;
        e.RecommendTask.forEach(e => {
            2 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(e) && (t = e)
        }), i.FunctionMap.set(2, () => {
            0 < t && UiManager_1.UiManager.OpenView("QuestView", t)
        }), i.FunctionMap.set(1, () => {
            ActivityControllerHolder_1.ActivityControllerHolder.Collaborative34Controller?.PreOpenStoryFunction(e.Id)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)
    }
    w7p() {
        var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(507);
        e.FunctionMap.set(2, () => {
            ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(Collaborative34Define_1.COLLAB_DIRECT_TRAIN_ACTIVITY_ID)
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
    }
}
exports.Collaborative34SubView = Collaborative34SubView;
//# sourceMappingURL=Collaborative34SubView.js.map