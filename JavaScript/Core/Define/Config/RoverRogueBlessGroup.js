"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverRogueBlessGroup = void 0;
class RoverRogueBlessGroup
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
    get BlessRoleId()
    {
        return this.blessroleid()
    }
    __init(s, t)
    {
        return this.z7 = s;
        this.J7 = t, this
    }
    static getRootAsRoverRogueBlessGroup(s, t)
    {
        return (t || new RoverRogueBlessGroup).__init(s.readInt32(s.position()) + s.position(), s)
    }
    id()
    {
        var s = this.J7.__offset(this.z7, 4);
        return s ? this.J7.readInt32(this.z7 + s) : 0
    }
    blessroleid()
    {
        var s = this.J7.__offset(this.z7, 6);
        return s ? this.J7.readInt32(this.z7 + s) : 2
    }
}
exports.RoverRogueBlessGroup = RoverRogueBlessGroup;
//# sourceMappingURL=RoverRogueBlessGroup.js.map
