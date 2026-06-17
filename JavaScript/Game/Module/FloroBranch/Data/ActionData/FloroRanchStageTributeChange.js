"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchStageTributeChange = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    FloroRanchDebugLogUtil_1 = require("../../FloroRanchDebugLogUtil"),
    FloroRanchActionBase_1 = require("./FloroRanchActionBase");
class FloroRanchStageTributeChange extends FloroRanchActionBase_1.FloroRanchActionDataBase {
    constructor(e) {
        super(e), this.Fre = void 0, this.Fre = e.rr0
    }
    async OnExecute() {
        var e = Number(MathUtils_1.MathUtils.LongToBigInt(this.Fre.ir0));
        return ModelManager_1.ModelManager.FloroRanchGamePlayModel.SetStageTarget(e), FloroRanchDebugLogUtil_1
            .FloroRanchDebugLogUtil.LogStageTributeChangeActionInfo(e), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnFloroRanchStageInfoRefresh), Promise.resolve()
    }
}
exports.FloroRanchStageTributeChange = FloroRanchStageTributeChange;
//# sourceMappingURL=FloroRanchStageTributeChange.js.map
