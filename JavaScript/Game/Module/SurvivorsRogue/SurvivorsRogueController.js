"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    SplashScreenTask_1 = require("../SplashScreen/SplashScreenTask"),
    SurvivorsActivityDefine_1 = require("./Activity/SurvivorsActivityDefine");
class SurvivorsRogueController extends UiControllerBase_1.UiControllerBase {
    static OnInit() {
        return !0
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(20216, this.Jwd), Net_1.Net.Register(21834, this.Zwd), Net_1.Net.Register(20573, this
                .eLd), Net_1.Net.Register(15893, this.tLd), Net_1.Net.Register(17462, this.iLd), Net_1.Net
            .Register(24751, this.vxd), Net_1.Net.Register(21964, this.tim)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(20216), Net_1.Net.UnRegister(21834), Net_1.Net.UnRegister(20573), Net_1.Net
            .UnRegister(15893), Net_1.Net.UnRegister(17462), Net_1.Net.UnRegister(24751), Net_1.Net.UnRegister(
                21964)
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnInstanceChange, this.jUc)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnInstanceChange, this.jUc)
    }
    static OnAddOpenViewCheckFunction() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("SurvivorsTabMainView", SurvivorsRogueController.Hdf,
            "SurvivorsRogueController.CanOpenSurvivorsTabMainView")
    }
    static OnRemoveOpenViewCheckFunction() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("SurvivorsTabMainView", SurvivorsRogueController.Hdf)
    }
    static tHu() {
        var e = new SplashScreenTask_1.SplashScreenTask(0, 1, () => {
            UiManager_1.UiManager.OpenView("SurvivorsRogueMainView")
        });
        ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(e)
    }
    static RequestEnterStep(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 79, "RequestEnterStep", ["StepType", e]);
        var r = new Protocol_1.Aki.Protocol.AAd;
        "Prepare" === e ? r.xAd = new Protocol_1.Aki.Protocol.kAd : "End" === e && (r.UAd = new Protocol_1.Aki
            .Protocol.BAd), Net_1.Net.Call(21153, r, e => {
            e && e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 29599)
        })
    }
    static RequestCommandOperation(e, r, o) {
        var t = new Protocol_1.Aki.Protocol.bTd;
        t.w5n = e, t.iZu = r, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 37,
            "[SurvivorsRogue] RequestCommandOperation", ["CommandId", e], ["IncId", r]), Net_1.Net.Call(
            27779, t, e => {
                e ? e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 24222), o?.(!1)) : o?.(!0) : o?.(!
                    1)
            })
    }
    static RequestDataLock(e, r, o, t) {
        var n = new Protocol_1.Aki.Protocol.wTd;
        n.w5n = e, n.Y5n = o, n.VB1 = r, Net_1.Net.Call(17967, n, e => {
            e ? e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 28192), t?.(!1)) : t?.(!0) : t?.(!
                1)
        })
    }
    static RequestEnterInst(e, r, o, t, n) {
        var a, i = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsLevel(e);
        i && (a = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(r)) && (n = {
                NId: n,
                gG_: e,
                VId: t,
                zys: o,
                Q6n: r
            }, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.jId = n,
            ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(i.InstId, [
                a.TrialRoleId
            ]))
    }
    static RequestInstSettle(r) {
        var e = new Protocol_1.Aki.Protocol._bd;
        Net_1.Net.Call(23111, e, e => {
            e ? e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 17805), EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.SurvivorsInstSettle, !1)) : (r && e.KTd && (
                        UiManager_1.UiManager.OpenView("SurvivorsRogueSettleExternalView", e.KTd),
                        ModelManager_1.ModelManager.SurvivorsRogueModel.SelectLevelInfo = void 0),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SurvivorsInstSettle, !0)) :
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SurvivorsInstSettle, !1)
        })
    }
    static async RequestWeaponInfoUpdate() {
        var e = new Protocol_1.Aki.Protocol.hDd,
            r = await Net_1.Net.CallAsync(15968, e);
        if (r) {
            e = r.IDd;
            for (const n of Object.keys(e)) {
                var o = Number.parseInt(n),
                    t = r.IDd[n];
                ModelManager_1.ModelManager.SurvivorsRogueModel.GainData.WeaponGainMap.get(o)
                    ?.SetWeaponKillCount(t)
            }
        }
    }
    static async RequestLastFile() {
        var e = new SurvivorsActivityDefine_1.SurvivorsLevelInfo,
            r = new Protocol_1.Aki.Protocol.QBd,
            r = await Net_1.Net.CallAsync(24980, r);
        return r && (r = r.ekd) && (e.LevelId = r.gG_, e.RoleId = r.Q6n, e.IsEndless = r.VId, e.IsSaveFile =
            0 !== r.gG_, e.Batch = r.AEs, e.MaxBatch = r.QNd), e
    }
    static RequestEnterInstByLevelInfo() {
        var e, r = ModelManager_1.ModelManager.SurvivorsRogueModel.SelectLevelInfo;
        r && (e = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(r.RoleId)) && this
            .RequestEnterInst(r.LevelId, r.RoleId, e.InitWeapon, r.IsEndless, r.IsSaveFile)
    }
    static CheckInSurvivorsRogueInstance() {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager
                .InstanceDungeonConfig.GetConfig(e))) || 41 !== e.InstSubType)
    }
    static OpenLeaveInstanceView() {
        var e = {
            IsExternal: !1,
            Batch: ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.GetBatch(),
            MaxBatch: ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData.GetMaxBatch()
        };
        UiManager_1.UiManager.OpenView("SurvivorsRogueExitView", e)
    }
    static LeaveRogueInstance() {
        ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
            .then(e => {
                e && ModelManager_1.ModelManager.SurvivorsRogueModel.ClearGlobal()
            })
    }
    static OpenRogueHelp() {
        var e = ModelManager_1.ModelManager.SurvivorsRogueModel.GetRogueActivityConfig()
            ?.HelpId;
        void 0 !== e && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
    }
    static OpenEnterInstConfirm() {
        var e;
        ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData.NotTipsEnterInst ? this
            .RequestEnterInstByLevelInfo() : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(378))
                .FunctionMap.set(1, () => {}), e.FunctionMap.set(2, () => {
                    this.RequestEnterInstByLevelInfo()
                }), e.HasToggle = !0, e.ToggleTextKey = "SurvivorsRoleConfirmationDialog_PrompText", e
                .SetToggleFunction(e => {
                    ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData.NotTipsEnterInst = e
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
    }
    static async TryOpenWeaponUnlockView() {
        var e = ModelManager_1.ModelManager.SurvivorsRogueModel.ActivityData;
        return !!e && !((e = e.GetAllNeedPopupWeaponId())
            .length <= 0 || (await UiManager_1.UiManager.OpenViewAsync("SurvivorsWeaponUnlockView", e), 0))
    }
}
exports.SurvivorsRogueController = SurvivorsRogueController, (_a = SurvivorsRogueController)
    .Hdf = (e, r) => {
        var o = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.KscPlayerEntity;
        return !!o && !!o.GetSkillComp()
            ?.AttrSet_?.Attrs_
    }, SurvivorsRogueController.Jwd = e => {
        ModelManager_1.ModelManager.SurvivorsRogueModel.CurLevelId = e.gG_, ModelManager_1.ModelManager
            .SurvivorsRogueModel.InitComboEnhanceCfg(e.Ktm), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue",
                79, "OnSurvivorsInstGlobalDataNotify", ["CurLevelId", ModelManager_1.ModelManager.SurvivorsRogueModel
                    .CurLevelId
                ], ["CurWaveNum", ModelManager_1.ModelManager.SurvivorsRogueModel.CurWaveNum]), ModelManager_1
            .ModelManager.SurvivorsRogueModel.GainData.InitGain(e.YTd, e.yDd, e.EDd), ModelManager_1.ModelManager
            .SurvivorsRogueModel.InitCommandQueue();
        var r = ModelManager_1.ModelManager.SurvivorsRogueModel.CommandQueue;
        r.SetForegroundIncId(e.JTd), r.InitCommands(e.ZTd)
    }, SurvivorsRogueController.vxd = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 79, "OnSurvivorsVarRecordNotify", ["CurLevelId",
                ModelManager_1.ModelManager.SurvivorsRogueModel.CurLevelId
            ], ["CurWaveNum", ModelManager_1.ModelManager.SurvivorsRogueModel.CurWaveNum]), ModelManager_1.ModelManager
            .SurvivorsRogueModel.BattleData.SetBehaviorTreeVar(e.i9u)
    }, SurvivorsRogueController.Zwd = e => {
        var r = ModelManager_1.ModelManager.SurvivorsRogueModel.GainData;
        for (const o of e.gIc) r.AddGain(o);
        for (const t of e.CIc) r.UpdateGain(t);
        for (const n of e.pIc) r.RemoveGain(n)
    }, SurvivorsRogueController.eLd = e => {
        var r = ModelManager_1.ModelManager.SurvivorsRogueModel.CommandQueue;
        if (r) {
            r.SetForegroundIncId(e.JTd);
            for (const o of e.gIc) r.AddCommand(o);
            for (const t of e.CIc) r.UpdateCommand(t);
            for (const n of e.pIc) r.RemoveCommand(n);
            r.StartForegroundCommand()
        }
    }, SurvivorsRogueController.tLd = e => {
        var r = ModelManager_1.ModelManager.SurvivorsRogueModel.CommandQueue;
        r && (r.SetForegroundIncId(e.JTd), r.StartForegroundCommand())
    }, SurvivorsRogueController.iLd = e => {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SurvivorsRogue", 79, "OnSurvivorsStepUpdateNotify", ["kAd", e.xAd], [
                "_wd", e._wd
            ], ["sJu", e.sJu], ["CurWaveNum", ModelManager_1.ModelManager.SurvivorsRogueModel.CurWaveNum]), e.xAd ?
            ModelManager_1.ModelManager.SurvivorsRogueModel.WaveTipsState = 1 : e._wd ? ModelManager_1.ModelManager
            .SurvivorsRogueModel.WaveTipsState = 2 : e.UAd && (ModelManager_1.ModelManager.SurvivorsRogueModel
                .WaveTipsState = 3)
    }, SurvivorsRogueController.tim = e => {
        ModelManager_1.ModelManager.SurvivorsRogueModel.InitComboEnhanceCfg(e.Ktm)
    }, SurvivorsRogueController.nye = () => {
        var e;
        ModelManager_1.ModelManager.SurvivorsRogueModel.NeedOpenActivityMainView && _a.tHu(), _a
            .CheckInSurvivorsRogueInstance() && (e = ModelManager_1.ModelManager.SurvivorsRogueModel.CommandQueue) && e
            .StartForegroundCommand()
    }, SurvivorsRogueController.jUc = (e, r) => {
        r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(r);
        r && 41 === r.InstSubType ? ControllerHolder_1.ControllerHolder.SkillButtonUiController.AddEventInterface(
                ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData) : ControllerHolder_1.ControllerHolder
            .SkillButtonUiController.RemoveEventInterface(ModelManager_1.ModelManager.SurvivorsRogueModel.BattleData)
    };
//# sourceMappingURL=SurvivorsRogueController.js.map
