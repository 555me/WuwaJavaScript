"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FunPlaySharpComment = void 0;
const GameUtils_1 = require("../../../Game/GameUtils");
class FunPlaySharpComment
{
    constructor()
    {
        this.J7 = null;
        this.z7 = 0
    }
    get CommentId()
    {
        return this.commentid()
    }
    get VarName()
    {
        return this.varname()
    }
    get VarState()
    {
        return this.varstate()
    }
    get VarPriority()
    {
        return this.varpriority()
    }
    get PhotoPath()
    {
        return this.photopath()
    }
    get RoleHeadPath()
    {
        return this.roleheadpath()
    }
    get RoleName()
    {
        return this.rolename()
    }
    get Comment()
    {
        return this.comment()
    }
    get TimeTxt()
    {
        return this.timetxt()
    }
    __init(t, e)
    {
        return this.z7 = t;
        this.J7 = e, this
    }
    static getRootAsFunPlaySharpComment(t, e)
    {
        return (e || new FunPlaySharpComment).__init(t.readInt32(t.position()) + t.position(), t)
    }
    commentid()
    {
        var t = this.J7.__offset(this.z7, 4);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    varname(t)
    {
        var e = this.J7.__offset(this.z7, 6);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    varstate()
    {
        var t = this.J7.__offset(this.z7, 8);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    varpriority()
    {
        var t = this.J7.__offset(this.z7, 10);
        return t ? this.J7.readInt32(this.z7 + t) : 0
    }
    photopath(t)
    {
        var e = this.J7.__offset(this.z7, 12);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    roleheadpath(t)
    {
        var e = this.J7.__offset(this.z7, 14);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    rolename(t)
    {
        var e = this.J7.__offset(this.z7, 16);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    comment(t)
    {
        var e = this.J7.__offset(this.z7, 18);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
    timetxt(t)
    {
        var e = this.J7.__offset(this.z7, 20);
        e = e ? this.J7.__string(this.z7 + e, t) : null;
        return "string" == typeof e && GameUtils_1.GameUtils.IsOptimizeDbString && GameUtils_1.GameUtils.InternalizedString(e), e
    }
}
exports.FunPlaySharpComment = FunPlaySharpComment;
//# sourceMappingURL=FunPlaySharpComment.js.map
