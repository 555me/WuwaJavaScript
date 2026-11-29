"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TsMechaBlueprintFunctionLibrary = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CooperationController_1 = require("../../../../../Module/Battle/Cooperation/CooperationController");
WorldGlobal_1 = require("../../../../../World/WorldGlobal");
CharacterUtils_1 = require("../../../CharacterUtils");
FollowUtils_1 = require("../../Component/Abilities/Follow/FollowUtils");
class TsMechaBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary
{
    Constructor()
    {}
    static GetMechaByPlayer(e)
    {
        e = e || ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        e = FollowUtils_1.FollowUtils.GetPlayerFollowMecha(e);
        return BigInt(e?.CreatureDataId ?? 0)
    }
    static GetMechaDriverByPlayer(e)
    {
        return BigInt(CharacterUtils_1.CharacterUtils.GetMechaDriver(0 === e ? void 0 : e))
    }
    static MechaGoBattle(e, t, r)
    {}
    static MechaGoDown(e, t, r)
    {
        return BigInt(0)
    }
    static MechaGoDownWithCooperative(e, t, r)
    {
        return BigInt(0)
    }
    static CooperativeMechaGoDown(e)
    {
        e = Number(e);
        CooperationController_1.CooperationController.TryGoDownOnly(e,
        {
            Source: 0
        })
    }
    static FindMechaFromTeam()
    {
        for (const e of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!0, !0))
            if (e.IsMecha()) return BigInt(e.GetCreatureDataId());
        return BigInt(0)
    }
    static GetAllMechasInTeam()
    {
        var e = [];
        for (const r of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems(!1, !0)) r.IsMecha() && e.push(BigInt(r.GetCreatureDataId()));
        var t = UE.NewArray(UE.BuiltinInt64);
        return WorldGlobal_1.WorldGlobal.ToUeInt64Array(e, t), t
    }
    static GetDriverByMecha(e)
    {
        var e = Number(e);
        e = ModelManager_1.ModelManager.CreatureModel.GetEntity(e);
        return e && e.Valid ? (e = e.Entity?.GetComponent(402), BigInt(e?.GetDriver() ?? 0)) : BigInt(0)
    }
    static RequestMechaGoDown(e, t, r)
    {
        return BigInt(0)
    }
    static RequestMechaGoBattle(e, t, r)
    {}
    static GetMechaDynamicStuntSkillId(e)
    {
        return 0
    }
    static IsMechaStuntShortPress(e)
    {
        return !1
    }
}
exports.TsMechaBlueprintFunctionLibrary = TsMechaBlueprintFunctionLibrary;
exports.default = TsMechaBlueprintFunctionLibrary;
//# sourceMappingURL=TsMechaBlueprintFunctionLibrary.js.map
