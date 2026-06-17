"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DirectTrainActivityData = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../../ActivityData");
class DirectTrainActivityData extends ActivityData_1.ActivityBaseData {
    PhraseEx(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainMain] PhraseEx()->", [
            "主活动数据, data:", e
        ]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityDirectTrainDataUpdate)
    }
    GetExDataRedPointShowState() {
        return ModelManager_1.ModelManager.DirectTrainModel?.HasUnReadSubActivity() ?? !1
    }
    GetExDataFinishShowState() {
        return !1
    }
}
exports.DirectTrainActivityData = DirectTrainActivityData;
//# sourceMappingURL=DirectTrainActivityData.js.map
