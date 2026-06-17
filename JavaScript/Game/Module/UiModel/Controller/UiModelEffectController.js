"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiModelEffectController = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    EffectSystem_1 = require("../../../Effect/EffectSystem");
class UiModelEffectController extends ControllerBase_1.ControllerBase {
        static SetEffectAdditionTimeScaleEnable(e, t) {
            e ? this.yLm.add(t) : this.yLm.delete(t);
            var o = 0 < this.yLm.size;
            EffectSystem_1.EffectSystem.SetAdditionTimeScaleEnable(19, o), Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("UiModel", 43, "[UiModelSystem] 设置特效时间缩放是否生效: ", ["bEnable", e], ["modelId", t], [
                    "allEnable", o
                ])
        }
    }(exports.UiModelEffectController = UiModelEffectController)
    .yLm = new Set;
//# sourceMappingURL=UiModelEffectController.js.map
