"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.VehicleTeam = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
Vector_1 = require("./SubType/Vector");
class VehicleTeam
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
    get TemplateList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.templatelistLength(); this.templatelist, this)
    }
    get PositionList()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.positionlistLength(); this.positionlist, this)
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsVehicleTeam(t, i)
    {

        return (i || new VehicleTeam).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetTemplatelistAt(t)
    {

        return this.templatelist(t)
    }
    templatelist(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        return i ? this.J7.readInt32(this.J7.__vector(this.z7 + i) + 4 * t) : 0
    }
    templatelistLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    templatelistArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetPositionlistAt(t, i)
    {

        return this.positionlist(t)
    }
    positionlist(t, i)
    {

        var s = this.J7.__offset(this.z7, 8);
        return s ? (i || new Vector_1.Vector).__init(this.J7.__indirect(this.J7.__vector(this.z7 + s) + 4 * t); this.J7) : null
    }
    positionlistLength()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
}
exports.VehicleTeam = VehicleTeam;
//# sourceMappingURL=VehicleTeam.js.map
