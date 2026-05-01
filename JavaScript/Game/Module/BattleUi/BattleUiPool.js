"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleUiPool = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiLayerType_1 = require("../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../Ui/UiLayer"),
    UiPrefabLoadModule_1 = require("../../Ui/UiPrefabLoadModule"),
    LguiUtil_1 = require("../Util/LguiUtil"),
    headStateConfigList = [{
        ResourceId: "UiItem_LittleMonsterState_Prefab",
        PreloadCount: 6
    }, {
        ResourceId: "UiItem_MingsutiState_Prefab",
        PreloadCount: 1
    }, {
        ResourceId: "UiItem_GuardianState_Prefab",
        PreloadCount: 1
    }, {
        ResourceId: "UiItem_EliteMonsterState_Prefab",
        PreloadCount: 4
    }, {
        ResourceId: "UiItem_DestructionState_Prefab",
        PreloadCount: 1
    }],
    bossHeadStateConfig = {
        ResourceId: "UiItem_BossState_Prefab",
        PreloadCount: 0
    },
    damageViewConfig = {
        ResourceId: "UiItem_DamageView_Prefab",
        PreloadCount: 21
    },
    buffItemConfig = {
        ResourceId: "UiItem_BuffItem_Prefab",
        PreloadCount: 5
    },
    environmentItemConfig = {
        ResourceId: "UiItem_BuffEnvironmentItem_Prefab",
        PreloadCount: 5
    },
    weaknessItemConfig = {
        ResourceId: "UiItem_FightBossConcertoState",
        PreloadCount: 5
    };
