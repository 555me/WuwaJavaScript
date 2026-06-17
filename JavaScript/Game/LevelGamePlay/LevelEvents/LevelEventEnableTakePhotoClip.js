"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventEnableTakePhotoClip = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventEnableTakePhotoClip extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, a) {
        1 === a.Type && a.SequencePath && (e.Enable ? ModelManager_1.ModelManager.PhotographModel
            .SequenceInValidSectionSet.add(a.SequencePath) : ModelManager_1.ModelManager.PhotographModel
            .SequenceInValidSectionSet.delete(a.SequencePath), Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
            "LevelPlay", 26, "[LevelEventEnableTakePhotoClip] 设置序列有效性", ["SequencePath", a.SequencePath], [
                "Enable", e.Enable
            ])
    }
}
exports.LevelEventEnableTakePhotoClip = LevelEventEnableTakePhotoClip;
//# sourceMappingURL=LevelEventEnableTakePhotoClip.js.map
