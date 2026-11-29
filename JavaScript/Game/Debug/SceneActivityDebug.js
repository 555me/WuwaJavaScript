"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneActivityDebug = void 0;
const Macro_1 = require("../../Core/Preprocessor/Macro");
if (exports.SceneActivityDebug = {
        IsEnabled: () => !1,
        SkillBegin: () =>
        {},
        SkillEnd: () =>
        {},
        EffectBegin: () =>
        {},
        EffectStopRequested: () =>
        {},
        EffectEnd: () =>
        {}
    }, Macro_1.NOT_SHIPPING_ENVIRONMENT)
{
    const a = require("ue");
    b = require("../GlobalData")["GlobalData"];
    c = "Kuro.SceneActivity.Enable";
    d = "Kuro.SceneActivity.Event";
    class e
    {
        static IsEnabled()
        {
            return !!b.World && 0 !== a.KismetSystemLibrary.GetConsoleVariableIntValue(c)
        }
        static SkillBegin(t, e, i, s, c)
        {
            this.IsEnabled() && this.c0E(`SkillBegin ${t} ${e} ${i} ${c?1:0} ` + this.O8(s))
        }
        static SkillEnd(t, e, i, s, c)
        {
            this.IsEnabled() && this.c0E(`SkillEnd ${t} ${e} ${i} ${this.O8(s)} ` + this.O8(c))
        }
        static EffectBegin(t, e, i, s, c, r, h, n, a, $, o, l, E, f)
        {
            this.IsEnabled() && this.c0E(`EffectBegin ${t} ${e} ${i} ${this.O8(s)} ${this.O8(c)} ` + `${this.O8(r)} ${this.O8(h)} ${this.O8(n)} ` + `${this.O8(a)} ${this.O8($)} ${o} ` + `${this.FYg(l)} ${this.FYg(E)} ` + this.FYg(f))
        }
        static EffectStopRequested(t, e)
        {
            this.IsEnabled() && this.c0E(`EffectStopRequested ${t} ` + this.O8(e))
        }
        static EffectEnd(t, e)
        {
            this.IsEnabled() && this.c0E(`EffectEnd ${t} ` + this.O8(e))
        }
        static c0E(t)
        {
            b.World && a.KismetSystemLibrary.ExecuteConsoleCommand(b.World, d + " " + t)
        }
        static O8(t)
        {
            t = a.KuroStaticLibrary.Base64EncodeWithConvertToUTF8(t ?? "");
            return 0 < t.length ? t : "-"
        }
        static FYg(t)
        {
            return Number.isFinite(t) ? t.toString() : "0"
        }
    }
    exports.SceneActivityDebug = e
}
//# sourceMappingURL=SceneActivityDebug.js.map
