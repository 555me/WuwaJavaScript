"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoController = exports.stepTextIdList = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../../../GlobalData"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonController_1 = require("../../../InstanceDungeon/InstanceDungeonController"),
    SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    FightPhotoActivityData_1 = require("./Data/FightPhotoActivityData"),
    FightPhotoActivitySubView_1 = require("./View/FightPhotoActivitySubView"),
    MAX_STEP_NUM = (exports.stepTextIdList = ["PhotographicTipMainText_01", "PhotographicTipMainText_02",
        "PhotographicTipMainText_03"
    ], 3);
class FightPhotoController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.SPd = void 0, this.QQd = 0, this.MPd = e => {
            this.SPd.UpdateTaskData(e.kLd)
        }, this.EPd = e => {
            this.SPd.UpdateLevelData(e.GLd, !1)
        }, this.JDe = () => {
            var e;
            this.SPd && this.CheckInFightPhotoDungeon() && (UiManager_1.UiManager.OpenView(
                    "FightPhotoFocusView"), ControllerHolder_1.ControllerHolder.FilterSettingController
                .SetDefaultFilterSetting(), (e = this.KQd()) < MAX_STEP_NUM) && this.QQd < e && (this
                .QQd = e, this.ShowFightPhotoTips(exports.stepTextIdList[e]))
        }, this.nye = () => {
            this.SPd && this.SPd.IsNeedShowFightPhotoMainView && this.tHu(), this
            .CheckInFightPhotoDungeon() && (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                        .GlobalData.World, "r.ForceNoPerBoneMotionBlur 1"), UE.KismetSystemLibrary
                    .ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                        "fx.Niagara.FixScaleZeroProblem 1"), ModelManager_1.ModelManager.FightPhotoModel
                    .InitDefaultSetupOption())
        }, this.g3e = e => {
            var t;
            this.SPd && e.has(this.SPd.Id) && this.CheckInFightPhotoDungeon() && (e = () => {
                    this.LeaveInstanceDungeon()
                }, (t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(393))
                .FunctionMap.set(1, e), t.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder
                .ConfirmBoxController.ShowConfirmBoxNew(t))
        }
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(17737, this.MPd), Net_1.Net.Register(22380, this.EPd)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(17737), Net_1.Net.UnRegister(22380)
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.ActiveBattleView, this.JDe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.ActiveBattleView, this.JDe), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnOpenView(e) {
        throw new Error("Method not implemented.")
    }
    OnGetActivityResource(e) {
        return "UiItem_ActivityBattlePhoto"
    }
    OnCreateSubPageComponent(e) {
        return new FightPhotoActivitySubView_1.FightPhotoActivitySubView
    }
    OnCreateActivityData(e) {
        var t = new FightPhotoActivityData_1.FightPhotoActivityData;
        return this.SPd = t
    }
    OnGetIsOpeningActivityRelativeView() {
        for (const e of ["FightPhotoMainView", "FightPhotoRewardView"])
            if (UiManager_1.UiManager.IsViewOpen(e)) return !0;
        return !1
    }
    OnShowActivityFirstUnlockView(e) {
        UiManager_1.UiManager.OpenView("FightPhotoUnlockTipView")
    }
    async OnOpenSubView(e) {
        var t = this.GetActivityData();
        return t && "FightPhotoMainView" === e ? !!await UiManager_1.UiManager.OpenViewAsync(
            "FightPhotoMainView", t) : Promise.resolve(!1)
    }
    GetActivityData() {
        return this.SPd || Log_1.Log.CheckError() && Log_1.Log.Error("FightPhotograph", 71, "战斗拍照活动数据为空"), this
            .SPd
    }
    async EnterFightPhotoDungeonDirectly(e, t, o, r) {
        e = {
                w6n: e,
                gG_: t
            }, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.NLd = e, e =
            await InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(o, r, 0, 0);
        e ? this.GetActivityData()
            .SetCurrentLevelId(t) : ModelManager_1.ModelManager.LoadingModel.ClearSpecifiedLoadingConfig()
    }
    RequestTaskReward(e) {
        const t = this.GetActivityData();
        var o = new Protocol_1.Aki.Protocol.LLd;
        o.FLd = e, o.w6n = t.Id, Net_1.Net.Call(23811, o, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20391) : t.UpdateTaskRewardStatus(e
                    .kLd))
        })
    }
    RequestInstanceSettle() {
        var e = new Protocol_1.Aki.Protocol.ALd;
        Net_1.Net.Call(20610, e, e => {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21480)
        })
    }
    CheckInFightPhotoDungeon() {
        var e;
        return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), 42 === ConfigManager_1.ConfigManager
            .InstanceDungeonConfig.GetConfig(e)
            ?.InstSubType)
    }
    LeaveInstanceDungeon() {
        this.CheckInFightPhotoDungeon() && (ModelManager_1.ModelManager.PhotographModel
            .SetPhotographTimeDilation(1), AudioSystem_1.AudioSystem.SetState("game_sys_fightphoto",
            "none"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World,
                "r.ForceNoPerBoneMotionBlur 0"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                .GlobalData.World, "fx.Niagara.FixScaleZeroProblem 0"), this.SPd && !this.SPd
        .CheckIfClose() && (this.SPd.IsNeedShowFightPhotoMainView = !0), ControllerHolder_1.ControllerHolder
            .PhotographController.ClearAllSavedFightPhotos(), ControllerHolder_1.ControllerHolder
            .InstanceDungeonEntranceController.LeaveInstanceDungeonRequest(), this.QQd = 0)
    }
    async EnterNextLevel(e) {
        var t = this.GetActivityData();
        t && (e = t.GetLevelDataById(e)) && e.IsUnLock && this.CheckInFightPhotoDungeon() && (ModelManager_1
            .ModelManager.PhotographModel.SetPhotographTimeDilation(1), AudioSystem_1.AudioSystem.SetState(
                "game_sys_fightphoto", "none"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1
                .GlobalData.World, "r.ForceNoPerBoneMotionBlur 0"), UE.KismetSystemLibrary
            .ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "fx.Niagara.FixScaleZeroProblem 0"),
            ControllerHolder_1.ControllerHolder.PhotographController.ClearAllSavedFightPhotos(), this.QQd =
            0, await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
            .LeaveInstanceDungeonRequest()) && (ModelManager_1.ModelManager.LoadingModel
            .SetSpecifiedLoadingConfigId(e.LoadingId), await this.EnterFightPhotoDungeonDirectly(t.Id, e
                .LevelId, e.InstanceId, e.GetRoleIdList()))
    }
    tHu() {
        var e = new SplashScreenTask_1.SplashScreenTask(0, 1, () => {
            UiManager_1.UiManager.OpenView("FightPhotoMainView", this.SPd)
        });
        ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(e)
    }
    KQd() {
        return ControllerHolder_1.ControllerHolder.PhotographController.GetSavedFightPhotos()
            .length
    }
    ShowFightPhotoTips(e) {
        exports.stepTextIdList.includes(e) && !UiManager_1.UiManager.IsViewShow("BattleView") || (e =
            new LguiUtil_1.TableTextArgNew(e), ControllerHolder_1.ControllerHolder.GenericPromptController
            .ShowPromptByItsType(36, e))
    }
}
exports.FightPhotoController = FightPhotoController;
//# sourceMappingURL=FightPhotoController.js.map
