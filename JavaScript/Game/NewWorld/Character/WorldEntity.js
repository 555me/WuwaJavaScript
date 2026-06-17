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
            let r = -1,
                e = -1,
                o = -1,
                a = -1;
            if (t instanceof WorldEntity) {
                var n = t.GetComponent(0);
                if (r = n.GetEntityType(), e = n.GetSubEntityType(), o = n.GetSummonerId(), n
                    .IsHighFrequencyUpdateStrategy()) {
                    switch (r) {
                        case Protocol_1.Aki.Protocol.kks.Proto_SceneItem:
                        case Protocol_1.Aki.Protocol.kks.Proto_Custom:
                        case Protocol_1.Aki.Protocol.kks.HI_:
                        case Protocol_1.Aki.Protocol.kks.Proto_SceneEntity:
                        case Protocol_1.Aki.Protocol.kks.Proto_ClientOnly:
                            return this.opC(t) ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                                .TsNormalEntityAlwaysTickConfig : GameBudgetAllocatorConfigCreator_1
                                .GameBudgetAllocatorConfigCreator.TsNormalEntityAlwaysTickWithoutNotRenderedConfig
                    }
                    return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                        .TsAlwaysTickHotFixConfig
                }
                if (n.IsLowFrequencyUpdateStrategy()) return GameBudgetAllocatorConfigCreator_1
                    .GameBudgetAllocatorConfigCreator.TsStabilizeLowEntityGroupConfig;
                var i = t.GetComponent(142),
                    l = t.GetComponent(308);
                if (i && l) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                    .TsMoveSceneItemEntityConfig;
                l = t.GetComponent(353);
                if (i && l) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                    .TsMoveSceneItemEntityConfig;
                i = n.GetBaseInfo();
                i && void 0 !== i.Category.MonsterMatchType && (a = i?.Category.MonsterMatchType)
            }
            switch (r) {
                case Protocol_1.Aki.Protocol.kks.Proto_Player:
                case Protocol_1.Aki.Protocol.kks.Proto_PlayerEntity:
                    return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                        .TsPlayerAlwaysTickConfig;
                case Protocol_1.Aki.Protocol.kks.Proto_Vision:
                    var c = t.GetComponent(0)
                        .GetVisionComponent();
                    if (c)
                        if (4 === PhantomUtil_1.PhantomUtil.GetVisionData(c.VisionId)
                            ?.类型) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                            .TsCharacterRenderConfig;
                    return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                        .TsPlayerAlwaysTickConfig;
                case Protocol_1.Aki.Protocol.kks.Proto_Monster:
                    if (t instanceof WorldEntity) {
                        if (0 < o) return 652000002 === t.GetComponent(0)
                            .GetPbDataId() ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                            .TsBossEntityGroupConfig : GameBudgetAllocatorConfigCreator_1
                            .GameBudgetAllocatorConfigCreator.TsPlayerAlwaysTickConfig;
                        if (t.GetComponent(239)) return GameBudgetAllocatorConfigCreator_1
                            .GameBudgetAllocatorConfigCreator.TsPlayerAlwaysTickConfig
                    }
                    return 2 <= a ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                        .TsBossEntityGroupConfig : GameBudgetAllocatorConfigCreator_1
                        .GameBudgetAllocatorConfigCreator.TsCharacterEntityGroupConfig;
                case Protocol_1.Aki.Protocol.kks.Proto_Npc:
                    return 2 === e ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                        .TsCharacterEntityGroupConfig : 1 === e ? GameBudgetAllocatorConfigCreator_1
                        .GameBudgetAllocatorConfigCreator.TsSimpleNpcEntityGroupConfig :
                        GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                        .TsNormalNpcEntityGroupConfig;
                case Protocol_1.Aki.Protocol.kks.Proto_Animal:
                    return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                        .TsCharacterEntityGroupConfig;
                default:
                    return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator
                        .TsNormalEntityGroupConfig
            }
        }
        static opC(t) {
            var r = t.GetComponent(0)
                ?.GetTemplateId();
            return 14750008 === r || 34900001 === r || 122900013 === r || 143000034 === r || 36000062 === r || !(!(
                r = t.GetComponent(92)) || !r.PullCollectionWithProgress)
        }
        OnRespawn(t) {
            return !0
        }
        OnCreate(t) {
            var t = t.Components,
                e = WorldEntityHelper_1.WorldEntityHelper.ComponentPriority;
            for (const a of t)
                if (WorldEntity.Sdm.has(a)) this.AddComponent(a, void 0);
                else {
                    let r = e.get(a);
                    if (void 0 === r) {
                        let t = Object.getPrototypeOf(a.prototype);
                        for (; t && t.constructor !== Object;) {
                            var o = t.constructor;
                            if (void 0 !== (r = e.get(o))) {
                                e.set(a, r);
                                break
                            }
                            if ((t = Object.getPrototypeOf(t)) === Object.prototype || t === EntityComponent_1
                                .EntityComponent.prototype) break
                        }
                    }
                    void 0 === r && WorldEntity.Sdm.add(a), this.AddComponent(a, r)
                } return !0
        }
        OnInitData(t) {
            for (const o of this.Components)
                if (!o.InitData(t)) return !1;
            var r, e;
            return t.RegisterToGameBudgetController && this.RegisterToGameBudgetController(void 0, this),
                PerformanceController_1.PerformanceController.IsOpenCatchWorldEntity && (r = this.GetComponent(
                0)) && r.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.F6n && (e = ModelManager_1
                    .ModelManager.CreatureModel.GetEntityData(r.GetPbDataId())) && (e = ModelManager_1.ModelManager
                    .CreatureModel.GetEntityTemplate(e.BlueprintType)) && (this.TickStatTdType = Stats_1.Stat
                    .CreateNoFlameGraph(
                        `PbDataId: ${r.GetPbDataId()}, PrefabId: ${r.GetPrefabId()} ,BlueprintType: ` + e
                        .BlueprintType), this.AfterTickStatTdType = this.TickStatTdType), !0
        }
    }(exports.WorldEntity = WorldEntity)
    .Sdm = new Set;
//# sourceMappingURL=WorldEntity.js.map
