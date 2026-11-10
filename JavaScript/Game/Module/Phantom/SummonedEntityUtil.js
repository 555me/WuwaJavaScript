"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.getSummonedEntityByOwnerId = exports.getSummonedEntity = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../Manager/ModelManager");
CombatLog_1 = require("../../Utils/CombatLog");
var ESummonType = Protocol_1.Aki.Protocol.Summon.x3s;

function getSummonedEntity(e, t; o = 1)
{
    var r = e.GetComponent(0);
    let n = 0;
    switch (t)
    {
        case ESummonType.Proto_ESummonTypeConcomitantCustom:
            var a = r.CustomServerEntityIds;
            if (0 === a.length) return;
            if (o < 1 || o > a.length) return void CombatLog_1.CombatLog.Error("Skill", e, "获取伴生物实体失败，位置参数错误", ["position", o], ["serverEntityIds", a]);
            n = a[o - 1];
            break;
        case ESummonType.Proto_ESummonTypeConcomitantVision:
            a = e.GetComponent(49)?.GetCurrentPosition() ?? 0;
            n = r.VisionServerEntityIds[a];
            break;
        case ESummonType.Proto_ESummonTypeConcomitantPhantomRole:
            n = r.VisionControlCreatureDataId ?? 0;
            break;
        case ESummonType.Proto_ESummonTypeConcomitantWeakVision:
            n = r.BossRushCreatureDataId;
            break;
        case ESummonType.Proto_ESummonTypeConcomitantMotorcycle:
            n = MathUtils_1.MathUtils.LongToNumber(r.FollowerInfo?.F4n ?? 0);
            break;
        case ESummonType.Proto_ESummonTypeConcomitantSkillAvatar:
    }
    return ModelManager_1.ModelManager.CreatureModel.GetEntity(n)
}

function getSummonedEntityByOwnerId(e, t; o = 1)
{
    e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(e);
    if (e?.Valid)
    {
        e = getSummonedEntity(e.Entity, t, o);
        if (e?.Valid) return e
    }
}
exports.getSummonedEntity = getSummonedEntity;
exports.getSummonedEntityByOwnerId = getSummonedEntityByOwnerId;
//# sourceMappingURL=SummonedEntityUtil.js.map
