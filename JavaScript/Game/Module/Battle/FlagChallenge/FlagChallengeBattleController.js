"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeBattleController = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager");
class FlagChallengeBattleController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return Net_1.Net.Register(21385, this.lsC), Net_1.Net.Register(29060, this._sC), Net_1.Net.Register(
                    26195, this.usC), Net_1.Net.Register(19660, this.pmC), EventSystem_1.EventSystem.Add(
                    EventDefine_1.EEventName.OnFlagChallengeStrongholdOccupied, this.dsC), EventSystem_1.EventSystem
                .Add(EventDefine_1.EEventName.OnFlagChallengeFixedRoleLevelUpdate, this.msC), !0
        }
        static OnClear() {
            return Net_1.Net.UnRegister(21385), Net_1.Net.UnRegister(29060), Net_1.Net.UnRegister(26195), Net_1.Net
                .UnRegister(19660), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                    .OnFlagChallengeStrongholdOccupied, this.dsC), EventSystem_1.EventSystem.Remove(EventDefine_1
                    .EEventName.OnFlagChallengeFixedRoleLevelUpdate, this.msC), !0
        }
        static OnLeaveLevel() {
            return ModelManager_1.ModelManager.FlagChallengeBattleModel.OnLeaveInstance(), !0
        }
        static LeaveFlagChallengeInstance() {
            ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
                .then(e => {
                    e && (ModelManager_1.ModelManager.FlagChallengeBattleModel.IsNeedShowMainView = !0,
                        ModelManager_1.ModelManager.FlagChallengeBattleModel.OnLeaveInstance())
                })
        }
        static OpenOccupiedSuccessView(e) {
            e = {
                ActivityId: ModelManager_1.ModelManager.FlagChallengeBattleModel.ActivityId,
                StrongholdId: e
            };
            UiManager_1.UiManager.OpenView("FlagChallengeOccupiedSuccessView", e)
        }
        static OpenSettleView() {
            UiManager_1.UiManager.OpenView("FlagChallengeSettleView")
        }
        static OpenPauseView() {
            UiManager_1.UiManager.OpenView("FlagChallengePauseView")
        }
    }(exports.FlagChallengeBattleController = FlagChallengeBattleController)
    .lsC = e => {
        var l, a = e.V2g,
            e = e.q2g,
            t = ModelManager_1.ModelManager.FlagChallengeBattleModel;
        a === t.LevelId && e && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97,
                "[FlagChallengeBattleController] 临时等级通知", ["Level", e.F2g], ["Exp", e.N2g]), t
            .UpdateRoleTempLevelData(e.F2g, e.N2g), a = t.GetPreTempLevel(), (e = t.GetTempLevel()) !== a) && (l = t
            .GetCalculatedLevel(), ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(t.ActivityId)
            .CheckBuffStatusChange(l + a, l + e))
    }, FlagChallengeBattleController._sC = e => {
        var l = e.V2g,
            l = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetLevelConfig(l)
            .ActivityId,
            a = ModelManager_1.ModelManager.FlagChallengeBattleModel;
        a.HandleInstNotify(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "关卡进入通知", ["活动ID", l], [
            "关卡配置ID", e.V2g
        ], ["副本ID", a.InstanceId], ["固定等级", e.H2g?.F2g], ["固定经验", e.H2g?.N2g], ["临时等级", e.j2g?.F2g], ["临时经验", e
            .j2g?.N2g
        ])
    }, FlagChallengeBattleController.usC = e => {
        var e = e.V2g,
            l = ModelManager_1.ModelManager.FlagChallengeBattleModel;
        l.HandleSettleNotify(e), FlagChallengeBattleController.OpenSettleView(), Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("FlagChallenge", 97, "关卡结算通知", ["活动ID", l.ActivityId], ["关卡配置ID", e], ["副本ID", l.InstanceId])
    }, FlagChallengeBattleController.pmC = e => {
        var l = e.V2g,
            a = ModelManager_1.ModelManager.FlagChallengeBattleModel;
        l === a.LevelId && (e = e.wnC, Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 97, "宝箱经验通知", ["关卡ID",
                l
            ], ["宝箱经验", e]), a.UpdateBoxExp(e), l = a.GetPreTotalLevel(), (e = a.GetTotalLevel()) !== l) &&
            ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(a.ActivityId)
            .CheckBuffStatusChange(l, e)
    }, FlagChallengeBattleController.dsC = e => {
        ModelManager_1.ModelManager.FlagChallengeBattleModel.IsInFlagChallengeDungeon && FlagChallengeBattleController
            .OpenOccupiedSuccessView(e)
    }, FlagChallengeBattleController.msC = (e, l, a) => {
        var t = ModelManager_1.ModelManager.FlagChallengeBattleModel;
        e === t.ActivityId && (t.UpdateRoleLevelData(l, a), l = t.GetPreTotalLevel(), (a = t.GetTotalLevel()) !== l) &&
            ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(e)
            .CheckBuffStatusChange(l, a)
    };
//# sourceMappingURL=FlagChallengeBattleController.js.map
