"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SlashAndTowerSeason = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class SlashAndTowerSeason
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
    get BattleScoreId()
    {

        return this.battlescoreid()
    }
    get BuringTideDesc()
    {

        return this.buringtidedesc()
    }
    get HotDesc()
    {

        return this.hotdesc()
    }
    get IsOpenHot()
    {

        return this.isopenhot()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsSlashAndTowerSeason(t, s)
    {

        return (s || new SlashAndTowerSeason).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    battlescoreid()
    {

        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    buringtidedesc(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    hotdesc(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    isopenhot()
    {

        var t = this.J7.__offset(this.z7, 12);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
}
exports.SlashAndTowerSeason = SlashAndTowerSeason;
//# sourceMappingURL=SlashAndTowerSeason.js.map
