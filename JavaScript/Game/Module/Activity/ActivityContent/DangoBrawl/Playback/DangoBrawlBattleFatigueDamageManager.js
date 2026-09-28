"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleFatigueDamageManager = void 0;
const ModelManager_1 = require("../../../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
class DangoBrawlBattleFatigueDamageManager
{
    Init()
    {}
    OnActivateGroup(e)
    {
        var a = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager()?.Damage;
        if (a)
            for (const o of e.Actions)
            {
                var r = o.FatigueDamage;
                r && a.Report(Object.assign(new DangoBrawlDefine_1.DangoBrawlDamageEvent,
                {
                    Source: 2,
                    SourceConfigId: 0,
                    SourceFighterUid: 0,
                    TargetFighterUid: r.Rz0,
                    Value: r.nAs,
                    IsCrit: !1,
                    ShowType: 0,
                    SourceItemUid: 0
                }))
            }
    }
    Destroy()
    {}
}
exports.DangoBrawlBattleFatigueDamageManager = DangoBrawlBattleFatigueDamageManager;
//# sourceMappingURL=DangoBrawlBattleFatigueDamageManager.js.map
