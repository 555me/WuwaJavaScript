"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LifePointDrawActivityController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    LifePointDrawActivityData_1 = require("./LifePointDrawActivityData"),
    LifePointSubView_1 = require("./LifePointSubView");
class LifePointDrawActivityController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.RPu = e => {
            const i = new Array,
                n = new Array;
            e.mps.forEach(e => {
                var t = ConfigManager_1.ConfigManager.LifePointDrawConfig.GetLifePointChallengeById(
                        e.e8n),
                    r = this.wPu(t.ActivityId);
                r && (r.OnLifePointChallengeDataUpdate(e), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.RefreshLifePointDrawChallengeRedDot, e.e8n)), n
                    .includes(t.GroupId) || n.push(t.GroupId), i.includes(t.ActivityId) || i.push(t
                        .ActivityId)
            }), i.forEach(e => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                    e)
            }), n.forEach(e => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RefreshLifePointDrawGroupRedDot, e)
            })
        }
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_ActivityColorfulMain"
    }
    OnCreateSubPageComponent(e) {
        return new LifePointSubView_1.LifePointSubView
    }
    OnCreateActivityData(e) {
        return new LifePointDrawActivityData_1.LifePointDrawActivityData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(28600, this.RPu)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(28600)
    }
    wPu(e) {
        if (ModelManager_1.ModelManager.ActivityModel.GetActivityById(e)) return ModelManager_1.ModelManager
            .ActivityModel.GetActivityById(e)
    }
    RequestStartChallenge(e, t) {
        var r = new Protocol_1.Aki.Protocol.eAu;
        r.s5n = t, ModelManager_1.ModelManager.LifePointDrawModel.CurrentChallengeFinishState = ModelManager_1
            .ModelManager.LifePointDrawModel.GetChallengeFinishState(e, t), Net_1.Net.Call(26082, r, e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21303)
            })
    }
    async OpenLifePointDrawActivityView() {
        let e = void 0;
        for (const r of ModelManager_1.ModelManager.ActivityModel.GetAllActivityMap()
                .values())
            if (r.Type === Protocol_1.Aki.Protocol.uks.iAu) {
                var t = r;
                e = t;
                break
            } return !!e && !!await UiManager_1.UiManager.OpenViewAsync("LifePointDrawEntranceView", e)
    }
}
exports.LifePointDrawActivityController = LifePointDrawActivityController;
//# sourceMappingURL=LifePointDrawActivityController.js.map
