"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBatchConfig = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class TrapDefenseBatchConfig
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
    get SpawnMonsters()
    {

        return this.spawnmonsters()
    }
    get Splines()
    {

        return this.splines()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsTrapDefenseBatchConfig(t, s)
    {

        return (s || new TrapDefenseBatchConfig).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    spawnmonsters(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    splines(t)
    {

        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.TrapDefenseBatchConfig = TrapDefenseBatchConfig;
//# sourceMappingURL=TrapDefenseBatchConfig.js.map
