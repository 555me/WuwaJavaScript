"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewTowerSeasonSAward = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class NewTowerSeasonSAward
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
    get SeasonId()
    {
        return this.seasonid()
    }
    get Index()
    {
        return this.index()
    }
    get Score()
    {
        return this.score()
    }
    get DropId()
    {
        return this.dropid()
    }
    get MotorPreviewId()
    {
        return this.motorpreviewid()
    }
    get WeaponPreviewId()
    {
        return this.weaponpreviewid()
    }
    get PreviewIcon()
    {
        return this.previewicon()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsNewTowerSeasonSAward(t, e)
    {
        return (e || new NewTowerSeasonSAward).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    seasonid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    index()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    score()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    dropid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    motorpreviewid()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    weaponpreviewid()
    {
        var t = this.J7.__offset(this.z7, 16);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    previewicon(t)
    {
        var e = this.J7.__offset(this.z7, 18);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.NewTowerSeasonSAward = NewTowerSeasonSAward;
//# sourceMappingURL=NewTowerSeasonSAward.js.map
