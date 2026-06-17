"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiEffectAnsContext = void 0;
const FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil");
UiAnsContextBase_1 = require("./UiAnsContextBase");
class UiEffectAnsContext extends UiAnsContextBase_1.UiAnsContextBase
{
    constructor(t, s, i, e, h, o, n, r, a, U, c, l, u)
    {
        super();
        this.EffectPath = t;
        this.MeshComponent = s;
        this.Socket = i;
        this.Attached = e;
        this.AttachLocationOnly = h;
        this.Location = o;
        this.Rotation = n;
        this.Scale = r;
        this.PlayOnEnd = a;
        this.FasterStop = U;
        this.EffectContext = c;
        this.MultiInstanceKey = l;
        this.OnEffectSpawn = u;
        this.Handle = void 0
    }
    IsValid()
    {
        return void 0 !== this.EffectPath && void 0 !== this.Socket && void 0 !== this.MeshComponent
    }
    IsEqual(t)
    {
        var s, i;
        return t instanceof UiEffectAnsContext && !(!this.IsValid() || !t.IsValid()) && (s = this.MultiInstanceKey ?? FNameUtil_1.FNameUtil.NONE; i = t.MultiInstanceKey ?? FNameUtil_1.FNameUtil.NONE; this.EffectPath === t.EffectPath) && this.Socket.op_Equality(t.Socket) && this.MeshComponent === t.MeshComponent && s.op_Equality(i)
    }
}
exports.UiEffectAnsContext = UiEffectAnsContext;
//# sourceMappingURL=UiEffectAnsContext.js.map
