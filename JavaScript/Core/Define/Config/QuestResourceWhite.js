"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.QuestResourceWhite = void 0;
class QuestResourceWhite
{

    constructor()
    {

        this.J7 = null;
        this.z7 = 0
    }
    get QuestId()
    {

        return this.questid()
    }
    __init(t, e)
    {

        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsQuestResourceWhite(t, e)
    {

        return (e || new QuestResourceWhite).__init(t.readInt32(t.position()) + t.position(), t)
    }
    questid()
    {

        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.QuestResourceWhite = QuestResourceWhite;
//# sourceMappingURL=QuestResourceWhite.js.map
