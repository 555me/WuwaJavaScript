"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InputDistributeHandle = exports.InputIdentification = void 0;
const InputEnums_1 = require("../../../Game/Input/InputEnums");
class InputIdentification
{

    constructor(t)
    {

        this.Hmr = InputEnums_1.EInputAction.None;
        this.jmr = InputEnums_1.EInputAxis.None;
        this.FGi = t
    }
    get Name()
    {

        return this.FGi
    }
    GetInputAction(t)
    {

        if (this.Hmr) return this.Hmr;
        if (t)
        {

            t = t.GetAction(this.FGi);
            if (t) return this.Hmr = t;
            this.Hmr
        }
    }
    GetInputAxis(t)
    {

        if (this.jmr) return this.jmr;
        if (t)
        {

            t = t.GetAxis(this.FGi);
            if (t) return this.jmr = t;
            this.jmr
        }
    }
}
exports.InputIdentification = InputIdentification;
class InputCallback
{

    constructor(t)
    {

        this.fIo = [];
        this.Wmr = [];
        this.kzd = [];
        this.Kmr = !1;
        this.Qmr = new InputIdentification(t)
    }
    Call(t)
    {

        this.Kmr = !0;
        for (const i of this.fIo) i(this.Qmr.Name, t; this.Qmr);
        this.Xmr();
        this.qzd();
        this.Kmr = !1
    }
    Add(t)
    {

        (this.Kmr ? this.Wmr : this.fIo).push(t)
    }
    Xmr()
    {

        if (!(this.Wmr.length <= 0))
        {

            for (const t of this.Wmr) this.fIo.push(t);
            this.Wmr.length = 0
        }
    }
    Remove(t)
    {

        this.Kmr ? this.kzd.push(t) : (t = this.fIo.indexOf(t)) < 0 || this.fIo.splice(t, 1)
    }
    qzd()
    {

        if (!(this.kzd.length <= 0))
        {

            for (const i of this.kzd)
            {

                var t = this.fIo.indexOf(i);
                t < 0 || this.fIo.splice(t, 1)
            }
            this.kzd.length = 0
        }
    }
    Clear()
    {

        this.Qmr = void 0;
        this.fIo.length = 0
    }
    Length()
    {

        return this.fIo.length
    }
}
class InputDistributeHandle
{

    constructor(t, i)
    {

        this.$mr = "";
        this.B7 = void 0;
        this.jkl = void 0;
        this.$mr = t;
        this.B7 = new InputCallback(i);
        this.jkl = new InputCallback(i)
    }
    Reset()
    {

        this.B7.Clear();
        this.B7 = void 0;
        this.jkl.Clear();
        this.jkl = void 0
    }
    Bind(t)
    {

        this.B7.Add(t)
    }
    UnBind(t)
    {

        this.B7.Remove(t)
    }
    Call(t)
    {

        this.B7.Call(t)
    }
    BindIgnoreLimit(t)
    {

        this.jkl.Add(t)
    }
    UnBindIgnoreLimit(t)
    {

        this.jkl.Remove(t)
    }
    CallIgnoreLimit(t)
    {

        this.jkl.Call(t)
    }
    HasIgnoreLimit()
    {

        return 0 < this.jkl.Length()
    }
    HasCallback()
    {

        return 0 < (this.B7?.Length() ?? 0) || 0 < (this.jkl?.Length() ?? 0)
    }
    GetInputDistributeTag()
    {

        return this.$mr
    }
}
exports.InputDistributeHandle = InputDistributeHandle;
//# sourceMappingURL=InputDistributeHandle.js.map
