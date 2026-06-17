"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RecommendPack = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RecommendPack
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get Id()
    {

        return this.id()
    }
    get FinishQuest()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.finishquestLength(); this.finishquest, this)
    }
    get UnfinishQuest()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.unfinishquestLength(); this.unfinishquest, this)
    }
    get Source()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.sourceLength(); this.source, this)
    }
    get Video()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.videoLength(); this.video, this)
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRecommendPack(t, s)
    {

        return (s || new RecommendPack).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetFinishquestAt(t)
    {

        return this.finishquest(t)
    }
    finishquest(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    finishquestLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    finishquestArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetUnfinishquestAt(t)
    {

        return this.unfinishquest(t)
    }
    unfinishquest(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    unfinishquestLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    unfinishquestArray()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSourceAt(t)
    {

        return this.source(t)
    }
    source(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    sourceLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    sourceArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetVideoAt(t)
    {

        return this.video(t)
    }
    video(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        return s ? this.J7.readInt32(this.J7.__vector(this.z7 + s) + 4 * t) : 0
    }
    videoLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    videoArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RecommendPack = RecommendPack;
//# sourceMappingURL=RecommendPack.js.map
