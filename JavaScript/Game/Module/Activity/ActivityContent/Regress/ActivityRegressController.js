"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressController = void 0;
const UE = require("ue"),
    LanguageSystem_1 = require("../../../../../Core/Common/LanguageSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    RewardData_1 = require("../../../ItemReward/RewardData/RewardData"),
    RewardItemData_1 = require("../../../ItemReward/RewardData/RewardItemData"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    ScrollingTipsController_1 = require("../../../ScrollingTips/ScrollingTipsController"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    SplashScreenController_1 = require("../../../SplashScreen/SplashScreenController"),
    SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask"),
    WorldMapController_1 = require("../../../WorldMap/WorldMapController"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityNewPlayerSupportDefine_1 = require("../NewPlayerSupport/ActivityNewPlayerSupportDefine"),
    NewPlayerSupportTrialRoleViewModel_1 = require("../NewPlayerSupport/View/NewPlayerSupportTrialRoleViewModel"),
    ActivityRegress30MainView_1 = require("./ActivityRegress30MainView"),
    ActivityRegressData_1 = require("./ActivityRegressData"),
    ActivityRegressDefine_1 = require("./ActivityRegressDefine"),
    BP_REMINDER_INTERVAL = 5;
class ActivityRegressController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.Jca = new Map, this.ZWf = e => {
            var r = e.HCf,
                t = e.h_g;
            for (const a of r) t && t.Q6n === a ? this._Nf(a, t) : this._Nf(a)
        }, this.WXf = e => {
            for (const r of e.Q6n) this._Nf(r)
        }, this.nye = () => {
            this.Jca.set(ActivityRegressDefine_1.ERecallStartCondition.WorldDone, !0), this.zca()
        }, this.itt = () => {
            var e = ModelManager_1.ModelManager.ActivityRegressModel.IsActivityRecallReady,
                e = (this.Jca.set(ActivityRegressDefine_1.ERecallStartCondition.RecallReady, e), ModelManager_1.ModelManager.ActivityRegressModel.IsActivityRecallSplashFirstShow()),
                e = (this.Jca.set(ActivityRegressDefine_1.ERecallStartCondition.FirstShow, e), ModelManager_1.ModelManager.ActivityRegressModel.ActivityRecallForbidStart),
                e = (this.Jca.set(ActivityRegressDefine_1.ERecallStartCondition.UnForbidStart, !e), ModelManager_1.ModelManager.ActivityRegressModel.IsActivityOpen);
            this.Jca.set(ActivityRegressDefine_1.ERecallStartCondition.IsOpen, e), this.zca()
        }, this.TDa = (e, r) => {
            var t, a, o;
            ModelManager_1.ModelManager.ActivityRegressModel.ActivityData && ActivityRegressDefine_1.RECALL_SCORE_ITEM_ID === e && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, ModelManager_1.ModelManager.ActivityRegressModel.ActivityId), o = (e = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData).PrevBpExp, r = r, o = e.GetLevelProgressDataByScore(o), r = e.GetLevelProgressDataByScore(r), void 0 !== o) && void 0 !== r && (t = o.Level, a = r.Level, o = 0 < o.NeedScore ? o.CurScore / o.NeedScore : 0, r = 0 < r.NeedScore ? r.CurScore / r.NeedScore : 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RegressBpExpAnim, t, a, o, r), e.RefreshPrevBpExp())
        }, this.USe = e => {
            e.PayItemId === ActivityRegressDefine_1.RECALL_PAY_BP_GIFT_ID && (ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.SetPayRewardUnlock(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RecallActivityInfoUpdate), UiManager_1.UiManager.OpenView("RegressBpLevelUpTipsView"))
        }
    }
    OnInit() {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityRecall", 63, "回流活动->初始化回流活动"), !0
    }
    OnOpenView(e) {}
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RecallActivityInfoUpdate, this.itt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.TDa), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPayItemSuccess, this.USe)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RecallActivityInfoUpdate, this.itt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.TDa), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPayItemSuccess, this.USe)
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(19365, this.ZWf), Net_1.Net.Register(26115, this.WXf)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(19365), Net_1.Net.UnRegister(26115)
    }
    OnClear() {
        return this.Jca.clear(), !0
    }
    OnGetActivityResource(e) {
        return "UiItem_CircumfluenceMain30"
    }
    OnCreateActivityData(e) {
        return ModelManager_1.ModelManager.ActivityRegressModel.ActivityId = e.s5n, new ActivityRegressData_1.ActivityRegressData
    }
    OnCreateSubPageComponent(e) {
        return new ActivityRegress30MainView_1.ActivityRegress30MainView
    }
    OnGetIsOpeningActivityRelativeView() {
        for (const e of ["ActivityNewPlayerSupportTrialRoleView"])
            if (UiManager_1.UiManager.IsViewOpen(e)) return !0;
        return !1
    }
    RequestClaimSignReward(e) {
        this.Wl1(e, Protocol_1.Aki.Protocol.ol1.Proto_SignReward)
    }
    RequestClaimQuestionnaireReward(e) {
        e = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressQuestionnaireConfig(e);
        this.Wl1(e.Id, Protocol_1.Aki.Protocol.ol1.rl1)
    }
    RequestClaimScoreReward(r) {
        var e = ModelManager_1.ModelManager.ActivityRegressModel.ActivityId,
            t = Protocol_1.Aki.Protocol.Xh1.create();
        t.BVn = r, t.w6n = e, Net_1.Net.Call(16345, t, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29881) : (ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.SetRegressScoreRewardReached(r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RecallActivityInfoUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, ModelManager_1.ModelManager.ActivityRegressModel.ActivityId)))
        })
    }
    RequestClaimTaskReward(e) {
        this.Wl1(e, Protocol_1.Aki.Protocol.ol1.Proto_TaskReward)
    }
    Wl1(e, r) {
        var t = ModelManager_1.ModelManager.ActivityRegressModel.ActivityId,
            a = Protocol_1.Aki.Protocol.zh1.create();
        a.w6n = t, a.k6n = r, a.gps = e, Net_1.Net.Call(24428, a, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27125), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RecallActivityInfoUpdate))
        })
    }
    RequestClaimAllTaskReward() {
        let e = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetRegressTaskListByType(0) ?? [];
        var r, t, a = [];
        for (const i of e = (e = e.concat(ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetRegressTaskListByType(1) ?? [])).concat(ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetRegressTaskListByType(6) ?? [])) {
            var o = i.Id;
            1 === ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetTaskRewardState(o) && a.push(o)
        }
        0 !== a.length && (r = ModelManager_1.ModelManager.ActivityRegressModel.ActivityId, (t = Protocol_1.Aki.Protocol.kqf.create()).w6n = r, t.gps = a, Net_1.Net.Call(29753, t, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24507), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RecallActivityInfoUpdate))
        }))
    }
    async RequestGachaInfo() {
        var e = Protocol_1.Aki.Protocol.Xrs.create(),
            e = (e.r9n = LanguageSystem_1.LanguageSystem.GetLanguageDefineByCode(LanguageSystem_1.LanguageSystem.PackageLanguage).LanguageType, await Net_1.Net.CallAsync(16989, e));
        e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16411) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 63, "抽卡服务端数据:", ["Result", JSON.stringify(e)]), ModelManager_1.ModelManager.GachaModel.InitGachaInfoMap(e.zUs), ModelManager_1.ModelManager.GachaModel.TodayResultCount = e.ZUs, ModelManager_1.ModelManager.GachaModel.RecordId = e.ews) : Log_1.Log.CheckError() && Log_1.Log.Error("ActivityRecall", 63, "回流活动->ActivityRegressController.RequestGachaInfo 请求抽卡数据失败")
    }
    RegressSetCurUseTrialRoleRequest(e, r) {
        var t = Protocol_1.Aki.Protocol.KGf.create();
        t.HCf = e, Net_1.Net.Call(26736, t, e => {
            e && (e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 24507), ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.CurrentUseTrialRole = e.Q6n, ModelManager_1.ModelManager.TrialRoleModel.SetCurUseTrialRole(e.Q6n, e.h_g), r?.(e.Q6n))
        })
    }
    _Nf(e, r) {
        var t = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleGroupId(e);
        ModelManager_1.ModelManager.TrialRoleModel.GetDataByGroupId(t).IsLocked() && ModelManager_1.ModelManager.ActivityRegressModel.ActivityData?.SetTrialRoleRedDotChecked(!1), ModelManager_1.ModelManager.TrialRoleModel.SetGroupTrialRoleId(e, r)
    }
    RegressTrialRoleLvUpRequest(e) {
        var r = Protocol_1.Aki.Protocol.zIf.create();
        r.HCf = e, Net_1.Net.Call(15727, r, e => {
            e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 20413) : this._Nf(e.Q6n, e.h_g)
        })
    }
    zca() {
        let e = !0,
            r = void 0;
        for (const o in ActivityRegressDefine_1.ERecallStartCondition) {
            var t = Number(o);
            if (!isNaN(t))
                if (!(this.Jca.get(t) ?? !1)) {
                    e = !1, r = ActivityRegressDefine_1.ERecallStartCondition[t];
                    break
                }
        }
        var a;
        e ? ModelManager_1.ModelManager.ActivityRegressModel.AlreadyStartView || (a = new SplashScreenTask_1.SplashScreenTask(4, 0, () => {
            UiManager_1.UiManager.OpenView("ActivityRegressStartupView")
        }), SplashScreenController_1.SplashScreenController.PushSplashScreenTask(a)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityRecall", 63, "[回流活动]不播放回流开场领奖,ActivityRecallController.CheckIfStart->", ["未满足启动的条件", r])
    }
    OpenQuestionnaire(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("ActivityRecall", 63, "回流活动->打开调查问卷", ["type", e]);
        var r = !ControllerHolder_1.ControllerHolder.KuroSdkController.CanUseSdk(),
            e = this.GetQuestionnaireUrl(e);
        r ? ModelManager_1.ModelManager.MailModel.OpenWebBrowser(e) : ControllerHolder_1.ControllerHolder.KuroSdkController.SdkOpenUrlWnd("", e, !0, !1)
    }
    RequestQuestionOpen(e) {
        const r = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressQuestionnaireConfig(e);
        e = Protocol_1.Aki.Protocol.pI1.create();
        e.SI1 = r.Id, Net_1.Net.Call(28602, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23212), ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.SetQuestionnaireReached(r.Id), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RecallActivityInfoUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, ModelManager_1.ModelManager.ActivityRegressModel.ActivityId))
        })
    }
    async NewTrialRoleGetNightmarePhantomInstInfoRequest() {
        var e = Protocol_1.Aki.Protocol.QBg.create(),
            e = await Net_1.Net.CallAsync(22786, e);
        if (e)
            if (e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 28947);
            else {
                ModelManager_1.ModelManager.ActivityRegressModel.SaveInsIdList = e.YBg, ModelManager_1.ModelManager.ActivityRegressModel.NightmarePhantomInstInfoMap.clear();
                for (const r of e.XBg) ModelManager_1.ModelManager.ActivityRegressModel.NightmarePhantomInstInfoMap.set(r.aAu, MathUtils_1.MathUtils.LongToNumber(r.JBg))
            }
    }
    GetQuestionnaireUrl(e) {
        var e = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressQuestionnaireConfig(e),
            r = ModelManager_1.ModelManager.LoginModel.GetServerId() ?? "",
            t = ModelManager_1.ModelManager.PlayerInfoModel.GetId() ?? "",
            a = CommonParamById_1.configCommonParamById.GetStringConfig("mail_question_key"),
            a = "" + e.QuestionnaireId + t + ";" + r + a;
        return e.HyperLink + `?sojumpparm=${t};${r}&parmsign=${UE.KuroStaticLibrary.HashStringWithSHA1(a)}&langv=` + ConfigManager_1.ConfigManager.LanguageConfig.GetLanguageDefineByLanguageCode(LanguageSystem_1.LanguageSystem.PackageLanguage).QuestionnaireId
    }
    RequestAllTaskScoreRewards() {
        var r = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetSortedRegressBonusRewardConfigList(),
            t = [];
        ModelManager_1.ModelManager.ActivityRegressModel.NeedShowExtraRewardView = !1;
        for (let e = 0; e < r.length; e++) {
            var a = r[e],
                o = a.Id,
                i = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetRegressTaskScoreRewardState(a),
                a = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetRegressTaskPayScoreRewardState(a);
            (e + 1) % BP_REMINDER_INTERVAL == 0 && 1 === i && (ModelManager_1.ModelManager.ActivityRegressModel.NeedShowExtraRewardView = !0), 1 !== i && 1 !== a || t.push(o)
        }
        0 < t.length && this.RequestClaimScoreReward(t)
    }
    JumpByQuestConfig(e) {
        var r, t, a, o = e.TaskType;
        return 0 === o || 6 === o ? 1 === (r = e.TaskSubType) ? (t = ModelManager_1.ModelManager.ActivityRegressModel.GetFirstUnFinishMainQuestId(), a = ModelManager_1.ModelManager.ActivityRegressModel.GetFirstShowRoleQuest(), void 0 === t && void 0 !== a ? this.Kl1(e) : this.Ql1(e)) : 2 === r ? this.ExploreJump() : (SkipTaskManager_1.SkipTaskManager.RunByConfigId(e.AccessPathId), !0) : 1 === o ? (ControllerHolder_1.ControllerHolder.AdventureGuideController.OpenGuideView("DailyActivityTabView"), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("ActivityRecall", 63, "回流活动->JumpToQuestView 没有定义该类型的回流活动任务跳转！", ["taskType: ", o], ["taskSubType: ", e.TaskSubType], ["config: ", e]), !1)
    }
    Ql1(e) {
        var r = ModelManager_1.ModelManager.ActivityRegressModel.GetFirstUnFinishMainQuestId();
        return void 0 === r ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RecallActivity_Tips_01"), !1) : (UiManager_1.UiManager.OpenView("QuestView", r), !0)
    }
    Kl1(e) {
        var r = ModelManager_1.ModelManager.ActivityRegressModel.GetFirstShowRoleQuest();
        return void 0 === r ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RecallActivity_Role_Precondition"), !1) : (UiManager_1.UiManager.OpenView("QuestView", r.Id), !0)
    }
    ExploreJump() {
        var e = this.GetFirstUnlockArea(),
            e = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(e.AreaId);
        return void 0 === e ? (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RecallActivity_Tips_01"), !1) : (e = {
            MarkId: e.DeliveryMarkId,
            MarkType: e.DeliveryMarkType,
            StartScale: ModelManager_1.ModelManager.WorldMapModel.MapScaleMin,
            OpenFogId: 0
        }, WorldMapController_1.WorldMapController.OpenView(2, !1, e), !0)
    }
    GetFirstUnlockArea() {
        var e = ModelManager_1.ModelManager.MapModel.GetAllUnlockedAreas();
        if (void 0 === e || e.size <= 0) ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId("RecallActivity_Tips_01");
        else {
            var r, t = [];
            for ([r] of e) {
                var a = ModelManager_1.ModelManager.ExploreProgressModel.GetExploreAreaData(r);
                void 0 !== a && t.push(a)
            }
            if (t.sort((e, r) => e.GetProgress() - r.GetProgress()), t.length <= 0) ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RecallActivity_Tips_01"), Log_1.Log.CheckWarn() && Log_1.Log.Warn("ActivityRecall", 63, "[回流活动]ActivityRegress->RecallDailyExploreTaskJump 探索任务跳转失败，当前没有探索度数据");
            else
                for (const n of t) {
                    var o = n.AreaId,
                        i = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(o);
                    if (void 0 === i) Log_1.Log.CheckWarn() && Log_1.Log.Warn("ActivityRecall", 63, "[回流活动]ActivityRegress->RecallDailyExploreTaskJump 探索任务跳转缺少area配置, 请检查q.区域表", ["areaId: ", o]);
                    else {
                        if (0 !== i.DeliveryMarkId) return n;
                        ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RecallActivity_Tips_01"), Log_1.Log.CheckWarn() && Log_1.Log.Warn("ActivityRecall", 63, "[回流活动]ActivityRegress-> 探索任务跳转缺少DeliveryMarkId配置, 请检查q.区域表,并联系技术策划对齐", ["areaId: ", o], ["DeliveryMarkId: ", i.DeliveryMarkId])
                    }
                }
        }
    }
    RegressDisposableRewardRequest() {
        var e = Protocol_1.Aki.Protocol.KIf.create();
        Net_1.Net.Call(20518, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28087) : (ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.DisposableReward = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RecallActivityInfoUpdate)))
        })
    }
    IsNeedExtraRewardView() {
        return ModelManager_1.ModelManager.ActivityRegressModel.NeedShowExtraRewardView
    }
    BuildExtraRewardData(e) {
        var r, t, a = [],
            o = ModelManager_1.ModelManager.ActivityRegressModel.Grade,
            o = ConfigManager_1.ConfigManager.ActivityRegressConfig.GetRegressBonusRewardConfigList(o) ?? [],
            i = new Map,
            n = ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetRegressTaskScore();
        for (const g of o)
            if (!(n < g.NeedScore))
                if (2 !== ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.GetRegressTaskPayScoreRewardState(g)) {
                    var l = g.PayDrop;
                    if (!(l <= 0)) {
                        var _, s, l = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(l);
                        if (void 0 !== l)
                            for ([_, s] of l.DropPreview) i.has(_) ? i.set(_, i.get(_) + s) : i.set(_, s)
                    }
                } for ([r, t] of i) a.push(new RewardItemData_1.RewardItemData(r, t));
        a.sort((e, r) => {
            var t = e.GetQualityId(),
                a = r.GetQualityId();
            return t === a ? e.Count - r.Count : a - t
        });
        o = {
            Type: 4,
            ViewName: "BattlePassExtraRewardView",
            CommonItems: e,
            ExtraItems: a,
            TipsTextId: "Regress_BattlePass_Purchase_Tips",
            LeftAction: () => {
                UiManager_1.UiManager.OpenView("RegressBpPayView")
            },
            RightAction: () => {}
        };
        return new RewardData_1.RewardData(o)
    }
    RequestBuyBattlePassLevel(e) {
        var r = Protocol_1.Aki.Protocol.jOf.create();
        r.YGf = e, Net_1.Net.Call(25347, r, () => EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RecallActivityInfoUpdate))
    }
    static OpenGameIntroductionByRoleId(e) {
        let r = ModelManager_1.ModelManager.ChannelModel.GameIntroductionUrl;
        "" === r && (r = ControllerHolder_1.ControllerHolder.KuroSdkController.GetIfGlobalSdk() ? ConfigManager_1.ConfigManager.CommonConfig.GetGameIntroductionGlobalUrl() : ConfigManager_1.ConfigManager.CommonConfig.GetGameIntroductionUrl());
        var e = (PublicUtil_1.PublicUtil.GetExternalUrl(r, 2) ?? "") + "&role_id=" + e,
            t = new LogReportDefine_1.GameInformationClickLogEvent;
        ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t), ControllerHolder_1.ControllerHolder.KuroSdkController.OpenWebView("", e, !0, !0, !0)
    }
    OpenTrialRoleView(e = void 0) {
        var e = new NewPlayerSupportTrialRoleViewModel_1.NewPlayerSupportTrialRoleViewModel(3, CommonParamById_1.configCommonParamById.GetStringConfig("NewPlayerSupportTrialRoleIcon"), CommonParamById_1.configCommonParamById.GetStringConfig("NewPlayerSupportTrialRoleTitle"), ActivityNewPlayerSupportDefine_1.TRAIL_ROLE_HELP_ID, e),
            r = (e.SetRequestTrialRoleLvUpFunc(e => {
                this.RegressTrialRoleLvUpRequest(e)
            }), e.SetRequestSetCurUseTrialRoleFunc((e, r) => {
                this.RegressSetCurUseTrialRoleRequest(e, r)
            }), ConfigManager_1.ConfigManager.ActivityRegressConfig.GetTrialRoleUnlockDesc());
        e.SetTrialRoleGroupUnlockDesc(r), UiManager_1.UiManager.OpenView("ActivityNewPlayerSupportTrialRoleView", e)
    }
    static RegressStartJumpToActivity(e) {
        var r = UiManager_1.UiManager.IsViewOpen("ActivityRegressNewVersionMainView");
        UiManager_1.UiManager.CloseView(r ? "ActivityRegressNewVersionMainView" : "ActivityRegressMainView", () => {
            UiManager_1.UiManager.IsViewOpen("AdventureGuideView") && UiManager_1.UiManager.CloseView("AdventureGuideView"), e()
        })
    }
}
exports.ActivityRegressController = ActivityRegressController;
//# sourceMappingURL=ActivityRegressController.js.map