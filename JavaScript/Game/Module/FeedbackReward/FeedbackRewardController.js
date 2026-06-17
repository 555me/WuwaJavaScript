"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FeedbackRewardController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiControllerBase_1 = require("../../Ui/Base/UiControllerBase"),
    UiManager_1 = require("../../Ui/UiManager"),
    SplashScreenController_1 = require("../SplashScreen/SplashScreenController"),
    SplashScreenTask_1 = require("../SplashScreen/SplashScreenTask");
class FeedbackRewardController extends UiControllerBase_1.UiControllerBase {
    static OnRegisterNetEvent() {
        Net_1.Net.Register(29729, this.a0g)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(29729)
    }
    static OnAddEvents() {
        super.OnAddEvents(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLoadingNetDataDone,
            FeedbackRewardController.xkt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone,
            FeedbackRewardController.$5e)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLoadingNetDataDone, FeedbackRewardController
            .xkt), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone,
            FeedbackRewardController.$5e), super.OnRemoveEvents()
    }
    static async GivebackInfoRequest() {
        var e = new Protocol_1.Aki.Protocol.ACg,
            e = await Net_1.Net.CallAsync(18676, e);
        this.h0g(e)
    }
    static async GivebackRewardRequest() {
        var e, r = ModelManager_1.ModelManager.FeedbackRewardModel.GetCanClaimRewardIds();
        r.length <= 0 || ((e = new Protocol_1.Aki.Protocol.UCg)
            .RBg = r, r = await Net_1.Net.CallAsync(27190, e), this.l0g(r))
    }
}
exports.FeedbackRewardController = FeedbackRewardController, (_a = FeedbackRewardController)
    .xkt = () => {
        _a.GivebackInfoRequest()
    }, FeedbackRewardController.bGC = !1, FeedbackRewardController.$5e = () => {
        _a.Gjp()
    }, FeedbackRewardController.Gjp = (e = !1) => {
        var r;
        _a.bGC || ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (r = ModelManager_1
            .ModelManager.FeedbackRewardModel.GetCanClaimRewardIds()) && 0 < r.length && (r = new SplashScreenTask_1
            .SplashScreenTask(7, 0, () => {
                _a.bGC = !0, UiManager_1.UiManager.OpenView("FeedbackRewardStartView")
            }), SplashScreenController_1.SplashScreenController.PushSplashScreenTask(r, e))
    }, FeedbackRewardController.h0g = e => {}, FeedbackRewardController.l0g = e => {}, FeedbackRewardController.a0g =
    e => {
        e = e.qCg;
        e && (ModelManager_1.ModelManager.FeedbackRewardModel.CurrentPointCount = e.Yma, ModelManager_1.ModelManager
            .FeedbackRewardModel.CurrentLoginDayCount = e.kCg, ModelManager_1.ModelManager.FeedbackRewardModel
            .RefreshFeedBackRewardMapState(e.H91), ModelManager_1.ModelManager.FeedbackRewardModel
            .RefreshFeedBackTask(e.vlu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .FeedbackRewardRefresh), _a.Gjp(!0))
    };
//# sourceMappingURL=FeedbackRewardController.js.map
