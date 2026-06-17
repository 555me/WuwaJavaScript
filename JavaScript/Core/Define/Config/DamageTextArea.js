"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.DamageTextArea = void 0;
class DamageTextArea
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
    get MinDeviationX()
    {

        return this.mindeviationx()
    }
    get MinDeviationY()
    {

        return this.mindeviationy()
    }
    get MaxDeviationX()
    {

        return this.maxdeviationx()
    }
    get MaxDeviationY()
    {

        return this.maxdeviationy()
    }
    __init(t, i)
    {

        return this.z7 = t;
        this.J7 = i, this
    }
    static getRootAsDamageTextArea(t, i)
    {

        return (i || new DamageTextArea).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mindeviationx()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    mindeviationy()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxdeviationx()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    maxdeviationy()
    {

        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.DamageTextArea = DamageTextArea;
//# sourceMappingURL=DamageTextArea.js.map
