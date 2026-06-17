"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EmotionBubbleMonsterConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class EmotionBubbleMonsterConfig {
    constructor() {
        this.J7 = null, this.z7 = 0
    }
    get Id() {
        return this.id()
    }
    get MonsterBp() {
        return this.monsterbp()
    }
    get ActionTag() {
        return this.actiontag()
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
    __init(t, s) {
        return this.z7 = t, this.J7 = s, this
    }
    static getRootAsEmotionBubbleMonsterConfig(t, s) {
        return (s || new EmotionBubbleMonsterConfig)
            .__init(t.readInt32(t.position()) + t.position(), t)
    }
    id() {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    monsterbp(t) {
        var s = this.J7.__offset(this.z7, 6),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    actiontag(t) {
        var s = this.J7.__offset(this.z7, 8),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    emotionname(t) {
        var s = this.J7.__offset(this.z7, 10),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    attachpoint(t) {
        var s = this.J7.__offset(this.z7, 12),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
    GetOffsetAt(t) {
        return this.offset(t)
    }
    offset(t) {
        var s = this.J7.__offset(this.z7, 14);
        return s ? this.J7.readFloat32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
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
        var s = this.J7.__offset(this.z7, 16),
            s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils
            .InternalizedString(s), s
    }
}
exports.EmotionBubbleMonsterConfig = EmotionBubbleMonsterConfig;
//# sourceMappingURL=EmotionBubbleMonsterConfig.js.map
