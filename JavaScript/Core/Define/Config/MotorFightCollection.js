"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorFightCollection = void 0;
class MotorFightCollection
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
    get CollectionId()
    {

        return this.collectionid()
    }
    get GroupId()
    {

        return this.groupid()
    }
    get ConditionId()
    {

        return this.conditionid()
    }
    get Weight()
    {

        return this.weight()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsMotorFightCollection(t, i)
    {

        return (i || new MotorFightCollection).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    collectionid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    groupid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    conditionid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weight()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.MotorFightCollection = MotorFightCollection;
//# sourceMappingURL=MotorFightCollection.js.map
