"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LineCrossActivityController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    LineCrossActivityData_1 = require("./LineCrossActivityData"),
    LineCrossSubView_1 = require("./LineCrossSubView");
class LineCrossActivityController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.yid = e => {
            const n = new Array,
                i = new Array;
            e.mps.forEach(e => {
                var r = ConfigManager_1.ConfigManager.LineCrossConfig.GetLineCrossChallengeById(e
                        .e8n),
                    t = this.wPu(r.ActivityId);
                t && (t.OnChallengeDataUpdate(e), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.RefreshLineCrossChallengeRedDot, e.e8n)), i.includes(r
                    .GroupId) || i.push(r.GroupId), n.includes(r.ActivityId) || n.push(r.ActivityId)
            }), n.forEach(e => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                    e)
            }), i.forEach(e => {
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshLineCrossGroupRedDot,
                    e)
            })
        }
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_ActivityCrossline"
    }
    OnCreateSubPageComponent(e) {
        return new LineCrossSubView_1.LineCrossSubView
    }
    OnCreateActivityData(e) {
        return new LineCrossActivityData_1.LineCrossActivityData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(20045, this.yid)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(20045)
    }
    wPu(e) {
        if (ModelManager_1.ModelManager.ActivityModel.GetActivityById(e)) return ModelManager_1.ModelManager
            .ActivityModel.GetActivityById(e)
    }
    RequestStartChallenge(e, r) {
        var t = new Protocol_1.Aki.Protocol.yed;
        t.s5n = r, ModelManager_1.ModelManager.LineCrossModel.CurrentChallengeFinishState = ModelManager_1
            .ModelManager.LineCrossModel.GetChallengeFinishState(e, r), Net_1.Net.Call(26979, t, e => {
                e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25030)
            })
    }
    async OpenLineCrossActivityView() {
        let e = void 0;
        for (const t of ModelManager_1.ModelManager.ActivityModel.GetAllActivityMap()
                .values())
            if (t.Type === Protocol_1.Aki.Protocol.uks.Proto_LineCross) {
                var r = t;
                e = r;
                break
            } return !!e && !!await UiManager_1.UiManager.OpenViewAsync("LineCrossEntranceView", e)
    }
    async OnOpenSubView(e) {
        return "LineCrossEntranceView" === e && await this.OpenLineCrossActivityView(), Promise.resolve(!1)
    }
}
exports.LineCrossActivityController = LineCrossActivityController;
//# sourceMappingURL=LineCrossActivityController.js.map
