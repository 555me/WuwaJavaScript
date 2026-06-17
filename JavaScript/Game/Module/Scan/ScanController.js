"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ScanController = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Stats_1 = require("../../../Core/Common/Stats"),
    Queue_1 = require("../../../Core/Container/Queue"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TsGameplayBlueprintFunctionLibrary_1 = require(
        "../../NewWorld/Character/Common/Blueprint/Utils/TsGameplayBlueprintFunctionLibrary"),
    scanCharacterTag = 184255089;
class NearbyEntityInfo {
    constructor(t, r) {
        this.Entity = void 0, this.Distance = 0, this.Entity = t, this.Distance = r
    }
}
class ScanData {
    constructor(t, r) {
        this.Id = 0, this.MaxScanDistance = 0, this.ScanningEffectActor = void 0, this.CurElapsedTime = 0, this
            .CurScanRadius = 0, this.ScanEndTime = 1.6, this.ScanRadiusSpace = 200, this.HasTarget = !1, this
            .NearbyCharacterEntities = new Set, this.AHg = [], this.NearbyEntityQueue = new Queue_1.Queue, this.Id =
            ScanData._A++, this.MaxScanDistance = Math.max(t, r)
    }
    EndScan() {
        for (const r of this.NearbyCharacterEntities) {
            var t = r.GetComponent(221);
            t && t.HasTag(scanCharacterTag) && t.RemoveTag(scanCharacterTag)
        }
        ControllerHolder_1.ControllerHolder.LevelGamePlayController.HandleClearAllScanEffect(), ActorSystem_1
            .ActorSystem.Put("ScanData.EndScan", this.ScanningEffectActor), this.ScanningEffectActor = void 0, this
            .NearbyEntityQueue.Clear(), this.AHg.length = 0, this.NearbyCharacterEntities.clear()
    }
    FindNearbyEntities() {
        var t = [];
        if (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(this.MaxScanDistance, 511, t), 0 !== t
            .length) {
            this.HasTarget = !0;
            var r, e, a = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity?.GetComponent(1);
            if (a) {
                for (const i of t) i.Valid && i.Entity && (r = i.Entity, e = Vector_1.Vector.Distance(r
                    .GetComponent(1)
                    .ActorLocationProxy, a.ActorLocationProxy), this.AHg.push(new NearbyEntityInfo(r, e)));
                this.AHg.sort((t, r) => t.Distance - r.Distance);
                for (const o of this.AHg) this.NearbyEntityQueue.Push(o)
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 31,
                "ScanController.FindNearbyEntities:当前角色组件为空")
        }
    }
    IsScanComplete() {
        return this.CurScanRadius >= this.MaxScanDistance
    }
    UpdateScanRadius(t) {
        this.CurElapsedTime += t;
        t = UE.KismetMathLibrary.FInterpTo(0, this.MaxScanDistance, this.CurElapsedTime, 1 / this.ScanEndTime);
        if (t !== this.MaxScanDistance && (t < this.CurScanRadius + this.ScanRadiusSpace && this.CurScanRadius <
                this.MaxScanDistance)) return !1;
        return this.CurScanRadius = t, !0
    }
    DHg(t) {
        return !!t && t.Distance <= this.CurScanRadius
    }
    UHg(t) {
        t.GetComponent(3) && 0 !== t.GetComponent(0)
            ?.GetEntityCamp() && (this.NearbyCharacterEntities.add(t), t = t.GetComponent(221)) && t.AddTag(
                scanCharacterTag)
    }
    ProcessNearbyEntities() {
        for (; 0 < this.NearbyEntityQueue.Size;) {
            var t = this.NearbyEntityQueue.Front;
            if (!this.DHg(t)) break;
            this.NearbyEntityQueue.Pop();
            t = t?.Entity;
            t && t.Valid && (ControllerHolder_1.ControllerHolder.LevelGamePlayController.HandleScanEntityResponse(
                t), this.UHg(t))
        }
    }
}
ScanData._A = 0;
class ScanController extends ControllerBase_1.ControllerBase {
        static StartScan() {
            this.S6.Start();
            var t, r = new ScanData(100 * (ConfigManager_1.ConfigManager.LevelGamePlayConfig?.ScanMaxDistance ?? 0),
                    100 * (ConfigManager_1.ConfigManager.LevelGamePlayConfig
                        ?.ScanShowInteractionEffectMaxDistance ?? 0)),
                e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
            e ? (e = e.Entity?.GetComponent(1)) ? (t = ActorSystem_1.ActorSystem.Spawn(UE.BP_Fx_Scanning_C
                    .StaticClass(), e.ActorTransform, e.Owner)) ? (t.D_K2_SetActorLocation(e.ActorLocation, !1,
                        void 0, !1), r.ScanningEffectActor = t, r.ScanningEffectActor.StartScanEffect(), r
                    .FindNearbyEntities(), this.xHg.set(r.Id, r), this.S6.Stop()) : Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("LevelPlay", 31, "ScanController.StartScan:扫描特效Actor为空") : Log_1.Log.CheckWarn() && Log_1
                .Log.Warn("LevelPlay", 31, "ScanController.StartScan:当前角色组件为空") : Log_1.Log.CheckWarn() && Log_1.Log
                .Warn("LevelPlay", 31, "ScanController.StartScan:当前编队实体为空")
        }
        static BHg(t, r) {
            r = this.xHg.get(r);
            if (!r) return !1;
            if (r.UpdateScanRadius(t * TimeUtil_1.TimeUtil.Millisecond * ModelManager_1.ModelManager.CharacterModel
                    .InverseSelfCenteredTimeDilation)) {
                if (r.IsScanComplete()) return (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity) &&
                    (TsGameplayBlueprintFunctionLibrary_1.default.SendScanSkillUseLogData(t.Id, r.HasTarget), r
                        .EndScan()), !1;
                r.ProcessNearbyEntities()
            }
            return !0
        }
        static OnTick(t) {
            var r = [];
            this.gW.Start();
            for (const e of this.xHg.values()) this.BHg(t, e.Id) || r.push(e.Id);
            for (const a of r) this.xHg.delete(a);
            this.gW.Stop()
        }
    }(exports.ScanController = ScanController)
    .xHg = new Map, ScanController.S6 = Stats_1.Stat.Create("ScanController.StartScan"), ScanController.gW = Stats_1
    .Stat.Create("ScanController.Tick");
//# sourceMappingURL=ScanController.js.map
