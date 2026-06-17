"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.Artemis = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class Artemis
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
    get ActivityId()
    {

        return this.activityid()
    }
    get UnlockDay()
    {

        return this.unlockday()
    }
    get OpenDay()
    {

        return this.openday()
    }
    get DropId()
    {

        return this.dropid()
    }
    get PreSignId()
    {

        return this.presignid()
    }
    get ChatIds()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.chatidsLength(); this.chatids, this)
    }
    get QteId()
    {

        return this.qteid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsArtemis(t, i)
    {

        return (i || new Artemis).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    activityid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    unlockday()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    openday()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    presignid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetChatidsAt(t)
    {

        return this.chatids(t)
    }
    chatids(t)
    {

        var i = this.J7.__offset(this.z7, 16);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    chatidsLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    chatidsArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    qteid()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.Artemis = Artemis;
//# sourceMappingURL=Artemis.js.map
