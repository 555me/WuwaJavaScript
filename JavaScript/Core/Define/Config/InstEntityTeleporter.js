"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InstEntityTeleporter = void 0;
class InstEntityTeleporter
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
    get InstId()
    {

        return this.instid()
    }
    get IsUnlockDefault()
    {

        return this.isunlockdefault()
    }
    get EntityConfigId()
    {

        return this.entityconfigid()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsInstEntityTeleporter(t, s)
    {

        return (s || new InstEntityTeleporter).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    instid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    isunlockdefault()
    {

        var t = this.J7.__offset(this.z7, 8);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    entityconfigid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.InstEntityTeleporter = InstEntityTeleporter;
//# sourceMappingURL=InstEntityTeleporter.js.map
