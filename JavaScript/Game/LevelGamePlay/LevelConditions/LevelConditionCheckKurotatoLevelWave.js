"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckKurotatoLevelWave = void 0;
const ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckKurotatoLevelWave extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, a) {
        var r, l;
        return !(!e.LimitParams || (r = e.LimitParams.get("LevelId"), e = e.LimitParams.get("Wave"), !r) || !
            e || (l = ModelManager_1.ModelManager.KurotatoModel)
            .GetCurLevelId() !== parseInt(r) || l.CurWaveNum !== parseInt(e))
    }
}
exports.LevelConditionCheckKurotatoLevelWave = LevelConditionCheckKurotatoLevelWave;
//# sourceMappingURL=LevelConditionCheckKurotatoLevelWave.js.map
