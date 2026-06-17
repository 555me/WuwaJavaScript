"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityDirectTrainController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    SplashScreenController_1 = require("../../../SplashScreen/SplashScreenController"),
    SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityDirectTrainData_1 = require("./ActivityDirectTrainData"),
    ActivityDirectTrainDefine_1 = require("./ActivityDirectTrainDefine"),
    ActivityDirectTrainHelper_1 = require("./ActivityDirectTrainHelper"),
    ActivityDirectTrainSubView_1 = require("./ActivityDirectTrainSubView");
class ActivityDirectTrainController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.AFe = (e, i) => {
            if (e === Protocol_1.Aki.Protocol.uks.Proto_ThroughTrain)
                for (const t of i) ModelManager_1.ModelManager.DirectTrainModel?.RefreshSubActivityCache(t)
        }, this.nye = () => {
            let e = void 0;
            ModelManager_1.ModelManager.FunctionModel.IsOpen(10053) ? this.zca() : UiManager_1.UiManager
                .IsViewOpen("DirectTrainProView") || (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "ActivityDirectTrain", 95, "尝试开启直通车 (OnWorldDone)"), e = ActivityDirectTrainHelper_1
                    .ActivityDirectTrainHelper.TryOpenPro()), e ? e.finally(() => {
                    this.dzf()
                }) : this.dzf()
        }, this.itt = e => {
            var i;
            ModelManager_1.ModelManager.FunctionModel.IsOpen(10053) ? void 0 !== (i = ModelManager_1
                    .ModelManager.ActivityModel.GetActivityById(e)) && i.Type === Protocol_1.Aki.Protocol
                .uks.Proto_ThroughTrain && i.Id === e && (i = i?.IsUnLock(), this.hU_.set(
                        ActivityDirectTrainDefine_1.EDirectTrainStartCondition.ActivityOpen, i), Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 64, "OnActivityUpdate", [
                        "activityId", e
                    ], ["ready", i], ["showing Activity", ModelManager_1.ModelManager.ActivityModel
                        .HaveShowingActivity()
                    ]), i) && this.zca(!0) : Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "ActivityDirectTrain", 64, "直通车收到刷新活动协议时，活动功能还没有开启")
        }, this.lU_ = e => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 64,
                    "OnThroughTrainForceRemindNotify", ["activityId", e.w6n]), ModelManager_1.ModelManager
                .ActivityDirectTrainModel.SetServerRemindActivityId(e.w6n)
        }, this.KB1 = e => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 64,
                    "OnDirectTrainPreOpenCloseNotify", ["notify", e]), ControllerHolder_1.ControllerHolder
                .SplashScreenController.FinishCurTask(5), UiManager_1.UiManager.IsViewOpen(
                    "DirectTrainProView") && UiManager_1.UiManager.CloseView("DirectTrainProView"),
                ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.IsProOpen = !1,
                ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.EmitEventsForOther(!1)
        }, this.XB1 = e => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 64, "OnDirectTrainInfoNotify",
                    ["notify", e]), e.XU1 && 0 !== e.XU1.s5n && (ActivityDirectTrainHelper_1
                    .ActivityDirectTrainHelper.IsProOpen = !0, ActivityDirectTrainHelper_1
                    .ActivityDirectTrainHelper.EmitEventsForOther(!0), !LocalStorage_1.LocalStorage
                    .GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.IsDirectTrainProOpened)) &&
                ModelManager_1.ModelManager.GameModeModel.WorldDoneAndLoadingClosed && (Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 64,
                        "OnDirectTrainInfoNotify，游戏流程进行中尝试开启界面", ["notify", e]), ActivityDirectTrainHelper_1
                    .ActivityDirectTrainHelper.TryOpenPro(!1))
        }
    }
    OnGetIsOpeningActivityRelativeView() {
        throw new Error("Method not implemented.")
    }
    OnInit() {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 63, "[剧情直通车]初始化剧情直通车活动"), !0
    }
    OnClear() {
        return !0
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.itt), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnReceiveActivityData, this.AFe), Net_1.Net.Register(17631, this.lU_),
            Net_1.Net.Register(28420, this.KB1), Net_1.Net.Register(24776, this.XB1)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.itt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnReceiveActivityData, this.AFe), Net_1.Net.UnRegister(
                17631), Net_1.Net.UnRegister(28420), Net_1.Net.UnRegister(24776)
    }
    OnOpenView(e) {}
    OnCreateActivityData(e) {
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[剧情直通车]创建活动数据->", ["id", e
            .s5n
        ]), new ActivityDirectTrainData_1.ActivityDirectTrainData
    }
    OnCreateSubPageComponent(e) {
        return new ActivityDirectTrainSubView_1.ActivityDirectTrainSubView
    }
    OnGetActivityResource(e) {
        return ModelManager_1.ModelManager.ActivityDirectTrainModel.GetPrefabResource(e.Id)
    }
    get hU_() {
        return ActivityDirectTrainHelper_1.ActivityDirectTrainHelper.DirectTrainStartConditionMap
    }
    dzf() {
        ModelManager_1.ModelManager.ActivityDirectTrainModel.HasInitData() || ActivityDirectTrainHelper_1
            .ActivityDirectTrainHelper.RequestDirectTrainInfoBeforeActivityOpen()
            .then(e => {
                ModelManager_1.ModelManager.ActivityDirectTrainModel.LoadDataFromInfoProto(e)
            })
    }
    zca(t = !1) {
        if (PublicUtil_1.PublicUtil.GetIsSilentLogin()) Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "ActivityDirectTrain", 95, "[直通车活动][SplashScreen]CheckIsStart->静默模式不展示");
        else {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 63, "[直通车活动]CheckIsStart->");
            const a = ModelManager_1.ModelManager.ActivityDirectTrainModel.GetDirectTrainServerRemindId();
            var r;
            0 !== a && (r = ConfigManager_1.ConfigManager.ActivityDirectTrainConfig
                .GetDirectTrainActivityConfById(a)) && r.IsForceRemind && (Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("ActivityDirectTrain", 95, "[直通车活动]CheckIsStart->服务器下发了需要强制提醒的活动Id", ["id", a]),
                this.hU_.set(ActivityDirectTrainDefine_1.EDirectTrainStartCondition.ServerConditionDone, !0)
                );
            let e = !0,
                i = void 0;
            for (const o in ActivityDirectTrainDefine_1.EDirectTrainStartCondition) {
                var n = Number(o);
                if (!isNaN(n))
                    if (!(this.hU_.get(n) ?? !1)) {
                        e = !1, i = ActivityDirectTrainDefine_1.EDirectTrainStartCondition[n];
                        break
                    }
            }
            e ? ModelManager_1.ModelManager.ActivityDirectTrainModel.AlreadyStartView ? Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
                    "[直通车活动][SplashScreen]CheckIsStart->已经展示过") : 0 !== a ? (r = new SplashScreenTask_1
                    .SplashScreenTask(3, 0, () => {
                        var e = ModelManager_1.ModelManager.DirectTrainModel?.BuildSubActivityViewModel(a);
                        e ? UiManager_1.UiManager.OpenView("DirectTrainDetailView", e) : (Log_1.Log
                            .CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
                                "[直通车活动][SplashScreen]未找到子活动VM，丢弃本次splash", ["severRemindId", a]),
                            SplashScreenController_1.SplashScreenController.FinishCurTask(3))
                    }), SplashScreenController_1.SplashScreenController.PushSplashScreenTask(r, t), Log_1.Log
                    .CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 64,
                        "[SplashScreen]CheckIsStart--PushSplashScreenTask", ["activityId", a])) : Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
                    "[直通车活动][SplashScreen]CheckIsStart->没有remindId") : Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("ActivityDirectTrain", 63, "[直通车活动][SplashScreen]CheckIsStart->", ["未满足启动的条件", i])
        }
    }
}
exports.ActivityDirectTrainController = ActivityDirectTrainController;
//# sourceMappingURL=ActivityDirectTrainController.js.map
