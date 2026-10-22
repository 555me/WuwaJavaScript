"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoController = exports.stepTextIdList = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../GlobalData");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
InstanceDungeonController_1 = require("../../../InstanceDungeon/InstanceDungeonController");
LogReportController_1 = require("../../../LogReport/LogReportController");
LogReportDefine_1 = require("../../../LogReport/LogReportDefine");
SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask");
LguiUtil_1 = require("../../../Util/LguiUtil");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
FightPhotoActivityData_1 = require("./Data/FightPhotoActivityData");
FightPhotoActivitySubView_1 = require("./View/FightPhotoActivitySubView");
MAX_STEP_NUM = (exports.stepTextIdList = ["PhotographicTipMainText_01", "PhotographicTipMainText_02", "PhotographicTipMainText_03"], 3);
class FightPhotoController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.SPd = void 0;
        this.QQd = 0;
        this.U7v = 0;
        this.x7v = 0;
        this.k1v = void 0;
        this.MPd = e =>
        {
            this.SPd.UpdateTaskData(e.kLd)
        };
        this.EPd = e =>
        {
            this.SPd.UpdateLevelData(e.GLd, !1)
        };
        this.JDe = () =>
        {
            var e;
            this.SPd && this.CheckInFightPhotoDungeon() && (UiManager_1.UiManager.OpenView("FightPhotoFocusView"), (e = this.KQd()) < MAX_STEP_NUM) && this.QQd < e && (this.QQd = e; this.ShowFightPhotoTips(exports.stepTextIdList[e]))
        };
        this.nye = () =>
        {
            this.SPd && this.SPd.IsNeedShowFightPhotoMainView && this.tHu();
            this.CheckInFightPhotoDungeon() && (this.U7v = Date.now(); this.x7v = 0, UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.ForceNoPerBoneMotionBlur 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "fx.Niagara.FixScaleZeroProblem 1"), ModelManager_1.ModelManager.FightPhotoModel.InitDefaultSetupOption(); this.k1v && (ActorSystem_1.ActorSystem.Put("FightPhotoController.OnWorldDone"; this.k1v); this.k1v = void 0); this.k1v = ActorSystem_1.ActorSystem.Get(UE.BP_CameraShot_C.StaticClass(), new UE.TransformDouble))
        };
        this.g3e = e =>
        {
            var t;
            this.SPd && e.has(this.SPd.Id) && this.CheckInFightPhotoDungeon() && (e = () =>
            {
                this.LeaveInstanceDungeon()
            }, (t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(393)).FunctionMap.set(1, e), t.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t))
        }
    }
    GetCameraShotActor()
    {
        return this.k1v
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(17633; this.MPd), Net_1.Net.Register(18787; this.EPd)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(17633), Net_1.Net.UnRegister(18787)
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ActiveBattleView; this.JDe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose; this.g3e)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView; this.JDe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose; this.g3e)
    }
    OnOpenView(e)
    {
        throw new Error("Method not implemented.")
    }
    OnGetActivityResource(e)
    {
        return "UiItem_ActivityBattlePhoto"
    }
    OnCreateSubPageComponent(e)
    {
        return new FightPhotoActivitySubView_1.FightPhotoActivitySubView
    }
    OnCreateActivityData(e)
    {
        var t = new FightPhotoActivityData_1.FightPhotoActivityData;
        return this.SPd = t
    }
    OnGetIsOpeningActivityRelativeView()
    {
        for (const e of ["FightPhotoMainView", "FightPhotoRewardView"])
            if (UiManager_1.UiManager.IsViewOpen(e)) return !0;
        return !1
    }
    OnShowActivityFirstUnlockView(e)
    {
        UiManager_1.UiManager.OpenView("FightPhotoUnlockTipView")
    }
    async OnOpenSubView(e)
    {
        var t = this.GetActivityData();
        return t && "FightPhotoMainView" === e ? !!await UiManager_1.UiManager.OpenViewAsync("FightPhotoMainView", t) : Promise.resolve(!1)
    }
    GetActivityData()
    {
        return this.SPd || Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 72, "战斗拍照活动数据为空");
        this.SPd
    }
    async EnterFightPhotoDungeonDirectly(e, t, o, r)
    {
        this.LeaveInstanceDungeon(!1);
        e = {
            w6n: e,
            gG_: t
        };
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.NLd = e;
        e = await InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(o, r, 0, 0);
        e ? this.GetActivityData().SetCurrentLevelId(t) : ModelManager_1.ModelManager.LoadingModel.ClearSpecifiedLoadingConfig()
    }
    RequestTaskReward(e)
    {
        const t = this.GetActivityData();
        var o = new Protocol_1.Aki.Protocol.LLd;
        o.FLd = e;
        o.w6n = t.Id, Net_1.Net.Call(24443, o; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20913) : t.UpdateTaskRewardStatus(e.kLd))
        })
    }
    RequestInstanceSettle()
    {
        var e = new Protocol_1.Aki.Protocol.ALd;
        Net_1.Net.Call(15995, e; e =>
        {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26567)
        })
    }
    CheckInFightPhotoDungeon()
    {
        var e;
        return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(); 42 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)?.InstSubType)
    }
    LeaveInstanceDungeon(e = !0)
    {
        this.CheckInFightPhotoDungeon() && (0 < this.U7v && (this.B7v(); this.U7v = 0), ModelManager_1.ModelManager.PhotographModel.SetPhotographTimeDilation(1), AudioSystem_1.AudioSystem.SetState("game_sys_fightphoto", "none"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.ForceNoPerBoneMotionBlur 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "fx.Niagara.FixScaleZeroProblem 0"), ControllerHolder_1.ControllerHolder.PhotographController.ClearAllSavedFightPhotos(); this.k1v && (ActorSystem_1.ActorSystem.Put("FightPhotoController.LeaveInstanceDungeon"; this.k1v); this.k1v = void 0), e && (this.SPd && !this.SPd.CheckIfClose() && (this.SPd.IsNeedShowFightPhotoMainView = !0), ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()); this.QQd = 0)
    }
    AddColorAdjustDuration(e)
    {
        0 < e && (this.x7v += e)
    }
    B7v()
    {
        var e = this.GetActivityData()?.GetCurrentLevelData();
        if (e)
        {
            var t = new LogReportDefine_1.FightPhotoDurationLogEvent;
            o = (t.i_total_duration = Math.floor((Date.now() - this.U7v) / 1e3); t.i_add_time = Math.floor(this.x7v / 1e3); e.GetRoleIdList());
            t.o_team_character = [...o];
            const r = e.TrialRoleList;
            t.o_team_suit = o.map(e =>
            {
                var t = new LogReportDefine_1.FightPhotoTeamSkinData;
                return t.skin_id = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinIdByRoleId(e);
                t.is_trial = r.includes(e) ? 1 : 0, t
            });
            t.i_result = ControllerHolder_1.ControllerHolder.PhotographController.GetSavedFightPhotos().length;
            t.i_inst_id = e.InstanceId;
            t.i_inst_diff = e.IsDifficulty ? 1 : 0;
            t.s_trace_id = ModelManager_1.ModelManager.CreatureModel.GetSceneTraceId().toString(), LogReportController_1.LogReportController.LogReport(t)
        }
    }
    tHu()
    {
        var e = new SplashScreenTask_1.SplashScreenTask(0, 1, () =>
        {
            UiManager_1.UiManager.OpenView("FightPhotoMainView"; this.SPd)
        });
        ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(e)
    }
    KQd()
    {
        return ControllerHolder_1.ControllerHolder.PhotographController.GetSavedFightPhotos().length
    }
    ShowFightPhotoTips(e)
    {
        exports.stepTextIdList.includes(e) && !UiManager_1.UiManager.IsViewShow("BattleView") || (e = new LguiUtil_1.TableTextArgNew(e), ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByItsType(36, e))
    }
}
exports.FightPhotoController = FightPhotoController;
//# sourceMappingURL=FightPhotoController.js.map
