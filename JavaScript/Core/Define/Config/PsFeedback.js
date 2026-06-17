"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PsFeedback = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class PsFeedback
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
    get ActionName()
    {

        return this.actionname()
    }
    get IsAxis()
    {

        return this.isaxis()
    }
    get FeedbackPath()
    {

        return this.feedbackpath()
    }
    get ListenTag()
    {

        return this.listentag()
    }
    get Priority()
    {

        return this.priority()
    }
    __init(t, s)
    {

        return this.z7 = t;
        this.J7 = s, this
    }
    static getRootAsPsFeedback(t, s)
    {

        return (s || new PsFeedback).__init(t.readInt32(t.position()) + t.position(), t)
    }
    id(t)
    {

        var s = this.J7.__offset(this.z7, 4);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    actionname(t)
    {

        var s = this.J7.__offset(this.z7, 6);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    isaxis()
    {

        var t = this.J7.__offset(this.z7, 8);
        return !!t && !!this.J7.readInt8(this.z7 + t)
    }
    feedbackpath(t)
    {

        var s = this.J7.__offset(this.z7, 10);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    listentag(t)
    {

        var s = this.J7.__offset(this.z7, 12);
        s = s ? this.J7.__string(this.z7 + s, t) : null;
        return "string" == typeof s && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(s), s
    }
    priority()
    {

        var t = this.J7.__offset(this.z7, 14);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
}
exports.PsFeedback = PsFeedback;
//# sourceMappingURL=PsFeedback.js.map
