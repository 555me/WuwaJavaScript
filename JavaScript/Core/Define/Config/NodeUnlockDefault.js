"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NodeUnlockDefault = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class NodeUnlockDefault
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
    get Desc()
    {

        return this.desc()
    }
    get AccessId()
    {

        return this.accessid()
    }
    get HelpId()
    {

        return this.helpid()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsNodeUnlockDefault(t, s)
    {

        return (s || new NodeUnlockDefault).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id(t)
    {

        var s = this.J7.__offset(this.z7, 4);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    desc(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    accessid()
    {

        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    helpid()
    {

        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.NodeUnlockDefault = NodeUnlockDefault;
//# sourceMappingURL=NodeUnlockDefault.js.map
