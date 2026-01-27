"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldEntity = void 0;
const Stats_1 = require("../../../Core/Common/Stats"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Entity_1 = require("../../../Core/Entity/Entity"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    PerformanceController_1 = require("../../../Core/Performance/PerformanceController"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    PhantomUtil_1 = require("../../Module/Phantom/PhantomUtil"),
    GameBudgetAllocatorConfigCreator_1 = require("../../World/Define/GameBudgetAllocatorConfigCreator"),
    WorldEntityHelper_1 = require("./WorldEntityHelper");
class WorldEntity extends Entity_1.Entity {
    constructor() {
        super(...arguments), this.UsePool = !0
    }
    static StaticGameBudgetConfig(t) {
        let o = -1,
            r = -1,
            e = -1,
            a = -1;
        if (t instanceof WorldEntity) {
            var n = t.GetComponent(0);
            if (o = n.GetEntityType(), r = n.GetSubEntityType(), e = n.GetSummonerId(), n.IsHighFrequencyUpdateStrategy()) {
                switch (o) {
                    case Protocol_1.Aki.Protocol.kks.Proto_SceneItem:
                    case Protocol_1.Aki.Protocol.kks.Proto_Custom:
                    case Protocol_1.Aki.Protocol.kks.HI_:
                    case Protocol_1.Aki.Protocol.kks.Proto_SceneEntity:
                    case Protocol_1.Aki.Protocol.kks.Proto_ClientOnly:
                        return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsNormalEntityAlwaysTickConfig
                }
                return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsAlwaysTickHotFixConfig
            }
            if (n.IsLowFrequencyUpdateStrategy()) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsStabilizeLowEntityGroupConfig;
            var i = t.GetComponent(137),
                l = t.GetComponent(298);
            if (i && l) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsMoveSceneItemEntityConfig;
            l = t.GetComponent(338);
            if (i && l) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsMoveSceneItemEntityConfig;
            i = n.GetBaseInfo();
            i && void 0 !== i.Category.MonsterMatchType && (a = i?.Category.MonsterMatchType)
        }
        switch (o) {
            case Protocol_1.Aki.Protocol.kks.Proto_Player:
            case Protocol_1.Aki.Protocol.kks.Proto_PlayerEntity:
                return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsPlayerAlwaysTickConfig;
            case Protocol_1.Aki.Protocol.kks.Proto_Vision:
                var c = t.GetComponent(0).GetVisionComponent();
                if (c)
                    if (4 === PhantomUtil_1.PhantomUtil.GetVisionData(c.VisionId)?.类型) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsCharacterRenderConfig;
                return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsPlayerAlwaysTickConfig;
            case Protocol_1.Aki.Protocol.kks.Proto_Monster:
                if (t instanceof WorldEntity) {
                    if (0 < e) return 652000002 === t.GetComponent(0).GetPbDataId() ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsBossEntityGroupConfig : GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsPlayerAlwaysTickConfig;
                    if (t.GetComponent(234)) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsPlayerAlwaysTickConfig
                }
                return 2 <= a ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsBossEntityGroupConfig : GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsCharacterEntityGroupConfig;
            case Protocol_1.Aki.Protocol.kks.Proto_Npc:
                return 2 === r ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsCharacterEntityGroupConfig : 1 === r ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsSimpleNpcEntityGroupConfig : GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsNormalNpcEntityGroupConfig;
            case Protocol_1.Aki.Protocol.kks.Proto_Animal:
                return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsCharacterEntityGroupConfig;
            default:
                return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsNormalEntityGroupConfig
        }
    }
    OnRespawn(t) {
        return !0
    }
    OnCreate(t) {
        var t = t.Components,
            r = WorldEntityHelper_1.WorldEntityHelper.ComponentPriority;
        for (const a of t)
            if (WorldEntity.Sdm.has(a)) this.AddComponent(a, void 0);
            else {
                let o = r.get(a);
                if (void 0 === o) {
                    let t = Object.getPrototypeOf(a.prototype);
                    for (; t && t.constructor !== Object;) {
                        var e = t.constructor;
                        if (void 0 !== (o = r.get(e))) {
                            r.set(a, o);
                            break
                        }
                        if ((t = Object.getPrototypeOf(t)) === Object.prototype || t === EntityComponent_1.EntityComponent.prototype) break
                    }
                }
                void 0 === o && WorldEntity.Sdm.add(a), this.AddComponent(a, o)
            } return !0
    }
    OnInitData(t) {
        for (const e of this.Components)
            if (!e.InitData(t)) return !1;
        var o, r;
        return t.RegisterToGameBudgetController && this.RegisterToGameBudgetController(void 0, this), PerformanceController_1.PerformanceController.IsOpenCatchWorldEntity && (o = this.GetComponent(0)) && o.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.F6n && (r = ModelManager_1.ModelManager.CreatureModel.GetEntityData(o.GetPbDataId())) && (r = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(r.BlueprintType)) && (this.TickStatTdType = Stats_1.Stat.CreateNoFlameGraph(`PbDataId: ${o.GetPbDataId()}, PrefabId: ${o.GetPrefabId()} ,BlueprintType: ` + r.BlueprintType), this.AfterTickStatTdType = this.TickStatTdType), !0
    }
}(exports.WorldEntity = WorldEntity).Sdm = new Set;
//# sourceMappingURL=WorldEntity.js.map