"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ImmersiveMouse = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ImmersiveMouse
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get ViewName()
    {

        return this.viewname()
    }
    get AutoHideTime()
    {

        return this.autohidetime()
    }
    get DeadZone()
    {

        return this.deadzone()
    }
    __init(e, t)
    {

        return this.z7 = e;
        this.J7 = t, this
    }
    static getRootAsImmersiveMouse(e, t)
    {

        return (t || new ImmersiveMouse).__init(e.readInt32(e.position()) + e.position(), e)
    }
    viewname(e)
    {

        var t = this.J7.__offset(this.z7, 4);
        t = t ? this.J7.__string(this.z7 + t, e) : null;
        return "string" == typeof t && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(t), t
    }
    autohidetime()
    {

        var e = this.J7.__offset(this.z7, 6);
        return e ? this.J7.readInt32(this.z7 + e) : 3e3
    }
    deadzone()
    {

        var e = this.J7.__offset(this.z7, 8);
        return e ? this.J7.readFloat32(this.z7 + e) : .1
    }
}
exports.ImmersiveMouse = ImmersiveMouse;
//# sourceMappingURL=ImmersiveMouse.js.map
