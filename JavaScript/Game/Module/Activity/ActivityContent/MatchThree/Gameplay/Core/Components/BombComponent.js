"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BombComponent = void 0;
const MatchThreeGameplayDefine_1 = require("../../MatchThreeGameplayDefine");
class BombComponent
{
    constructor(e, t)
    {
        this.Pwm = e;
        this.f5S = t;
        this.Caps = 0
    }
    OnCleared(o, e, a, t)
    {
        var r = Math.floor(this.Pwm / 2);
        s = Math.floor(this.f5S / 2);
        o.MarkDetonationPresentation(a);
        for (let t = -r; t <= r; t++)
            for (let e = -s; e <= s; e++) 0 === t && 0 === e || o.RequestClear(new MatchThreeGameplayDefine_1.GridPosition(a.Row + t, a.Col + e), 0, 2, a)
    }
}
exports.BombComponent = BombComponent;
//# sourceMappingURL=BombComponent.js.map
