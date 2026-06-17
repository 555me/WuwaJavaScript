"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.OnlineMotorBroadcast = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class OnlineMotorBroadcast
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
    get BroadcastGroup()
    {

        return this.broadcastgroup()
    }
    get Speaker()
    {

        return this.speaker()
    }
    get Content()
    {

        return this.content()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsOnlineMotorBroadcast(t, s)
    {

        return (s || new OnlineMotorBroadcast).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    broadcastgroup()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    speaker(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    content(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.OnlineMotorBroadcast = OnlineMotorBroadcast;
//# sourceMappingURL=OnlineMotorBroadcast.js.map
