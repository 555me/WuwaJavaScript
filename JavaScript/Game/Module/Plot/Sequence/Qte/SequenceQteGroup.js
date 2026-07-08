"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SequenceQteGroup = void 0;
const MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
SequenceQteHandleBase_1 = require("./SequenceQteHandleBase");
PAUSED_TIME_BUFFER = 50;
class MovieSceneSubQteParamsProxy
{
    constructor()
    {
        this.SubQteId = void 0;
        this.SpineInfo = void 0
    }
}
class SequenceQteGroup extends SequenceQteHandleBase_1.SequenceQteHandleBase
{
    constructor(e, t)
    {
        super(e, t);
        this.QteManager = e;
        this.Context = t;
        this.jfm = new Map;
        this.ltd = PAUSED_TIME_BUFFER;
        this.Hfm = new Map;
        this.$fm = e =>
        {
            this.kcv(e, !0)
        };
        this.Qfm = e =>
        {
            this.kcv(e, !1)
        };
        this.Context.ContextMap && this.Context.ContextMap.forEach(e =>
        {
            e.SuccessCallback = this.$fm;
            e.FailCallback = this.Qfm
        })
    }
    OnBegin()
    {
        super.OnBegin();
        this.MarkSequenceQtePending = !0
    }
    OnFinish()
    {
        super.OnFinish();
        this.Hfm.clear()
    }
    OnReceiveTick(t)
    {
        if (this.Context.ContextMap && this.Context.MainQteContext && 0 !== this.Context.ContextMap.size)
        {
            this.ltd += t;
            var s;
            i = this.ltd >= PAUSED_TIME_BUFFER;
            i && (this.ltd = 0);
            let e = 0;
            for ([, s] of this.Context.ContextMap) 1 === s.Type ? i ? (this.Hfm.set(s.HandleId; s.GetProgress()), e += s.GetProgress()) : e += this.Hfm.get(s.HandleId) ?? 0 : 2 === s.Type ? e += s.GetProgress() : e += s.IsSuccess() ? 100 : 0;
            this.Progress = MathUtils_1.MathUtils.Clamp(e / this.Context.ContextMap.size * SequenceQteHandleBase_1.PERCENT, 0, 1)
        }
    }
    SetSubQteParams(t)
    {
        if (t)
        {
            var s = t.Num();
            for (let e = 0; e < s; e++)
            {
                var i = t.Get(e);
                h = new MovieSceneSubQteParamsProxy;
                h.SubQteId = i.SubQteId;
                h.SpineInfo = SequenceQteHandleBase_1.QteSpineInfoProxy.CreateQteSpineInfo(i.SpineInfo);
                this.jfm.set(i.SubQteId, h)
            }
        }
    }
    kcv(e, t)
    {
        e && (e = this.jfm.get(e.QteId)) && (e = e.SpineInfo) && this.PlayResultSpine(t, e)
    }
}
exports.SequenceQteGroup = SequenceQteGroup;
//# sourceMappingURL=SequenceQteGroup.js.map
