"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyChallengeController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
class WeeklyChallengeController extends UiControllerBase_1.UiControllerBase {
        static OnInit() {
            return !0
        }
        static OnRegisterNetEvent() {
            Net_1.Net.Register(20903, WeeklyChallengeController.ICp)
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(20903)
        }
        static OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone, WeeklyChallengeController
                .xkt)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone,
                WeeklyChallengeController.xkt)
        }
        static async RequestWeeklyFrameworkInfo() {
            var e;
            return !!ModelManager_1.ModelManager.FunctionModel.IsOpen(10155) && (e = Protocol_1.Aki.Protocol.Lfp
                    .create(), !!(e = await Net_1.Net.CallAsync(25913, e))) && e.Q4n === Protocol_1.Aki.Protocol.Q4n
                .KRs && (ModelManager_1.ModelManager.WeeklyChallengeModel.RefreshData(e.Ufp), !0)
        }
        static RequestWeeklyFrameworkScoreReward(r) {
            var e = Protocol_1.Aki.Protocol.Pfp.create();
            e.B6n = r, Net_1.Net.Call(29040, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24088) : ModelManager_1
                    .ModelManager.WeeklyChallengeModel.OnScoreTasksClaimed(r))
            })
        }
    }(exports.WeeklyChallengeController = WeeklyChallengeController)
    .xkt = () => {
        ModelManager_1.ModelManager.WeeklyChallengeModel.InitGoalData(), WeeklyChallengeController
            .RequestWeeklyFrameworkInfo()
    }, WeeklyChallengeController.ICp = e => {
        ModelManager_1.ModelManager.WeeklyChallengeModel.RefreshData(e.Ufp)
    };
//# sourceMappingURL=WeeklyChallengeController.js.map
