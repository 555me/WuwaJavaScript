"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevItemJumpGroup = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RoleDevItemJumpGroup
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get ItemId()
    {

        return this.itemid()
    }
    get ItemType()
    {

        return this.itemtype()
    }
    get DetectionType()
    {

        return this.detectiontype()
    }
    get DetectionID()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.detectionidLength(); this.detectionid, this)
    }
    get JumpGroup()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.jumpgroupLength(); this.jumpgroup, this)
    }
    get SpecialJumpGroup()
    {

        return this.specialjumpgroup()
    }
    get SynthesisValue()
    {

        return this.synthesisvalue()
    }
    get SubGroup()
    {

        return this.subgroup()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsRoleDevItemJumpGroup(t, i)
    {

        return (i || new RoleDevItemJumpGroup).__init(t.readInt32(t.position()) + t.position(), t)
    }
    itemid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    itemtype()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    detectiontype()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetDetectionidAt(t)
    {

        return this.detectionid(t)
    }
    detectionid(t)
    {

        var i = this.J7.__offset(this.z7, 10);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    detectionidLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    detectionidArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetJumpgroupAt(t)
    {

        return this.jumpgroup(t)
    }
    jumpgroup(t)
    {

        var i = this.J7.__offset(this.z7, 12);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    jumpgroupLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    jumpgroupArray()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    specialjumpgroup()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    synthesisvalue()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    subgroup()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.RoleDevItemJumpGroup = RoleDevItemJumpGroup;
//# sourceMappingURL=RoleDevItemJumpGroup.js.map
