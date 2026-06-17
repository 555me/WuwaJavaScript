"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhoneInputTime = void 0;
class PhoneInputTime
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
    get StartChatNum()
    {

        return this.startchatnum()
    }
    get EndChatNum()
    {

        return this.endchatnum()
    }
    get DelayTime()
    {

        return this.delaytime()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsPhoneInputTime(t, e)
    {

        return (e || new PhoneInputTime).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    startchatnum()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    endchatnum()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    delaytime()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PhoneInputTime = PhoneInputTime;
//# sourceMappingURL=PhoneInputTime.js.map
