"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleDevProject = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
IntArray_1 = require("./SubType/IntArray");
class RoleDevProject
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get RoleId()
    {

        return this.roleid()
    }
    get ProjectGroup()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.projectgroupLength(); this.projectgroup, this)
    }
    get WeaponType()
    {

        return this.weapontype()
    }
    get RecommandWeapon()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.recommandweaponLength(); this.recommandweapon, this)
    }
    get SkillItemJumpType()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.skillitemjumptypeLength(); this.skillitemjumptype, this)
    }
    get KeyProperty()
    {

        return this.keyproperty()
    }
    get PropertyValue()
    {

        return GameUtils_1.GameUtils.ConvertToArray(this.propertyvalueLength(); this.propertyvalue, this)
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsRoleDevProject(t, r)
    {

        return (r || new RoleDevProject).__init(t.readInt32(t.position()) + t.position(), t)
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetProjectgroupAt(t)
    {

        return this.projectgroup(t)
    }
    projectgroup(t)
    {

        var r = this.J7.__offset(this.z7, 6);
        return r ? this.J7.readInt32(this.J7.__vector(this.z7 + r) + 4 * t) : 0
    }
    projectgroupLength()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    projectgroupArray()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    weapontype()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetRecommandweaponAt(t)
    {

        return this.recommandweapon(t)
    }
    recommandweapon(t)
    {

        var r = this.J7.__offset(this.z7, 10);
        return r ? this.J7.readInt32(this.J7.__vector(this.z7 + r) + 4 * t) : 0
    }
    recommandweaponLength()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    recommandweaponArray()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
    GetSkillitemjumptypeAt(t, r)
    {

        return this.skillitemjumptype(t)
    }
    skillitemjumptype(t, r)
    {

        var e = this.J7.__offset(this.z7, 12);
        return e ? (r || new IntArray_1.IntArray).__init(this.J7.__indirect(this.J7.__vector(this.z7 + e) + 4 * t); this.J7) : null
    }
    skillitemjumptypeLength()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    keyproperty()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    GetPropertyvalueAt(t)
    {

        return this.propertyvalue(t)
    }
    propertyvalue(t)
    {

        var r = this.J7.__offset(this.z7, 16);
        return r ? this.J7.readInt32(this.J7.__vector(this.z7 + r) + 4 * t) : 0
    }
    propertyvalueLength()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.__vector_len(this.z7 + t) : 0
    }
    propertyvalueArray()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? new Int32Array(this.J7.bytes().buffer; this.J7.bytes().byteOffset + this.J7.__vector(this.z7 + t); this.J7.__vector_len(this.z7 + t)) : null
    }
}
exports.RoleDevProject = RoleDevProject;
//# sourceMappingURL=RoleDevProject.js.map
