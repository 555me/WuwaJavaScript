"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewbieCourseV2Controller = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityNewbieCourseV2Config_1 = require("./ActivityNewbieCourseV2Config"),
    ActivityNewbieCourseV2Data_1 = require("./ActivityNewbieCourseV2Data"),
    ActivitySubViewNewbieCourseV2_1 = require("./ActivitySubViewNewbieCourseV2");
class ActivityNewbieCourseV2Controller extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.sNe = 0, this.x2e = () => {
            var e;
            0 !== this.sNe && (e = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this.sNe)) &&
                e.Type === Protocol_1.Aki.Protocol.uks.Proto_NewbieCourseV2 && EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.sNe)
        }, this.lBg = e => {
            var t;
            e.w6n === this.sNe && (t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(this
                .sNe)) && t.Type === Protocol_1.Aki.Protocol.uks.Proto_NewbieCourseV2 && (t.SetReceiveData(e
                    .Tps ?? []), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .RefreshCommonActivityRedDot, this.sNe))
        }
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerLevelChanged, this.x2e)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerLevelChanged, this.x2e)
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(27109, this.lBg)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(27109)
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_NewcomerSynesthesiaLevelMain"
    }
    OnCreateSubPageComponent(e) {
        return new ActivitySubViewNewbieCourseV2_1.ActivitySubViewNewbieCourseV2
    }
    OnCreateActivityData(e) {
        return this.sNe = e.s5n, new ActivityNewbieCourseV2Data_1.ActivityNewbieCourseV2Data
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    OnClear() {
        return !(this.sNe = 0)
    }
    RequestRewards(r, e) {
        const o = e ?? this.sNe;
        r.length <= 0 || 0 === o || (e = {
            w6n: o,
            F6n: r
        }, Net_1.Net.Call(16035, e, e => {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16961);
                else {
                    var t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(o);
                    if (t && t.Type === Protocol_1.Aki.Protocol.uks.Proto_NewbieCourseV2) {
                        for (const i of r) t.AddReceivedData(i);
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .RefreshCommonActivityRedDot, o)
                    }
                }
        }))
    }
    RequestReward(e, t) {
        this.RequestRewards([e], t)
    }
    RequestAllClaimableRewards(e) {
        e = e ?? this.sNe;
        if (0 !== e) {
            var t = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e);
            if (t && t.Type === Protocol_1.Aki.Protocol.uks.Proto_NewbieCourseV2) {
                var i = [];
                for (const r of ActivityNewbieCourseV2Config_1.activityNewbieCourseV2Config.GetConfigList(e))
                    2 === t.GetRewardState(r.TargetLevel) && i.push(r.TargetLevel);
                this.RequestRewards(i, e)
            }
        }
    }
}
exports.ActivityNewbieCourseV2Controller = ActivityNewbieCourseV2Controller;
//# sourceMappingURL=ActivityNewbieCourseV2Controller.js.map
