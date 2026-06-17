"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EmotionBubbleAnimalConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class EmotionBubbleAnimalConfig {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get MonsterBp() {
        return this.monsterbp()
    }
    get MontagePath() {
        return this.montagepath()
    }
    get EmotionName() {
        return this.emotionname()
    }
    get AttachPoint() {
        return this.attachpoint()
    }
    get Offset() {
        return GameUtils_1.GameUtils.ConvertToArray(this.offsetLength(), this.offset, this)
    }
    get Remark() {
        return this.remark()
    }
    __init(t, i) {
        return this.z7 = t, this.J7 = i, this
    }
    static getRootAsEmotionBubbleAnimalConfig(t, i) {
        return (i || new EmotionBubbleAnimalConfig)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    monsterbp(t) {
        var i = this.J7.__offset(this.z7, 6),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    montagepath(t) {
        var i = this.J7.__offset(this.z7, 8),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    emotionname(t) {
        var i = this.J7.__offset(this.z7, 10),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    attachpoint(t) {
        var i = this.J7.__offset(this.z7, 12),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
    GetOffsetAt(t) {
        return this.offset(t)
    }
    offset(t) {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    offsetLength() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    offsetArray() {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Float32Array(this.J7.bytes()
            .buffer, this.J7.bytes()
            .byteOffset + this.J7.__vector(this.z7 + t), this.J7.__vector_len(this.z7 + t)) : null
    }
    remark(t) {
        var i = this.J7.__offset(this.z7, 16),
            i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(i), i
    }
}
exports.EmotionBubbleAnimalConfig = EmotionBubbleAnimalConfig;
//# sourceMappingURL=EmotionBubbleAnimalConfig.js.map
