"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedNameMonster = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class RedNameMonster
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
    get PlayId()
    {
        return this.playid()
    }
    get MarkId()
    {
        return this.markid()
    }
    get AreaId()
    {
        return this.areaid()
    }
    get TeleporterId()
    {
        return this.teleporterid()
    }
    get RecommendWeight()
    {
        return this.recommendweight()
    }
    get NpcMapHead()
    {
        return this.npcmaphead()
    }
    get IconPath()
    {
        return this.iconpath()
    }
    get FirstDropId()
    {
        return this.firstdropid()
    }
    get Name()
    {
        return this.name()
    }
    get Desc01()
    {
        return this.desc01()
    }
    get Desc02()
    {
        return this.desc02()
    }
    get Desc03()
    {
        return this.desc03()
    }
    get PlayerBuffName()
    {
        return this.playerbuffname()
    }
    get PlayerBuffDesc()
    {
        return this.playerbuffdesc()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsRedNameMonster(t, s)
    {
        return (s || new RedNameMonster).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    playid()
    {
        var t = this.J7.__offset(this.z7, 6);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    markid()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    areaid()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    teleporterid()
    {
        var t = this.J7.__offset(this.z7, 12);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    recommendweight()
    {
        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    npcmaphead(t)
    {
        var s = this.J7.__offset(this.z7, 16);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    iconpath(t)
    {
        var s = this.J7.__offset(this.z7, 18);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    firstdropid()
    {
        var t = this.J7.__offset(this.z7, 20);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    name(t)
    {
        var s = this.J7.__offset(this.z7, 22);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc01(t)
    {
        var s = this.J7.__offset(this.z7, 24);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc02(t)
    {
        var s = this.J7.__offset(this.z7, 26);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc03(t)
    {
        var s = this.J7.__offset(this.z7, 28);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    playerbuffname(t)
    {
        var s = this.J7.__offset(this.z7, 30);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    playerbuffdesc(t)
    {
        var s = this.J7.__offset(this.z7, 32);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.RedNameMonster = RedNameMonster;
//# sourceMappingURL=RedNameMonster.js.map
