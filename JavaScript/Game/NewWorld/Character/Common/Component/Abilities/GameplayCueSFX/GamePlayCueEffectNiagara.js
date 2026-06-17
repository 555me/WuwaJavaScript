"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GamePlayCueEffectNiagara = void 0;
const FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    EffectParameterNiagara_1 = require("../../../../../../Effect/EffectParameter/EffectParameterNiagara"),
    EffectSystem_1 = require("../../../../../../Effect/EffectSystem"),
    GameplayCueEffect_1 = require("./GameplayCueEffect"),
    PARAM_NAME = "VisualCount";
class GamePlayCueEffectNiagara extends GameplayCueEffect_1.GameplayCueEffect {
    OnSetMagnitude(e) {
        var a = new EffectParameterNiagara_1.EffectParameterNiagara;
        a.UserParameterFloat = [
            [FNameUtil_1.FNameUtil.GetDynamicFName(PARAM_NAME), this.ToRange(e)]
        ], EffectSystem_1.EffectSystem.SetEffectParameterNiagara(this.EffectViewHandle, a)
    }
}
exports.GamePlayCueEffectNiagara = GamePlayCueEffectNiagara;
//# sourceMappingURL=GamePlayCueEffectNiagara.js.map