class BattleUiPoolElement {
    constructor() {
        this.ActorList = void 0, this.ExistMulti = !0, this.Actor = void 0
    }
    Clear() {
        for (const t of this.ActorList) ActorSystem_1.ActorSystem.Put("BattleUiPool.Clear", t);
        this.ActorList.length = 0, this.Actor = void 0
    }
}
class BattleUiPool {
    constructor() {
        this.WXe = new Map, this.KXe = new Map, this.QXe = new UiPrefabLoadModule_1.UiPrefabLoadModule, this.tZ = !1, this.XXe = void 0, this.$Xe = void 0, this.YXe = void 0, this.JXe = void 0
    }
    async Init() {
        if (!this.tZ) {
            if (!this.zXe()) return !1;
            await this.ZXe(), this.tZ = !0
        }
        return !0
    }
    zXe() {
        var t = UiLayer_1.UiLayer.WorldSpaceUiRootItem;
        if (!t?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "WorldSpaceUiRootItem为空"), !1;
        this.XXe = t;
        t = UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Pool);
        if (!t?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "PoolRoot为空"), !1;
        this.$Xe = t;
        t = UiLayer_1.UiLayer.UiRootItem;
        return t?.IsValid() ? (this.YXe = t, this.JXe = UiLayer_1.UiLayer.GetBattleViewUnit(0), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "UiRootItem为空"), !1)
    }
    async ZXe() {
        var t = [];
        for (const e of headStateConfigList) t.push(this.e$e(e, this.XXe));
        return t.push(this.e$e(bossHeadStateConfig, this.$Xe)), t.push(this.e$e(damageViewConfig, this.JXe)), t.push(this.e$e(buffItemConfig, this.YXe)), t.push(this.e$e(environmentItemConfig, this.YXe)), t.push(this.e$e(weaknessItemConfig, this.YXe)), await Promise.all(t), !0
    }
    async e$e(e, o) {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e.ResourceId),
            i = await this.QXe.LoadPrefabAsync(t, o, "BattleUi");
        if (!i?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "预加载Actor失败", ["resourceId", e.ResourceId]), !1;
        i.RootComponent.SetUIActive(!1);
        var t = new BattleUiPoolElement,
            r = (t.ExistMulti = 0 < e.PreloadCount, new Array);
        r.push(i);
        for (let t = 0; t < e.PreloadCount; t++) {
            var a = LguiUtil_1.LguiUtil.DuplicateActor(i, o);
            r.push(a)
        }
        return t.ActorList = r, t.Actor = i, this.WXe.set(e.ResourceId, t), !0
    }
    GetActor(t, e, o) {
        var i = this.WXe.get(t);
        if (i && !(i.ActorList.length <= 0)) {
            if (!i.ExistMulti) return (r = i.ActorList.pop()) ? (o && r.K2_AttachRootComponentTo(e), r) : void(Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "BattleUiPool重复获取单一预制体", ["resourceId", t]));
            if (1 < i.ActorList.length) {
                var r = i.ActorList.pop();
                if (r && r.IsValid()) return o && r.K2_AttachRootComponentTo(e), r;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 96, "BattleUiPool:Actor已无效", ["resourceId", t])
            }
            return LguiUtil_1.LguiUtil.DuplicateActor(i.ActorList[0], e)
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "BattleUiPool没有缓存该预制体", ["resourceId", t])
    }
    RecycleActor(t, e, o = !1) {
        var i = this.WXe.get(t);
        return i ? (e.RootComponent.SetUIActive(!1), o && e.K2_AttachRootComponentTo(this.$Xe), i.ExistMulti ? (i.ActorList.push(e), !0) : i.Actor !== e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "BattleUiPool Recycle单一预制体时，传进来的Actor不是缓存的Actor", ["resourceId", t]), e.IsValid() && UE.LGUIBPLibrary.DestroyActorWithHierarchy(e, !0), !1) : 0 !== i.ActorList.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "BattleUiPool重复Recycle单一预制体", ["resourceId", t]), !1) : (i.ActorList.push(e), !0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "BattleUiPool没有缓存该预制体", ["resourceId", t]), !1)
    }
    GetSrcActor(t) {
        var e = this.WXe.get(t);
        if (e?.Actor) return e.Actor;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "BattleUiPool没有缓存该预制体", ["resourceId", t])
    }
    GetHeadStateView(t) {
        return this.GetActor(t, this.XXe, !1)
    }
    RecycleHeadStateView(t, e, o = !1) {
        return !this.tZ || this.RecycleActor(t, e, o)
    }
    GetDamageView() {
        return this.GetActor(damageViewConfig.ResourceId, this.JXe, !1)
    }
    RecycleDamageView(t) {
        return this.tZ ? this.RecycleActor(damageViewConfig.ResourceId, t) : (ActorSystem_1.ActorSystem.Put("BattleUiPool.RecycleDamageView", t), !0)
    }
    GetBuffItem(t) {
        return this.GetActor(buffItemConfig.ResourceId, t, !0)
    }
    RecycleBuffItem(t) {
        return this.tZ ? this.RecycleActor(buffItemConfig.ResourceId, t, !0) : (ActorSystem_1.ActorSystem.Put("BattleUiPool.RecycleBuffItem", t), !0)
    }
    GetEnvironmentItem(t) {
        return this.GetActor(environmentItemConfig.ResourceId, t, !0)
    }
    RecycleEnvironmentItem(t) {
        return this.tZ ? this.RecycleActor(environmentItemConfig.ResourceId, t, !0) : (ActorSystem_1.ActorSystem.Put("BattleUiPool.RecycleEnvironmentItem", t), !0)
    }
    GetWeaknessItem(t) {
        return this.GetActor(weaknessItemConfig.ResourceId, t, !0)
    }
    RecycleWeaknessItem(t) {
        return this.tZ ? this.RecycleActor(weaknessItemConfig.ResourceId, t, !0) : (ActorSystem_1.ActorSystem.Put("BattleUiPool.RecycleWeaknessItem", t), !0)
    }
    async LoadActorNoCache(t, e) {
        e = await this.QXe.LoadPrefabAsync(t, e, "BattleUi");
        if (e?.IsValid()) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "加载Actor失败", ["", t])
    }
    async LoadActor(t, e) {
        var o, i = void 0;
        let r = this.WXe.get(t);
        return r ? this.t$e(r, e) : (i = await this.QXe.LoadPrefabAsync(t, this.$Xe, "BattleUi"))?.IsValid() ? ((r = this.WXe.get(t)) ? ActorSystem_1.ActorSystem.Put("BattleUiPool.LoadActor", i) : (r = new BattleUiPoolElement, this.WXe.set(t, r), (o = new Array).push(i), r.ActorList = o, r.Actor = i, this.WXe.set(t, r)), this.t$e(r, e)) : void(Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "加载Actor失败", ["", t]))
    }
    t$e(t, e) {
        var o;
        return 1 < t.ActorList.length ? ((o = t.ActorList.pop()).K2_AttachRootComponentTo(e), o) : LguiUtil_1.LguiUtil.DuplicateActor(t.Actor, e)
    }
    RecycleActorByPath(t, e, o = !1) {
        return this.tZ && ((t = this.WXe.get(t)) ? (t.ActorList.push(e), e.RootComponent.SetUIActive(!1), o && e.K2_AttachRootComponentTo(this.$Xe)) : ActorSystem_1.ActorSystem.Put("BattleUiPool.RecycleActorByPath", e)), !0
    }
    async LoadSingleActorByPath(t, e) {
        let o = this.KXe.get(t);
        return o ? (o.K2_AttachRootComponentTo(e), o) : (o = await this.QXe.LoadPrefabAsync(t, e))?.IsValid() ? (this.KXe.set(t, o), o) : void(Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "加载Actor失败", ["", t]))
    }
    RecycleSingleActor(t, e = !1) {
        return this.tZ && (t.RootComponent.SetUIActive(!1), e) && t.K2_AttachRootComponentTo(this.$Xe), !0
    }
    async PreloadSingleActorByPath(t, e) {
        t = await this.LoadSingleActorByPath(t, e);
        return t && this.RecycleSingleActor(t), !0
    }
    Clear() {
        this.QXe.Clear();
        for (const t of this.WXe.values()) t.Clear();
        this.WXe.clear();
        for (const e of this.KXe.values()) ActorSystem_1.ActorSystem.Put("BattleUiPool.Clear", e);
        this.KXe.clear(), this.tZ = !1, this.XXe = void 0, this.$Xe = void 0, this.YXe = void 0
    }
}
exports.BattleUiPool = BattleUiPool;
//# sourceMappingURL=BattleUiPool.js.map