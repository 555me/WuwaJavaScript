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
        let e = -1,
            o = -1,
            r = -1,
            a = -1;
        if (t instanceof WorldEntity) {
            var n = t.GetComponent(0);
            if (e = n.GetEntityType(), o = n.GetSubEntityType(), r = n.GetSummonerId(), n.IsHighFrequencyUpdateStrategy()) {
                switch (e) {
                    case Protocol_1.Aki.Protocol.kks.Proto_SceneItem:
                    case Protocol_1.Aki.Protocol.kks.Proto_Custom:
                    case Protocol_1.Aki.Protocol.kks.HI_:
                    case Protocol_1.Aki.Protocol.kks.Proto_SceneEntity:
                    case Protocol_1.Aki.Protocol.kks.Proto_ClientOnly:
                        return this.Cjg(t) ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsNormalEntityAlwaysTickConfig : GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsNormalEntityAlwaysTickWithoutNotRenderedConfig
                }
                return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsAlwaysTickHotFixConfig
            }
            if (n.IsLowFrequencyUpdateStrategy()) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsStabilizeLowEntityGroupConfig;
            var i = t.GetComponent(139),
                l = t.GetComponent(300);
            if (i && l) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsMoveSceneItemEntityConfig;
            l = t.GetComponent(340);
            if (i && l) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsMoveSceneItemEntityConfig;
            i = n.GetBaseInfo();
            i && void 0 !== i.Category.MonsterMatchType && (a = i?.Category.MonsterMatchType)
        }
        switch (e) {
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
                    if (0 < r) return 652000002 === t.GetComponent(0).GetPbDataId() ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsBossEntityGroupConfig : GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsPlayerAlwaysTickConfig;
                    if (t.GetComponent(235)) return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsPlayerAlwaysTickConfig
                }
                return 2 <= a ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsBossEntityGroupConfig : GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsCharacterEntityGroupConfig;
            case Protocol_1.Aki.Protocol.kks.Proto_Npc:
                return 2 === o ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsCharacterEntityGroupConfig : 1 === o ? GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsSimpleNpcEntityGroupConfig : GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsNormalNpcEntityGroupConfig;
            case Protocol_1.Aki.Protocol.kks.Proto_Animal:
                return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsCharacterEntityGroupConfig;
            default:
                return GameBudgetAllocatorConfigCreator_1.GameBudgetAllocatorConfigCreator.TsNormalEntityGroupConfig
        }
    }
    static Cjg(t) {
        t = t.GetComponent(90);
        return !(!t || !t.PullCollectionWithProgress)
    }
    OnRespawn(t) {
        return !0
    }
    OnCreate(t) {
        var t = t.Components,
            o = WorldEntityHelper_1.WorldEntityHelper.ComponentPriority;
        for (const a of t)
            if (WorldEntity.Sdm.has(a)) this.AddComponent(a, void 0);
            else {
                let e = o.get(a);
                if (void 0 === e) {
                    let t = Object.getPrototypeOf(a.prototype);
                    for (; t && t.constructor !== Object;) {
                        var r = t.constructor;
                        if (void 0 !== (e = o.get(r))) {
                            o.set(a, e);
                            break
                        }
                        if ((t = Object.getPrototypeOf(t)) === Object.prototype || t === EntityComponent_1.EntityComponent.prototype) break
                    }
                }
                void 0 === e && WorldEntity.Sdm.add(a), this.AddComponent(a, e)
            } return !0
    }
    OnInitData(t) {
        for (const r of this.Components)
            if (!r.InitData(t)) return !1;
        var e, o;
        return t.RegisterToGameBudgetController && this.RegisterToGameBudgetController(void 0, this), PerformanceController_1.PerformanceController.IsOpenCatchWorldEntity && (e = this.GetComponent(0)) && e.GetEntityConfigType() === Protocol_1.Aki.Protocol.rLs.F6n && (o = ModelManager_1.ModelManager.CreatureModel.GetEntityData(e.GetPbDataId())) && (o = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(o.BlueprintType)) && (this.TickStatTdType = Stats_1.Stat.CreateNoFlameGraph(`PbDataId: ${e.GetPbDataId()}, PrefabId: ${e.GetPrefabId()} ,BlueprintType: ` + o.BlueprintType), this.AfterTickStatTdType = this.TickStatTdType), !0
    }
}(exports.WorldEntity = WorldEntity).Sdm = new Set;
//# sourceMappingURL=WorldEntity.js.map