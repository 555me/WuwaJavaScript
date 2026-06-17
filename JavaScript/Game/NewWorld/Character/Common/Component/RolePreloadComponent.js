"use strict";
var RolePreloadComponent_1, __decorate = this && this.__decorate || function (e, o, t, r) {
    var i, l = arguments.length,
        a = l < 3 ? o : null === r ? r = Object.getOwnPropertyDescriptor(o, t) : r;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, o, t, r);
    else
        for (var n = e.length - 1; 0 <= n; n--)(i = e[n]) && (a = (l < 3 ? i(a) : 3 < l ? i(o, t, a) : i(o, t)) ||
            a);
    return 3 < l && a && Object.defineProperty(o, t, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RolePreloadComponent = void 0;
const cpp_1 = require("cpp"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    Time_1 = require("../../../../../Core/Common/Time"),
    MonsterBattleConfById_1 = require("../../../../../Core/Define/ConfigQuery/MonsterBattleConfById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    TimeLimit_1 = require("../../../../../Core/Performance/TimeLimit"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil"),
    ModelUtil_1 = require("../../../../../Core/Utils/ModelUtil"),
    BaseConfigController_1 = require("../../../../../Launcher/BaseConfig/BaseConfigController"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    PreloadDefine_1 = require("../../../../Preload/PreloadDefine"),
    CombatLog_1 = require("../../../../Utils/CombatLog"),
    PreloadControllerNew_1 = require("../../../../World/Controller/PreloadControllerNew"),
    GameModePromise_1 = require("../../../../World/Define/GameModePromise"),
    characterCommonSkillSet = new Set([100001, 100002, 100003, 100004, 100005, 100006, 100007, 210001, 200001, 200002,
        210030
    ]),
    TIME_LIMIT_MICRO_SECOND = 5e3;
let RolePreloadComponent = RolePreloadComponent_1 = class RolePreloadComponent extends EntityComponent_1
.EntityComponent {
    constructor() {
        super(...arguments), this.u1t = void 0, this.tRr = void 0, this.XJr = void 0, this.$Jr = !1, this.fGn =
            void 0, this.T8_ = [], this.zN1 = [], this.JN1 = [], this.PreloadSkillIds = new Set, this.YJr = (e,
                o) => {
                o && !this.$Jr && this.tRr && this.u1t.GetEntityType() === Protocol_1.Aki.Protocol.kks
                    .Proto_Monster && (CombatLog_1.CombatLog.Warn("Skill", this.Entity, "开始加载技能和子弹"), this
                        .$Jr = !0, this.ZN1(), this.e31())
            }
    }
    OnInitData() {
        return PreloadDefine_1.PreloadSetting.UseNewPreload && (this.tRr = this.Entity.GetComponent(44), this
            .u1t = this.Entity.GetComponent(0), this.Entity.GetComponent(221)
            .ListenForTagAddOrRemove(1996802261, this.YJr)), !0
    }
    OnTick(e) {
        var o = Time_1.Time.Frame;
        for (o !== RolePreloadComponent_1.K7g && (RolePreloadComponent_1.t31.ResetCost(), RolePreloadComponent_1
                .K7g = o); 0 < this.zN1.length && !RolePreloadComponent_1.t31.IsTimeLimitExceeded();) {
            var t = cpp_1.KuroTime.GetMicroseconds64(),
                r = this.zN1.shift(),
                r = (r && this.LoadSkillAsync(r), cpp_1.KuroTime.GetMicroseconds64());
            RolePreloadComponent_1.t31.AddCost(r - t)
        }
        for (; 0 < this.JN1.length && !RolePreloadComponent_1.t31.IsTimeLimitExceeded();) {
            var i = cpp_1.KuroTime.GetMicroseconds64(),
                l = this.JN1.shift(),
                l = (l && this.i31(l), cpp_1.KuroTime.GetMicroseconds64());
            RolePreloadComponent_1.t31.AddCost(l - i)
        }
    }
    InitPreload(e) {
        this.XJr = e, this.tRr && (RolePreloadComponent_1.uH1.Start(), this.SGn(), this.EGn(), this
            .PreInitMorph(), this.zJr(), this.ZJr(), this.dL0(), RolePreloadComponent_1.uH1.Stop())
    }
    GetFightInfo() {
        return this.fGn
    }
    SGn() {
        var e = this.XJr?.BlueprintClassPath;
        e && (this.fGn = ConfigManager_1.ConfigManager.WorldConfig.GetCharacterFightInfo(e))
    }
    EGn() {
        this.T8_.length = 0;
        var e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager
            .CreatureModel.GetInstanceId());
        if (e && 0 < e.FightInfoDtType.length)
            for (const o of e.FightInfoDtType) this.T8_.push(o);
        else if (this.u1t.IsAutoRole()) this.T8_.push(2);
        else {
            if (this.u1t.IsMonster()) {
                e = this.u1t.GetMonsterComponent()
                    ?.FightConfigId;
                if (e) {
                    e = MonsterBattleConfById_1.configMonsterBattleConfById.GetConfig(e);
                    if (e && 0 < e.RoleMappingId) return void this.T8_.push(2)
                }
            }(ModelManager_1.ModelManager.RoguelikeModel.CheckInRoguelikeOnly() || ModelManager_1.ModelManager
                .BattleLinkModel.CheckInDreamLink()) && this.T8_.push(1)
        }
    }
    zJr() {
        RolePreloadComponent_1.r31.Start();
        var e, o = this.XJr,
            t = this.fGn?.SkillDataTable.ToAssetPathName();
        t?.length && "None" !== t && ((e = ResourceSystem_1.ResourceSystem.GetLoadedAsset(t, UE.DataTable))
            ?.IsValid() || CombatLog_1.CombatLog.Warn("Skill", this.Entity, "SkillComponent中找不到技能表", [
                "ActorPath", o.BlueprintClassPath
            ], ["技能表Path", t]), this.tRr.DtSkillInfo = e);
        for (const l of this.T8_) {
            var r, i = this.fGn?.SkillDataTableMap.Get(l)
                ?.ToAssetPathName();
            i && 0 < i.length && "None" !== i && ((r = ResourceSystem_1.ResourceSystem.GetLoadedAsset(i, UE
                    .DataTable))
                ?.IsValid() || CombatLog_1.CombatLog.Warn("Skill", this.Entity, "SkillComponent中找不到玩法额外技能表",
                    ["加载类型", l], ["ActorPath", o.BlueprintClassPath], ["额外技能表Path", i]), r) && (this.tRr
                .DtSkillInfoExtraList || (this.tRr.DtSkillInfoExtraList = []), this.tRr.DtSkillInfoExtraList
                .push(r))
        }
        t = this.u1t.GetEntityType();
        t === Protocol_1.Aki.Protocol.kks.Proto_Player ? this.tzr() : t === Protocol_1.Aki.Protocol.kks
            .Proto_Vision ? this.izr() : this.u1t?.SummonType !== Protocol_1.Aki.Protocol.Summon.x3s
            .Proto_ESummonTypeDefault ? this.tzr() : t === Protocol_1.Aki.Protocol.kks.Proto_Monster ? this
            .ozr() : t === Protocol_1.Aki.Protocol.kks.HI_ && this.qHl(), RolePreloadComponent_1.r31.Stop()
    }
    tzr() {
        this.MGn();
        var e = new Array;
        DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(this.tRr.DtSkillInfo, e);
        for (const t of e) this.kk_(Number(t));
        for (const r of ConfigManager_1.ConfigManager.WorldConfig.GetRoleCommonSkillRowNames()) {
            var o = Number(r);
            characterCommonSkillSet.has(o) && this.kk_(o)
        }
    }
    async LoadSkillAsync(o, e) {
        let t = this.XJr.FightAssetManager.SkillAssetManager.GetSkill(o);
        var r;
        return t ? t.Loading() ? (r = new CustomPromise_1.CustomPromise, t.AddPromise(r), r.Promise) : 3 : (
            RolePreloadComponent_1.o31.Start(), (t = this.kk_(o)) ? (r = new CustomPromise_1.CustomPromise,
                PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(t, e || this.XJr.LoadPriority, !
                    1, r, e => {
                        e ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 4, "技能加载完毕", ["SkillId",
                            o]) : Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4, "技能加载失败", [
                            "SkillId", o
                        ])
                    }, BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip()),
                RolePreloadComponent_1.o31.Stop(), r.Promise) : (RolePreloadComponent_1.o31.Stop(), 2))
    }
    i31(e) {
        this.XJr.FightAssetManager.BulletAssetManager.GetBullet(e) || (RolePreloadComponent_1.n31.Start(), (e =
            this.s31(e)) && PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(e, this.XJr
            .LoadPriority, !1, void 0, void 0, BaseConfigController_1.BaseConfigController
            .GetIosAuditFirstDownloadTipWithSkip()), RolePreloadComponent_1.n31.Stop())
    }
    FlushSkill(e) {
        PreloadControllerNew_1.PreloadControllerNew.FlushSkill(this.XJr, e)
    }
    RemoveSkill(e) {
        PreloadControllerNew_1.PreloadControllerNew.RemoveSkill(this.XJr, e)
    }
    ozr() {
        if (this.tRr.DtSkillInfo) {
            var e = new Array;
            DataTableUtil_1.DataTableUtil.GetDataTableAllRowWithKeysFromTable(this.tRr.DtSkillInfo, e);
            for (const r of e)
                if (void 0 !== r[0] && void 0 !== r[1]) {
                    var o = Number(r[0]),
                        t = r[1];
                    if (t && 8 === t.SkillGenre) this.kk_(o);
                    else
                        for (let e = 0; e < t.SkillTag.Num(); e++) 2057104696 === t.SkillTag.Get(e)
                            .TagId && (this.kk_(o), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Preload", 4,
                                "预加载怪物出场技能", ["SkillId", o])
                }
        }
    }
    qHl() {
        this.MGn();
        var e = new Array;
        DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(this.tRr.DtSkillInfo, e);
        for (const o of e) this.kk_(Number(o))
    }
    izr() {
        this.MGn();
        var e = new Array;
        if (this.tRr.DtSkillInfo) {
            DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(this.tRr.DtSkillInfo, e);
            for (const o of e) this.kk_(Number(o))
        }
        for (const t of ConfigManager_1.ConfigManager.WorldConfig.GetVisionCommonSkillRowNames()) this.kk_(
            Number(t))
    }
    MGn() {
        var e = this.tRr.DtSkillInfoExtraList;
        if (e && !(e.length <= 0))
            for (const r of e) {
                var o = new Array;
                DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(r, o);
                for (const i of o) {
                    var t = Number(i);
                    this.kk_(t)
                }
            }
    }
    ZJr() {
        var e = this.u1t.GetEntityType();
        e === Protocol_1.Aki.Protocol.kks.Proto_Player || e === Protocol_1.Aki.Protocol.kks.Proto_Vision ||
            e === Protocol_1.Aki.Protocol.kks.HI_ ? this.JJr(!0) : this.JJr(!1), this.vGn()
    }
    JJr(e) {
        var o = this.fGn?.BulletDataTable?.ToAssetPathName();
        if (o?.length && "None" !== o) {
            RolePreloadComponent_1.R6l.Start();
            o = ResourceSystem_1.ResourceSystem.GetLoadedAsset(o, UE.DataTable);
            this.IGn(o, e) && (this.tRr.DtBulletInfo = o), RolePreloadComponent_1.R6l.Stop(),
                RolePreloadComponent_1.w6l.Start();
            for (const r of this.T8_) {
                var t = this.fGn?.BulletDataTableMap.Get(r)
                    ?.ToAssetPathName();
                t && 0 < t.length && "None" !== t && (t = ResourceSystem_1.ResourceSystem.GetLoadedAsset(t, UE
                    .DataTable), this.IGn(t, e)) && (this.tRr.DtBulletInfoExtraList || (this.tRr
                    .DtBulletInfoExtraList = []), this.tRr.DtBulletInfoExtraList.push(t))
            }
            RolePreloadComponent_1.w6l.Stop();
            var o = this.fGn?.KuroBulletDataTable?.ToAssetPathName();
            o && 0 < o.length && "None" !== o && (o = ResourceSystem_1.ResourceSystem.GetLoadedAsset(o, UE
                    .DataTable))
                ?.IsValid() && (this.tRr.DtKuroBulletInfo = o)
        }
    }
    IGn(e, o = !0) {
        var t = this.XJr;
        return e?.IsValid() ? !!e && (o && (RolePreloadComponent_1.P6l.Start(), o = new Array, DataTableUtil_1
            .DataTableUtil.GetDataTableAllRowNamesFromTable(e, o), RolePreloadComponent_1.P6l.Stop(), o
            .forEach(o => {
                let e = void 0;
                try {
                    e = BigInt(o)
                } catch (e) {
                    return void(Log_1.Log.CheckError() && Log_1.Log.Error("Editor", 4, "子弹ID不合法", [
                        "子弹Id", o
                    ]))
                }
                this.s31(e)
            })), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 4, "[预加载] 加载角色子弹表失败。", [
            "Path", t.BlueprintClassPath
        ], ["子弹表Path", this.fGn?.BulletDataTable?.ToAssetPathName()]), !1)
    }
    vGn() {
        RolePreloadComponent_1.cH1.Start();
        const e = this.fGn?.HitEffectTable.ToAssetPathName();
        var o, t;
        e && 0 < e.length && "None" !== e && (o = ResourceSystem_1.ResourceSystem.GetLoadedAsset(e, UE
            .DataTable), this.tRr.DtHitEffect = o);
        for (const r of this.T8_) {
            const e = this.fGn?.HitEffectTableMap.Get(r)
                ?.ToAssetPathName();
            e && 0 < e.length && "None" !== e && (t = ResourceSystem_1.ResourceSystem.GetLoadedAsset(e, UE
                    .DataTable), this.tRr.DtHitEffectExtraList || (this.tRr.DtHitEffectExtraList = []), this
                .tRr.DtHitEffectExtraList.push(t))
        }
        RolePreloadComponent_1.cH1.Stop()
    }
    dL0() {
        var e = this.XJr,
            o = this.u1t.GetPbEntityInitData();
        if (o?.ComponentsData) {
            o = (0, IComponent_1.getComponent)(o.ComponentsData, "AiComponent");
            if (o && !o.Disabled) {
                o = o.StateRepPerfList;
                if (o && 0 !== o.length)
                    for (const r of o) {
                        var t = r.ReplacePerformance;
                        t && "MontagePath" === t.Type && (t = t)
                            .MontagePath?.length && (e.MainAsset.AddAsset(1, t.MontagePath), Log_1.Log
                                .CheckDebug()) && Log_1.Log.Debug("Preload", 102, "InitStateRepPerf预加载替换蒙太奇", [
                                "StateTag", r.StateTag
                            ], ["MontagePath", t.MontagePath])
                    }
            }
        }
    }
    kk_(e) {
        var o;
        if (!this.PreloadSkillIds.has(e)) return (o = PreloadControllerNew_1.PreloadControllerNew
            .CollectAssetBySkillId(this.XJr, e, !1)) && this.PreloadSkillIds.add(e), o
    }
    s31(e) {
        return PreloadControllerNew_1.PreloadControllerNew.CollectAssetByBulletId(this.XJr, e)
    }
    PreInitMorph() {
        if (this.XJr && this.fGn) {
            var o = this.fGn.MorphModelInfoMap;
            if (0 < o.Num()) {
                this.XJr.HasMorphAssets = !0, this.Entity.GetComponent(27)
                    ?.SetHasMorphMontage(!0);
                var t = this.Entity.GetComponent(316),
                    r = ResourceSystem_1.ResourceSystem.Load(DataTableUtil_1.dataTablePaths.get(0), UE
                        .DataTable),
                    i = new Set;
                this.XJr.MorphAssetsPaths = i;
                for (let e = 0; e < o.Num(); e++) {
                    var l = o.GetKey(e),
                        a = o.Get(l);
                    if (a && 0 !== a.ModelId) {
                        var n = DataTableUtil_1.DataTableUtil.GetDataTableRow(r, a.ModelId.toString())
                            ?.蓝图.ToAssetPathName();
                        n?.length && i.add(n);
                        for (let e = 0; e < a.MontageSubPathNames.Num(); e++) {
                            var s = a.MontageSubPathNames.Get(e);
                            t?.SetMontageSubPathMorphType(s, l)
                        }
                    }
                }
            }
        }
    }
    async InitMorph() {
        if (this.XJr) {
            var o = this.fGn?.MorphModelInfoMap;
            if (o && 0 !== o.Num()) {
                var t = [],
                    r = this.XJr;
                const h = this.u1t?.GetCreatureDataId() ?? 0;
                var e = r.BlueprintClassPath;
                for (let e = 0; e < o.Num(); e++) {
                    var i, l, a = o.GetKey(e),
                        a = o.Get(a);
                    a && 0 !== a.ModelId && (l = this.Entity.GetComponent(3), i = ModelUtil_1.ModelUtil
                        .GetModelConfig(a.ModelId), l?.SetupReplacement(i, r), RolePreloadComponent_1.yRc
                        .Start(), l = new PreloadDefine_1.AssetElement(r), PreloadControllerNew_1
                        .PreloadControllerNew.CollectAssetByModelId(r, a.ModelId, l) && t.push(l),
                        RolePreloadComponent_1.yRc.Stop())
                }
                r.BlueprintClassPath = e, RolePreloadComponent_1.SRc.Start();
                var n = BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip(),
                    s = [];
                const d = ModelManager_1.ModelManager.PreloadModelNew;
                for (const C of t) {
                    C.AddObjectCallback = (e, o) => {
                        var t = C.GetEntityAssetElement();
                        t && 4 === t.LoadState || d.HoldPreloadObject.AddEntityAsset(h, e)
                    };
                    var _ = new GameModePromise_1.GameModePromise;
                    PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(C, this.XJr.LoadPriority, !1, _,
                        void 0, n), s.push(_)
                }
                await Promise.all(s), RolePreloadComponent_1.SRc.Stop()
            }
        }
    }
    ZN1() {
        for (const e of this.tRr.GetAllBulletId()) this.JN1.push(e)
    }
    e31() {
        for (const e of this.tRr.GetAllSkillId(5)) this.zN1.push(e)
    }
    GetCharacterLoadTypeList() {
        return this.T8_
    }
};
RolePreloadComponent.t31 = new TimeLimit_1.TimeLimit(TIME_LIMIT_MICRO_SECOND), RolePreloadComponent.K7g = -1,
    RolePreloadComponent.uH1 = Stats_1.Stat.Create("Preload.InitPreload"), RolePreloadComponent.r31 = Stats_1.Stat
    .Create("Preload.PreloadSkill"), RolePreloadComponent.R6l = Stats_1.Stat.Create("Preload.PreloadBullet1"),
    RolePreloadComponent.w6l = Stats_1.Stat.Create("Preload.PreloadBullet2"), RolePreloadComponent.P6l = Stats_1.Stat
    .Create("Preload.PreloadBulletGetDataTableAllRow"), RolePreloadComponent.n31 = Stats_1.Stat.Create(
        "Preload.LoadBulletAsync"), RolePreloadComponent.o31 = Stats_1.Stat.Create("Preload.LoadSkillAsync"),
    RolePreloadComponent.cH1 = Stats_1.Stat.Create("Preload.PreloadHitEffect"), RolePreloadComponent.yRc = Stats_1.Stat
    .Create("Preload.PreloadMorphCollectAssetByModelId"), RolePreloadComponent.SRc = Stats_1.Stat.Create(
        "Preload.PreloadMorphLoadAssetAsync"), RolePreloadComponent = RolePreloadComponent_1 = __decorate([(0,
        RegisterComponent_1.RegisterComponent)(236)], RolePreloadComponent), exports.RolePreloadComponent =
    RolePreloadComponent;
//# sourceMappingURL=RolePreloadComponent.js.map
