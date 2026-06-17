"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisAchievement = void 0;
class TetrisAchievement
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
    get Condition()
    {

        return this.condition()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsTetrisAchievement(t, e)
    {

        return (e || new TetrisAchievement).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    condition()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.TetrisAchievement = TetrisAchievement;
//# sourceMappingURL=TetrisAchievement.js.map
