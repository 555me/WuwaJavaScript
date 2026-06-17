"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ArtemisChat = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ArtemisChat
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
    get LockChatContent()
    {

        return this.lockchatcontent()
    }
    get LockChatTexture()
    {

        return this.lockchattexture()
    }
    get ChatContent()
    {

        return this.chatcontent()
    }
    get ChatTexture()
    {

        return this.chattexture()
    }
    get IsLeft()
    {

        return this.isleft()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsArtemisChat(t, s)
    {

        return (s || new ArtemisChat).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    lockchatcontent(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    lockchattexture(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    chatcontent(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    chattexture(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    isleft()
    {

        var t = this.J7.__offset(this.z7, 14);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.ArtemisChat = ArtemisChat;
//# sourceMappingURL=ArtemisChat.js.map
