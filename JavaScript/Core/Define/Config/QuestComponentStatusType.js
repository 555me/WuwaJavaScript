"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestComponentStatusType = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class QuestComponentStatusType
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
    get StatusIcon()
    {
        return this.statusicon()
    }
    get StatusPrefab()
    {
        return this.statusprefab()
    }
    __init(t, s)
    {
        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsQuestComponentStatusType(t, s)
    {
        return (s || new QuestComponentStatusType).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    statusicon(t)
    {
        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    statusprefab(t)
    {
        var s = this.J7.__offset(this.z7, 8);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
}
exports.QuestComponentStatusType = QuestComponentStatusType;
//# sourceMappingURL=QuestComponentStatusType.js.map
