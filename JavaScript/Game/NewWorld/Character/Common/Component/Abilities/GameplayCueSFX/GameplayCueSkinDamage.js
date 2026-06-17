"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GameplayCueSkinDamage = void 0;
const GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueSkinDamage extends GameplayCueBase_1.GameplayCueBase
{

    OnCreate()
    {

        var e;
        a = this.EntityHandle.Entity?.GetComponent(226);
        a && (a.CuePath = this.GetPath(); e = this.IsIgnoreEnableSetting(); a.IsCueIgnoreEnableSetting = e, a.ApplySkinDamage(a.CuePath, e, "GameplayCueSkinDamage生成"))
    }
    OnDestroy()
    {

        var e = this.EntityHandle.Entity?.GetComponent(226);
        e && e.ResetCueSkinDamage()
    }
    IsIgnoreEnableSetting()
    {

        var e = this.CueConfig.Parameters;
        return 0 < e.length && "1" === e[0]
    }
}
exports.GameplayCueSkinDamage = GameplayCueSkinDamage;
//# sourceMappingURL=GameplayCueSkinDamage.js.map
