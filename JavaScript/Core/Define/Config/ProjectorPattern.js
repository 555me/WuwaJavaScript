"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ProjectorPattern = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class ProjectorPattern
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get ProjectorPatternId()
    {

        return this.projectorpatternid()
    }
    get Description()
    {

        return this.description()
    }
    get ProjectedMeshPath()
    {

        return this.projectedmeshpath()
    }
    get BackgroundDecalPath()
    {

        return this.backgrounddecalpath()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsProjectorPattern(t, e)
    {

        return (e || new ProjectorPattern).__init(t.readInt32(t.position()) + t.position(), t)
    }
    projectorpatternid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    description(t)
    {

        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    projectedmeshpath(t)
    {

        var e = this.J7.__offset(this.z7, 8);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    backgrounddecalpath(t)
    {

        var e = this.J7.__offset(this.z7, 10);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.ProjectorPattern = ProjectorPattern;
//# sourceMappingURL=ProjectorPattern.js.map
