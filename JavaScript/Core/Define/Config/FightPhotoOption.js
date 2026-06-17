"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FightPhotoOption = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FightPhotoOption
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
    get Name()
    {

        return this.name()
    }
    get Picture()
    {

        return this.picture()
    }
    get FilterIndex()
    {

        return this.filterindex()
    }
    get FilterParamX()
    {

        return this.filterparamx()
    }
    get FilterParamY()
    {

        return this.filterparamy()
    }
    get FilterIntensity()
    {

        return this.filterintensity()
    }
    get DtTableId()
    {

        return this.dttableid()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsFightPhotoOption(t, i)
    {

        return (i || new FightPhotoOption).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {

        var i = this.J7.__offset(this.z7, 6);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    picture(t)
    {

        var i = this.J7.__offset(this.z7, 8);
        i = i ? this.J7.__string(this.z7 + i, t) : null;
        return "string" == typeof i && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(i), i
    }
    filterindex()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    filterparamx()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readFloat32(this.z7 + t) : .5
    }
    filterparamy()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readFloat32(this.z7 + t) : .5
    }
    filterintensity()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readFloat32(this.z7 + t) : 1
    }
    dttableid()
    {

        var t = this.J7.__offset(this.z7, 18);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.FightPhotoOption = FightPhotoOption;
//# sourceMappingURL=FightPhotoOption.js.map
