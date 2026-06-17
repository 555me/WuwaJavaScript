"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EmotionBubbleConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class EmotionBubbleConfig {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get EmotionName() {
        return this.emotionname()
    }
    get EmotionPath() {
        return this.emotionpath()
    }
    get EmotionDesc() {
        return this.emotiondesc()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsEmotionBubbleConfig(t, i) {
        return (i || new EmotionBubbleConfig)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    emotionname(t) {
        var i = this.J7.__offset(this.z7, 4),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    emotionpath(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    emotiondesc(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
}
exports.EmotionBubbleConfig = EmotionBubbleConfig;
//# sourceMappingURL=EmotionBubbleConfig.js.map
