"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GachaRoleDevelopIns = void 0;
class GachaRoleDevelopIns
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
    get RoleId()
    {

        return this.roleid()
    }
    get AdventureGuide()
    {

        return this.adventureguide()
    }
    get DungeonDetection()
    {

        return this.dungeondetection()
    }
    get Type()
    {

        return this.type()
    }
    get DungeonEntranceId()
    {

        return this.dungeonentranceid()
    }
    get LevelPlayParam()
    {

        return this.levelplayparam()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsGachaRoleDevelopIns(t, e)
    {

        return (e || new GachaRoleDevelopIns).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    roleid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    adventureguide()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dungeondetection()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    type()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dungeonentranceid()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    levelplayparam()
    {

        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 36
    }
}
exports.GachaRoleDevelopIns = GachaRoleDevelopIns;
//# sourceMappingURL=GachaRoleDevelopIns.js.map
