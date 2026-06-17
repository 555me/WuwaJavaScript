"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventCloseWalkingOverlayMontage = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    PlayMontageUtils_1 = require("../../NewWorld/Character/Npc/Logics/PlayMontageUtils"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelEventCloseWalkingOverlayMontage extends LevelGeneralBase_1.LevelEventBase {
    ExecuteNew(e, a) {
        var l = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.EntityId);
        l?.Entity && (l = PlayMontageUtils_1.PlayMontageUtils.EntityIsPlayingMontage(l.Entity.Id)) && (
                PlayMontageUtils_1.PlayMontageUtils.ClearAndEndMontage(l), Log_1.Log.CheckDebug()) && Log_1.Log
            .Debug("LevelEvent", 42, "[OverlayMontage] 结束播放", ["PbDataId", e.EntityId], ["Uid", l]), this
            .FinishExecute(!0)
    }
}
exports.LevelEventCloseWalkingOverlayMontage = LevelEventCloseWalkingOverlayMontage;
//# sourceMappingURL=LevelEventCloseWalkingOverlayMontage.js.map
