"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../Core/Utils/FNameUtil");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
GameSettingsDefine_1 = require("../GameSettings/GameSettingsDefine");
GameSettingsManager_1 = require("../GameSettings/GameSettingsManager");
ModelManager_1 = require("../Manager/ModelManager");
TsBaseVehicle_1 = require("../NewWorld/Vehicle/TsBaseVehicle");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
MAX_ENABLE_TIME = 2e4;
class TsAnimNotifyStateSceneInteract extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.SocketName = void 0;
        this.DataAssetRef = void 0;
        this.QualityRequire = 0;
        this.IgnoreCommonWeapon = !1;
        this.ShieldWaterMoveEffect = !1;
        this.HandleMap = new Map
    }
    Constructor()
    {
        super.Constructor();
        this.HandleMap = new Map
    }
    K2_NotifyBegin(e, t, i)
    {
        if (this.DataAssetRef)
        {
            var r = e.GetOwner();
            s = r instanceof TsBaseCharacter_1.default;
            a = r instanceof TsBaseVehicle_1.default;
            if (s || a)
            {
                if (!ModelManager_1.ModelManager.SceneBattleInteractModel?.Open) return !1;
                if (0 < this.QualityRequire)
                {
                    a = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction.IMAGEQUALITY);
                    if (!a || a < 3) return !1
                }
                a = ResourceSystem_1.ResourceSystem.Load(this.DataAssetRef.ToAssetPathName(), UE.BP_SceneBattleInteract_C);
                if (!a) return !1;
                var n = ModelManager_1.ModelManager.SceneBattleInteractModel.CreateSceneBattleInteract(a);
                if (n)
                {
                    var o = n.Id;
                    if (n.SetDispatchWeaponEventEnable(!0); n.SetUpdateLocationSocket(e; this.SocketName ?? FNameUtil_1.FNameUtil.EMPTY); n.SetEnable(!0, MAX_ENABLE_TIME); n.SetIgnoreCommonWeapon(this.IgnoreCommonWeapon); this.HandleMap.set(e, o), !s || 0 !== (e = a.EntityType) && 1 !== e || (o = r.CharacterActorComponent?.Entity)?.Valid && (1 === e ? (s = o.GetComponent(0)?.GetSummonerId()) && (a = ModelManager_1.ModelManager.CreatureModel.GetEntityId(s), n.BindEntityId(a)) : n.BindEntityId(o.Id)); this.ShieldWaterMoveEffect)
                    {
                        e = r.GetEntityNoBlueprint();
                        if (e?.Valid)
                        {
                            s = e.GetComponent(227);
                            if (s) s.TagContainer.UpdateExactTag(4, -1921814084, 1)
                        }
                    }
                    return !0
                }
            }
        }
        return !1
    }
    K2_NotifyEnd(e, t)
    {
        if (this.DataAssetRef)
        {
            var i = e.GetOwner();
            r = this.HandleMap.get(e);
            if (r)
            {
                ModelManager_1.ModelManager.SceneBattleInteractModel?.Open && ModelManager_1.ModelManager.SceneBattleInteractModel.DestroySceneBattleInteract(r);
                this.HandleMap.delete(e);
                r = i instanceof TsBaseCharacter_1.default;
                e = i instanceof TsBaseVehicle_1.default;
                if ((r || e) && this.ShieldWaterMoveEffect)
                {
                    r = i.GetEntityNoBlueprint();
                    if (r?.Valid)
                    {
                        e = r.GetComponent(227);
                        if (e) e.TagContainer.UpdateExactTag(4, -1921814084, -1)
                    }
                }
                return !0
            }
        }
        return !1
    }
    GetNotifyName()
    {
        return "场景物件交互"
    }
}
exports.default = TsAnimNotifyStateSceneInteract;
//# sourceMappingURL=TsAnimNotifyStateSceneInteract.js.map
