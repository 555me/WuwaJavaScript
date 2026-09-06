"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.standardLimitChain = exports.FormationLimitChain = exports.LimitExtraStrategy = exports.LimitElementStrategy = exports.LimitCountStrategy = exports.LimitRoleStrategy = void 0;
const Log_1 = require("../../../../Core/Common/Log");

function ok()
{
    return {
        Pass: !0
    }
}
class LimitRoleStrategy
{
    constructor()
    {
        this.CheckLimit = t => (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 110, "[LimitRoleStrategy.CheckLimit] P3-2 stub:dungeonId={DungeonId} roleId={RoleId} 默认放行", ["{DungeonId}", t.DungeonId], ["{RoleId}", t.CandidateRoleId]), ok())
    }
}
exports.LimitRoleStrategy = LimitRoleStrategy;
class LimitCountStrategy
{
    constructor()
    {
        this.CheckLimit = t => (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 110, "[LimitCountStrategy.CheckLimit] P3-2 stub:dungeonId={DungeonId} 当前 {Count} 人 默认放行", ["{DungeonId}", t.DungeonId], ["{Count}", t.CurrentRoleIds.length]), ok())
    }
}
exports.LimitCountStrategy = LimitCountStrategy;
class LimitElementStrategy
{
    constructor()
    {
        this.CheckLimit = t => (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 110, "[LimitElementStrategy.CheckLimit] P3-2 stub:dungeonId={DungeonId} roleId={RoleId} 默认放行", ["{DungeonId}", t.DungeonId], ["{RoleId}", t.CandidateRoleId]), ok())
    }
}
exports.LimitElementStrategy = LimitElementStrategy;
class LimitExtraStrategy
{
    constructor()
    {
        this.CheckLimit = t => (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 110, "[LimitExtraStrategy.CheckLimit] P3-2 stub:dungeonId={DungeonId} 默认放行", ["{DungeonId}", t.DungeonId]), ok())
    }
}
exports.LimitExtraStrategy = LimitExtraStrategy;
class FormationLimitChain
{
    constructor(t)
    {
        this.uqv = [];
        this.Check = t =>
        {
            for (const e of this.uqv)
            {
                var o = e.CheckLimit(t);
                if (!o.Pass) return o
            }
            return ok()
        };
        this.uqv = t
    }
}
exports.FormationLimitChain = FormationLimitChain;
exports.standardLimitChain = new FormationLimitChain([new LimitRoleStrategy, new LimitCountStrategy, new LimitElementStrategy, new LimitExtraStrategy]);
//# sourceMappingURL=FormationStrategys.js.map
