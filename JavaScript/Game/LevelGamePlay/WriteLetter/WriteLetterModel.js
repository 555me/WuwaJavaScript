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
        this.Fmv = new Map
    }
    SetLetterContentsFromProto(e)
    {
        if (this.Fmv.clear(), e)
            for (const o of e)
            {
                var t = o.Sp0;
                r = this.Nmv(t);
                t = o.Mp0;
                if (t)
                    for (const s of t) s && r.add(s)
            }
    }
    ResetLetterContent(e)
    {
        this.Fmv.delete(e)
    }
    RecordLetterContent(e, t)
    {
        t = t.TidTalk;
        return !!t && !(e = this.Nmv(e)).has(t) && (e.add(t), !0)
    }
    HasLetterContent(e)
    {
        e = this.Fmv.get(e);
        return !!e && 0 < e.size
    }
    GetLetterContentKeys(e)
    {
        return this.Fmv.get(e)
    }
    GetLetterContentPb(e)
    {
        var t;
        r = this.Fmv.get(e);
        if (r && 0 !== r.size) return (t = Protocol_1.Aki.Protocol.Ip0.create()).Sp0 = e;
        t.Mp0 = Array.from(r), t
    }
    OnClear()
    {
        return this.Fmv.clear(), !0
    }
    Nmv(e)
    {
        let t = this.Fmv.get(e);
        return t || (t = new Set; this.Fmv.set(e, t)), t
    }
}
exports.WriteLetterModel = WriteLetterModel;
//# sourceMappingURL=WriteLetterModel.js.map
