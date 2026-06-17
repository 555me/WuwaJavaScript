"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonH5Model = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../../../Core/Framework/ModelBase"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class CommonH5Model extends ModelBase_1.ModelBase {
    GetActivityData() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetActivitiesByType(Protocol_1.Aki.Protocol.uks
            .Proto_H5View);
        if (0 < e.length) return e[0]
    }
    OnActivityDataNotify(e) {
        var t = this.GetActivityData();
        t && (t.ChangeServerRedDotState(e.fks.qKc), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, t.Id))
    }
    GetRedDotState() {
        var e = this.GetActivityData();
        return !!e && e.RedPointShowState
    }
    SaveClickRedDotState() {
        var e = this.GetActivityData();
        e && e.SaveClickRedDotState()
    }
}
exports.CommonH5Model = CommonH5Model;
//# sourceMappingURL=CommonH5Model.js.map
