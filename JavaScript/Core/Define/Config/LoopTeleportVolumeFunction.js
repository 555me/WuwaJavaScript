"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LoopTeleportVolumeFunction = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class LoopTeleportVolumeFunction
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
    get VolumeId()
    {
        return this.volumeid()
    }
    get Desc()
    {
        return this.desc()
    }
    get Conditions()
    {
        return this.conditions()
    }
    get Actions()
    {
        return this.actions()
    }
    get ClientLogic()
    {
        return this.clientlogic()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsLoopTeleportVolumeFunction(t, i)
    {
        return (i || new LoopTeleportVolumeFunction).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    volumeid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    desc(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    conditions(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    actions(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    clientlogic(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.LoopTeleportVolumeFunction = LoopTeleportVolumeFunction;
//# sourceMappingURL=LoopTeleportVolumeFunction.js.map
