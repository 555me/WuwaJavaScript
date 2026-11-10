"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityDirectTrainHelper = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
PublicUtil_1 = require("../../../../Common/PublicUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
QuestController_1 = require("../../../QuestNew/Controller/QuestController");
SplashScreenController_1 = require("../../../SplashScreen/SplashScreenController");
SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask");
ActivityDirectTrainDefine_1 = require("./ActivityDirectTrainDefine");
class ActivityDirectTrainHelper
{
    static get IsInValidInstance()
    {
        var e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("DirectTrainShowIcon") ?? [];
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 65, "判断当前副本是否在白名单中", ["instanceId", ModelManager_1.ModelManager.CreatureModel.GetInstanceId()], ["whiteList", e]), e.includes(ModelManager_1.ModelManager.CreatureModel.GetInstanceId())
    }
    static IsGetActivityRewards(e)
    {
        e = ModelManager_1.ModelManager.ActivityDirectTrainModel.GetSkipQuestId(e);
        return ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e)
    }
    static GetRecommendQuestLinkId(e)
    {
        var r = ConfigManager_1.ConfigManager.ActivityDirectTrainConfig.GetDirectTrainActivityConfById(e).RecommendQuestLinkList;
        for (let e = r.length - 1; 0 <= e;
            --e)
        {
            var t = r[e];
            i = ModelManager_1.ModelManager.QuestNewModel.GetQuest(t);
            a = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(t);
            a = 2 === a || 1 === a;
            if (i && i.CanShowInUiPanel() && a) return t
        }
        for (const o of r)
            if (0 === ModelManager_1.ModelManager.QuestNewModel.GetQuestState(o)) return o
    }
    static async TryOpenPro(e = !0)
    {
        if (!PublicUtil_1.PublicUtil.GetIsSilentLogin())
            if (this.IsInValidInstance)
            {
                var r = await ActivityDirectTrainHelper.RequestDirectTrainInfoBeforeActivityOpen();
                t = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 65, "RequestDirectTrainInfoBeforeActivityOpen", ["activityData", r], ["isByTask", e]), ModelManager_1.ModelManager.ActivityDirectTrainModel);
                r = (t.LoadDataFromInfoProto(r), ModelManager_1.ModelManager.DirectTrainModel?.LoadFromProInfoProto(r), t.HasValidDirectTrainProData);
                if (ActivityDirectTrainHelper.IsProOpen = r, ActivityDirectTrainHelper.EmitEventsForOther(r), r)
                    if (e)
                    {
                        const i = ActivityDirectTrainHelper.c_v();
                        0 === i ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[直通车Pro] 没有可用的子活动，跳过") : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "尝试以SplashScreenTask打开直通车"), LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.IsDirectTrainProOpened) ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "LocalStorage中直通车Pro已打开过，跳过") : (t = new SplashScreenTask_1.SplashScreenTask(5, 0, () =>
                        {
                            var e;
                            ModelManager_1.ModelManager.FunctionModel.IsOpen(10053) || ((e = ModelManager_1.ModelManager.DirectTrainModel?.BuildSubActivityViewModel(i)) ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "SplashScreenTask打开直通车", ["subVm", e], ["targetActivityId", i]), UiManager_1.UiManager.OpenView("DirectTrainDetailView", e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.IsDirectTrainProOpened, !0)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[直通车Pro][SplashScreen] 未找到子活动VM，丢弃本次splash", ["targetActivityId", i]), SplashScreenController_1.SplashScreenController.FinishCurTask(5)))
                        }), SplashScreenController_1.SplashScreenController.PushSplashScreenTask(t, !0)))
                    }
                else UiManager_1.UiManager.OpenView("DirectTrainProView"), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.IsDirectTrainProOpened, !0);
                else Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "尝试打开直通车，但服务器没有返回有效的活动数据")
            }
        else this.EmitEventsForOther(!1)
    }
    static c_v()
    {
        var e = ModelManager_1.ModelManager.DirectTrainModel?.GetAllProSubActivityCaches();
        if (e)
            for (const r of e.keys())
                if ((ConfigManager_1.ConfigManager.ActivityDirectTrainConfig?.GetDirectTrainActivityConfById(r))?.IsForceRemind) return r;
        return 0
    }
    static async RequestDirectTrainInfoBeforeActivityOpen()
    {
        var e = Protocol_1.Aki.Protocol.$U1.create();
        e = await Net_1.Net.CallAsync(29272, e);
        if (e) return e
    }
    static RequestThroughTrain(e, r)
    {
        const t = Protocol_1.Aki.Protocol.zp_.create();
        t.w6n = e, Net_1.Net.Call(26589, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29273) : ((e = ModelManager_1.ModelManager.ActivityDirectTrainModel.GetSkipQuestId(t.w6n)) !== ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest()?.Id && QuestController_1.QuestNewController.RequestTrackQuest(e, !0, 1), r?.()))
        })
    }
    static async RequestThroughTrainFinishViewAsync(e)
    {
        var r;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 96, "[直通车活动] RequestThroughTrainFinishViewAsync()->", ["actId", e]), ((ActivityDirectTrainHelper.DirectTrainStartConditionMap.get(ActivityDirectTrainDefine_1.EDirectTrainStartCondition.ServerConditionDone) ?? !1) || this.IsProOpen) && ((r = ModelManager_1.ModelManager.ActivityDirectTrainModel) && r.GetDirectTrainServerRemindId() === e && r.SetServerRemindActivityId(0), (r = Protocol_1.Aki.Protocol.Kx_.create()).w6n = e, await Net_1.Net.CallAsync(16804, r); this.DirectTrainStartConditionMap.set(ActivityDirectTrainDefine_1.EDirectTrainStartCondition.ServerConditionDone, !1))
    }
    static EmitEventsForOther(e)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnActivityDirectTrainProSetActive, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainRedDotUpdate, 0)
    }
}(exports.ActivityDirectTrainHelper = ActivityDirectTrainHelper).DirectTrainStartConditionMap = new Map;
ActivityDirectTrainHelper.IsProOpen = !1;
//# sourceMappingURL=ActivityDirectTrainHelper.js.map
