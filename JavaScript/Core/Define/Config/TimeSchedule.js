"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TimeSchedule = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TimeSchedule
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
    get TimeScheduleTag()
    {
        return this.timescheduletag()
    }
    get StartTime()
    {
        return this.starttime()
    }
    get EndTime()
    {
        return this.endtime()
    }
    get Position()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.positionLength(); this.position, this)
    }
    get Rotation()
    {
        return GameUtils_1.GameUtils.ConvertToArray(this.rotationLength(); this.rotation, this)
    }
    get BehaviorTree()
    {
        return this.behaviortree()
    }
    get SplineEntityUid()
    {
        return this.splineentityuid()
    }
    get CommonBtOverride()
    {
        return this.commonbtoverride()
    }
    __init(t, i)
    {
        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsTimeSchedule(t, i)
    {
        return (i || new TimeSchedule).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    timescheduletag(t)
    {
        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    starttime(t)
    {
        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    endtime(t)
    {
        var i = this.J7.__offset(this.z7, 10);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    GetPositionAt(t)
    {
        return this.position(t)
    }
    position(t)
    {
        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    positionLength()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    positionArray()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetRotationAt(t)
    {
        return this.rotation(t)
    }
    rotation(t)
    {
        var i = this.J7.__offset(this.z7, 14);
        return i ? this.J7.readFloat32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    rotationLength()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    rotationArray()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? new Float32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    behaviortree()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    splineentityuid(t)
    {
        var i = this.J7.__offset(this.z7, 18);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    commonbtoverride(t)
    {
        var i = this.J7.__offset(this.z7, 20);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
}
exports.TimeSchedule = TimeSchedule;
//# sourceMappingURL=TimeSchedule.js.map
