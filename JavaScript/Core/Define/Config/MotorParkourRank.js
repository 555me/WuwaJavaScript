"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorParkourRank = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class MotorParkourRank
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
    get SpriteNum()
    {

        return this.spritenum()
    }
    get SpriteBg()
    {

        return this.spritebg()
    }
    __init(t, r)
    {

        return this.z7 = t;
        this.J7 = r, this
    }
    static getRootAsMotorParkourRank(t, r)
    {

        return (r || new MotorParkourRank).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    spritenum(t)
    {

        var r = this.J7.__offset(this.z7, 6);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
    spritebg(t)
    {

        var r = this.J7.__offset(this.z7, 8);
        r = r ? this.J7.__string(this.z7 + r, t) : null;
        return "string" == typeof r && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(r), r
    }
}
exports.MotorParkourRank = MotorParkourRank;
//# sourceMappingURL=MotorParkourRank.js.map
