"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorParkourController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ICommon_1 = require("../../../../../UniverseEditor/Interface/ICommon"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    BehaviorTreeUpdateDelegateProxy_1 = require("../../../GeneralLogicTree/BaseBehaviorTree/BehaviorTreeUpdateDelegateProxy"),
    GenericPromptController_1 = require("../../../GenericPrompt/GenericPromptController"),
    InstanceDungeonController_1 = require("../../../InstanceDungeon/InstanceDungeonController"),
    SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    MotorParkourActivityData_1 = require("./Data/MotorParkourActivityData"),
    MotorParkourActivitySubView_1 = require("./View/MotorParkourActivitySubView");
class MotorParkourController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.LMf = 0, this.IsNeedShowMotorParkourMainView = !1, this.PMf = new BehaviorTreeUpdateDelegateProxy_1.BehaviorTreeUpdateDelegateProxy, this.AMf = e => {
            for (const r of this.wja()) r.UpdateMotorParkourLevelList(e.hSf)
        }, this.DMf = e => {
            this.CheckInMotorParkourDungeon() && (this.UMf(e.i9u), this.PMf.AddTreeVarUpdateDelegate(ICommon_1.EMotorParkourSystemVarType.CurLap, this.xMf)), this.LMf = MathUtils_1.MathUtils.LongToNumber(e.QL_), UiManager_1.UiManager.OpenView("MotorParkourTimerView", this.LMf)
        }, this.xMf = (e, r) => {
            var t, r = MathUtils_1.MathUtils.LongToNumber(r.oTs);
            0 !== this.LMf && (t = TimeUtil_1.TimeUtil.GetServerStopTimeStamp() - this.LMf, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorParkourFinishLap, r, t))
        }, this.BMf = e => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorParkour", 71, "摩托跑酷结算通知", ["isWin", e.Mws], ["levelId", e.lSf], ["time", e.dSf]), this.LMf = 0, UiManager_1.UiManager.IsViewOpen("MotorParkourTimerView") && UiManager_1.UiManager.CloseView("MotorParkourTimerView");
            var r, t = this.CheckInMotorParkourDungeon();
            t && this.PMf.RemoveTreeVarUpdateDelegate(ICommon_1.EMotorParkourSystemVarType.CurLap, this.xMf), e.Mws && (t ? (t = ConfigManager_1.ConfigManager.MotorParkourConfig.GetMotorParkourLevelById(e.lSf).ActivityId, r = (t = this.wPu(t)).UpdateMotorParkourLevelBestRecordTime(e.lSf, MathUtils_1.MathUtils.LongToNumber(e.dSf)), t = {
                LevelData: t.GetLevelDataById(e.lSf),
                IsNewRecord: r,
                MyScoreTime: MathUtils_1.MathUtils.LongToNumber(e.dSf)
            }, UiManager_1.UiManager.IsViewOpen("MotorParkourBattleView") && UiManager_1.UiManager.CloseView("MotorParkourBattleView"), UiManager_1.UiManager.OpenView("MotorParkourSettleView", t)) : GenericPromptController_1.GenericPromptController.ShowPromptByItsType(5))
        }, this.nye = () => {
            var e, r;
            this.IsNeedShowMotorParkourMainView && this.tHu(), this.CheckInMotorParkourDungeon() && !UiManager_1.UiManager.IsViewOpen("MotorParkourBattleView") && (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), e = ConfigManager_1.ConfigManager.MotorParkourConfig.GetMotorParkourLevelByInstId(e), (r = this.wPu(e.ActivityId)) ? (r = r.GetLevelDataById(e.Id), UiManager_1.UiManager.OpenView("MotorParkourBattleView", r)) : Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 71, "摩托跑酷活动数据不存在"))
        }
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(22711, this.AMf), Net_1.Net.Register(24157, this.BMf), Net_1.Net.Register(21777, this.DMf)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(22711), Net_1.Net.UnRegister(24157), Net_1.Net.UnRegister(21777)
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye)
    }
    wja() {
        return ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_MotorParkourActivity)
    }
    wPu(e) {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(e)
    }
    OnOpenView(e) {
        throw new Error("Method not implemented.")
    }
    OnGetActivityResource(e) {
        return "UiItem_MotoParkourActivityMain"
    }
    OnCreateSubPageComponent(e) {
        return new MotorParkourActivitySubView_1.MotorParkourActivitySubView
    }
    OnCreateActivityData(e) {
        return new MotorParkourActivityData_1.MotorParkourActivityData
    }
    OnGetIsOpeningActivityRelativeView() {
        for (const e of ["MotorParkourMainView", "MotorParkourRewardView"])
            if (UiManager_1.UiManager.IsViewOpen(e)) return !0;
        return !1
    }
    async OnOpenSubView(e) {
        var r = this.wja();
        return 0 === r.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 71, "摩托跑酷活动数据不存在"), Promise.resolve(!1)) : (r = r[0]) && "MotorParkourMainView" === e ? !!await UiManager_1.UiManager.OpenViewAsync("MotorParkourMainView", r) : Promise.resolve(!1)
    }
    UMf(e) {
        var r, t, o = new Map;
        for ([r, t] of Object.entries(e)) o.set(r, t);
        this.PMf.SetBehaviorTreeVarRelation(o)
    }
    RequestTaskReward(e) {
        var r = ConfigManager_1.ConfigManager.MotorParkourConfig.GetMotorParkourLevelById(e).ActivityId,
            r = this.wPu(r).GetLevelDataById(e).GetCanReceiveRewardIndex(),
            t = new Protocol_1.Aki.Protocol.iSf;
        t.lSf = e, t.cSf = r, Net_1.Net.Call(26963, t, e => {
            e && e.fMs !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.fMs, 25716)
        })
    }
    EnterMotorParkourDungeonDirectly(e) {
        e = {
            lSf: e
        };
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.mSf = e, InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(0, [], 0, 0)
    }
    CheckInMotorParkourDungeon() {
        var e;
        return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), 43 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)?.InstSubType)
    }
    LeaveInstanceDungeon() {
        this.CheckInMotorParkourDungeon() && ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
    }
    tHu() {
        var e = this.wja();
        if (0 === e.length) Log_1.Log.CheckError() && Log_1.Log.Error("MotorParkour", 71, "摩托跑酷活动数据不存在");
        else {
            const r = e[0];
            e = new SplashScreenTask_1.SplashScreenTask(0, 1, () => {
                UiManager_1.UiManager.OpenView("MotorParkourMainView", r)
            });
            ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(e)
        }
    }
}
exports.MotorParkourController = MotorParkourController;
//# sourceMappingURL=MotorParkourController.js.map