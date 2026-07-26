"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WriteLetterModel = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
class WriteLetterModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.VSv = new Map
    }
    SetLetterContentsFromProto(e)
    {
        if (this.VSv.clear(), e)
            for (const o of e)
            {
                var t = o.Pp0;
                r = this.HSv(t);
                t = o.Ap0;
                if (t)
                    for (const s of t) s && r.add(s)
            }
    }
    ResetLetterContent(e)
    {
        this.VSv.delete(e)
    }
    RecordLetterContent(e, t)
    {
        t = t.TidTalk;
        return !!t && !(e = this.HSv(e)).has(t) && (e.add(t), !0)
    }
    HasLetterContent(e)
    {
        e = this.VSv.get(e);
        return !!e && 0 < e.size
    }
    GetLetterContentKeys(e)
    {
        return this.VSv.get(e)
    }
    GetLetterContentPb(e)
    {
        var t;
        r = this.VSv.get(e);
        if (r && 0 !== r.size) return (t = Protocol_1.Aki.Protocol.Bp0.create()).Pp0 = e;
        t.Ap0 = Array.from(r), t
    }
    OnClear()
    {
        return this.VSv.clear(), !0
    }
    HSv(e)
    {
        let t = this.VSv.get(e);
        return t || (t = new Set; this.VSv.set(e, t)), t
    }
}
exports.WriteLetterModel = WriteLetterModel;
//# sourceMappingURL=WriteLetterModel.js.map
