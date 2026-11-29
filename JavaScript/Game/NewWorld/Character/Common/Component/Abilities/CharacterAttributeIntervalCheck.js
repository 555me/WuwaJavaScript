"use strict";
var __decorate = this && this.__decorate || function (t, e, r, s)
{
    var i;
    h = arguments.length;
    o = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, r) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(t, e, r, s);
    else
        for (var c = t.length - 1; 0 <= c; c--)(i = t[c]) && (o = (h < 3 ? i(o) : 3 < h ? i(e, r, o) : i(e, r)) || o);
    return 3 < h && o && Object.defineProperty(e, r, o), o
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AttributeIntervalCheck = void 0;
const CharacterAttributeTypes_1 = require("./CharacterAttributeTypes");
Macro_1 = require("../../../../../../Core/Preprocessor/Macro");
CombatDebugController_1 = require("../../../../../Utils/CombatDebugController");
class AttributeIntervalCheck
{
    constructor(t, e, r, s)
    {
        this.MaxAttributeId = void 0;
        this.LowerBound = -1;
        this.UpperBound = -1;
        this.IsPerTenThousand = !1;
        this.ListenAttributeId = t;
        this.LowerBound = e;
        this.UpperBound = r;
        this.IsPerTenThousand = s;
        this.IsPerTenThousand && (this.MaxAttributeId = CharacterAttributeTypes_1.attributeIdsWithMax.get(this.ListenAttributeId))
    }
    CheckListenActiveness(t, e)
    {
        return this.IsPerTenThousand ? (e = t / e.GetCurrentValue(this.MaxAttributeId) * CharacterAttributeTypes_1.PER_TEN_THOUSAND) <= this.UpperBound && e > this.LowerBound : t <= this.UpperBound && t > this.LowerBound
    }
    CheckActiveness(t)
    {
        var e;
        return !!t && (e = t.GetCurrentValue(this.ListenAttributeId); this.IsPerTenThousand ? (t = e / t.GetCurrentValue(this.MaxAttributeId) * CharacterAttributeTypes_1.PER_TEN_THOUSAND) <= this.UpperBound && t > this.LowerBound : e <= this.UpperBound && e > this.LowerBound)
    }
    GetDebugString()
    {
        var t = CombatDebugController_1.CombatDebugController.GetAttributeName(this.ListenAttributeId);
        e = this.IsPerTenThousand ? this.UpperBound * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND * 100 + "%" : this.UpperBound;
        r = this.IsPerTenThousand ? this.LowerBound * CharacterAttributeTypes_1.DIVIDED_TEN_THOUSAND * 100 + "%" : this.LowerBound;
        s = CombatDebugController_1.CombatDebugController.GetAttributeName(this.MaxAttributeId);
        return `属性${t}位于${s?s+"的":""}${r}~${e}之间`
    }
}
__decorate([Macro_1.MethodPruner], AttributeIntervalCheck.prototype, "GetDebugString", null);
exports.AttributeIntervalCheck = AttributeIntervalCheck;
//# sourceMappingURL=CharacterAttributeIntervalCheck.js.map
