"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseSpecialCellType = void 0;
class TrapDefenseSpecialCellType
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
    get TemplateId()
    {

        return this.templateid()
    }
    __init(e, t)
    {

        return this.z7 = e;
        this.J7 = t, this
    }
    static getRootAsTrapDefenseSpecialCellType(e, t)
    {

        return (t || new TrapDefenseSpecialCellType).__init(e.readInt32(e.position()) + e.position(), e)
    }
    id()
    {

        var e = this.J7.__offset(this.z7, 4);
        return e ? this.J7.readInt32(this.z7 + e) : 0
    }
    templateid()
    {

        var e = this.J7.__offset(this.z7, 6);
        return e ? this.J7.readInt32(this.z7 + e) : 0
    }
}
exports.TrapDefenseSpecialCellType = TrapDefenseSpecialCellType;
//# sourceMappingURL=TrapDefenseSpecialCellType.js.map
