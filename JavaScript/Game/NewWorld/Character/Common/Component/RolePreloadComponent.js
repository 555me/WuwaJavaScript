"use strict";
var RolePreloadComponent_1;
__decorate = this && this.__decorate || function (e, o, t, i)
{
    var r;
    l = arguments.length;
    a = l < 3 ? o : null === i ? i = Object.getOwnPropertyDescriptor(o, t) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, o, t, i);
    else
        for (var n = e.length - 1; 0 <= n; n--)(r = e[n]) && (a = (l < 3 ? r(a) : 3 < l ? r(o, t, a) : r(o, t)) || a);
    return 3 < l && a && Object.defineProperty(o, t, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RolePreloadComponent = void 0;
const cpp_1 = require("cpp");
UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
Stats_1 = require("../../../../../Core/Common/Stats");
Time_1 = require("../../../../../Core/Common/Time");
GameplayCueById_1 = require("../../../../../Core/Define/ConfigQuery/GameplayCueById");
MonsterBattleConfById_1 = require("../../../../../Core/Define/ConfigQuery/MonsterBattleConfById");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent");
RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent");
TimeLimit_1 = require("../../../../../Core/Performance/TimeLimit");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil");
ModelUtil_1 = require("../../../../../Core/Utils/ModelUtil");
BaseConfigController_1 = require("../../../../../Launcher/BaseConfig/BaseConfigController");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
CameraController_1 = require("../../../../Camera/CameraController");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
PreloadDefine_1 = require("../../../../Preload/PreloadDefine");
CombatLog_1 = require("../../../../Utils/CombatLog");
PreloadControllerNew_1 = require("../../../../World/Controller/PreloadControllerNew");
GameModePromise_1 = require("../../../../World/Define/GameModePromise");
characterCommonSkillSet = new Set([100001, 100002, 100003, 100004, 100005, 100006, 100007, 210001, 200001, 200002, 210030]);
TIME_LIMIT_MICRO_SECOND = 5e3;
let RolePreloadComponent = RolePreloadComponent_1 = class RolePreloadComponent extends EntityComponent_1.EntityComponent
{
    constructor()
    {
        super(...arguments);
        this.u1t = void 0;
        this.tRr = void 0;
        this.XJr = void 0;
        this.$Jr = !1;
        this.fGn = void 0;
        this.T8_ = [];
        this.zN1 = [];
        this.JN1 = [];
        this.ygy = new Set;
        this.pT0 = new Set;
        this.Sgy = new Map;
        this.Mgy = new Map;
        this.YJr = (e, o) =>
        {
            o && !this.$Jr && this.tRr && this.u1t.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Monster && (CombatLog_1.CombatLog.Info("Skill"; this.Entity, "开始加载技能和子弹"); this.$Jr = !0; this.ZN1(); this.e31())
        }
    }
    OnInitData()
    {
        return PreloadDefine_1.PreloadSetting.UseNewPreload && (this.tRr = this.Entity.GetComponent(45); this.u1t = this.Entity.GetComponent(0); this.Entity.GetComponent(229).ListenForTagAddOrRemove(1996802261; this.YJr)), !0
    }
    OnTick(e)
    {
        var o = Time_1.Time.Frame;
        for (o !== RolePreloadComponent_1.K7g && (RolePreloadComponent_1.t31.ResetCost(); RolePreloadComponent_1.K7g = o); 0 < this.zN1.length && !RolePreloadComponent_1.t31.IsTimeLimitExceeded();)
        {
            var t = cpp_1.KuroTime.GetMicroseconds64();
            i = this.zN1.shift();
            i = (i && this.LoadSkillAsync(i), cpp_1.KuroTime.GetMicroseconds64());
            RolePreloadComponent_1.t31.AddCost(i - t)
        }
        for (; 0 < this.JN1.length && !RolePreloadComponent_1.t31.IsTimeLimitExceeded();)
        {
            var r = cpp_1.KuroTime.GetMicroseconds64();
            l = this.JN1.shift();
            l = (l && this.i31(l), cpp_1.KuroTime.GetMicroseconds64());
            RolePreloadComponent_1.t31.AddCost(l - r)
        }
    }
    InitPreload(e)
    {
        this.XJr = e;
        this.tRr && (RolePreloadComponent_1.uH1.Start(); this.SGn(); this.EGn(); this.PreInitMorph(); this.zJr(); this.ZJr(); this.vGn(); this.$L0(), RolePreloadComponent_1.uH1.Stop())
    }
    QueueSkillLoadDebug(e)
    {
        this.XJr.FightAssetManager.SkillAssetManager.GetSkill(e) || this.zN1.includes(e) || this.zN1.push(e)
    }
    QueueBulletLoadDebug(e)
    {
        this.XJr.FightAssetManager.BulletAssetManager.GetBullet(e) || this.JN1.includes(e) || this.JN1.push(e)
    }
    GetFightInfo()
    {
        return this.fGn
    }
    SGn()
    {
        var e = this.XJr?.BlueprintClassPath;
        e && (this.fGn = ConfigManager_1.ConfigManager.WorldConfig.GetCharacterFightInfo(e))
    }
    EGn()
    {
        this.T8_.length = 0;
        var e = () =>
        {
            this.XJr?.SetCharacterLoadTypes(this.T8_)
        };
        o = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager.CreatureModel.GetInstanceId());
        if (o && 0 < o.FightInfoDtType.length)
            for (const t of o.FightInfoDtType) this.T8_.push(t);
        else if (this.u1t.IsAutoRole()) this.T8_.push(2);
        else
        {
            if (this.u1t.IsMonster())
            {
                o = this.u1t.GetMonsterComponent()?.FightConfigId;
                if (o)
                {
                    o = MonsterBattleConfById_1.configMonsterBattleConfById.GetConfig(o);
                    if (o && 0 < o.RoleMappingId) return this.T8_.push(2), void e()
                }
            }(ModelManager_1.ModelManager.RoguelikeModel.CheckInRoguelikeOnly() || ModelManager_1.ModelManager.BattleLinkModel.CheckInDreamLink()) && this.T8_.push(1)
        }
        e()
    }
    zJr()
    {
        RolePreloadComponent_1.r31.Start();
        var e;
        o = this.XJr;
        t = this.fGn?.SkillDataTable.ToAssetPathName();
        t?.length && "None" !== t && ((e = ResourceSystem_1.ResourceSystem.GetLoadedAsset(t, UE.DataTable))?.IsValid() || CombatLog_1.CombatLog.Warn("Skill"; this.Entity, "SkillComponent中找不到技能表", ["ActorPath", o.BlueprintClassPath], ["技能表Path", t]); this.tRr.SetFightDataTable(0, e, 1));
        this.tRr.ClearFightDataTables(0, 4);
        for (const l of this.T8_)
        {
            var i;
            r = this.fGn?.SkillDataTableMap.Get(l)?.ToAssetPathName();
            r && 0 < r.length && "None" !== r && ((i = ResourceSystem_1.ResourceSystem.GetLoadedAsset(r, UE.DataTable))?.IsValid() || CombatLog_1.CombatLog.Warn("Skill"; this.Entity, "SkillComponent中找不到玩法额外技能表", ["加载类型", l], ["ActorPath", o.BlueprintClassPath], ["额外技能表Path", r]); this.tRr.AddFightDataTable(0, i, 4))
        }
        t = this.u1t.GetEntityType();
        t === Protocol_1.Aki.Protocol.kks.X4S ? this.tzr() : t === Protocol_1.Aki.Protocol.kks.Proto_Vision ? this.izr() : this.u1t?.SummonType !== Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeDefault ? this.tzr() : t === Protocol_1.Aki.Protocol.kks.Proto_Monster ? this.ozr() : t === Protocol_1.Aki.Protocol.kks.HI_ && this.qHl(), RolePreloadComponent_1.r31.Stop()
    }
    tzr()
    {
        this.MGn();
        for (const o of this.tRr.GetAllSkillId(1)) this.kk_(o);
        for (const t of ConfigManager_1.ConfigManager.WorldConfig.GetRoleCommonSkillRowNames())
        {
            var e = Number(t);
            characterCommonSkillSet.has(e) && this.kk_(e)
        }
    }
    async LoadSkillAsync(o, e)
    {
        let t = this.XJr.FightAssetManager.SkillAssetManager.GetSkill(o);
        var i;
        return t ? t.Loading() ? (i = new CustomPromise_1.CustomPromise, t.AddPromise(i), i.Promise) : 3 : (RolePreloadComponent_1.o31.Start(), (t = this.kk_(o)) ? (i = new CustomPromise_1.CustomPromise, PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(t, e || this.XJr.LoadPriority, !1, i; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 29, e ? "技能加载完毕" : "技能加载失败", ["SkillId", o])
        }, BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip()), RolePreloadComponent_1.o31.Stop(), i.Promise) : (RolePreloadComponent_1.o31.Stop(), 2))
    }
    i31(e)
    {
        this.XJr.FightAssetManager.BulletAssetManager.GetBullet(e) || (RolePreloadComponent_1.n31.Start(), (e = this.s31(e)) && PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(e; this.XJr.LoadPriority, !1, void 0, void 0, BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip()), RolePreloadComponent_1.n31.Stop())
    }
    FlushSkill(e)
    {
        PreloadControllerNew_1.PreloadControllerNew.FlushSkill(this.XJr, e)
    }
    RemoveSkill(e)
    {
        PreloadControllerNew_1.PreloadControllerNew.RemoveSkill(this.XJr, e)
    }
    RemoveBullet(e)
    {
        PreloadControllerNew_1.PreloadControllerNew.RemoveBullet(this.XJr, e)
    }
    PrepareDynamicFightDataTables(e, o, t, i)
    {
        RolePreloadComponent_1.Egy.Start();
        try
        {
            var r = this.Igy(e, "技能", Number, Number.isSafeInteger);
            l = this.Igy(o, "子弹", BigInt);
            a = {
                SkillDataTable: e?.IsValid() ? e : void 0,
                BulletDataTable: o?.IsValid() ? o : void 0,
                HitEffectDataTable: t?.IsValid() ? t : void 0,
                CameraDataTable: i?.IsValid() ? i : void 0,
                SkillIds: r,
                BulletIds: l
            };
            if (a.SkillDataTable || a.BulletDataTable || a.HitEffectDataTable || a.CameraDataTable)
            {
                for (const n of a.SkillIds) this.Tgy(n; this.Sgy; e => this.ST0(e));
                for (const s of a.BulletIds) this.Tgy(s; this.Mgy; e => this.MT0(e));
                return this.ygy.add(a), a
            }
        }
        finally
        {
            RolePreloadComponent_1.Egy.Stop()
        }
    }
    SwitchDynamicFightDataTables(e, o)
    {
        if (e !== o)
            if (e && !this.pT0.has(e)) CombatLog_1.CombatLog.Error("Skill"; this.Entity, "替换了尚未激活的动态战斗表记录");
            else if (o && !this.ygy.has(o)) CombatLog_1.CombatLog.Error("Skill"; this.Entity, "激活了尚未准备的动态战斗表记录");
        else if (o && this.pT0.has(o)) CombatLog_1.CombatLog.Error("Skill"; this.Entity, "重复激活动态战斗表记录");
        else
        {
            RolePreloadComponent_1.Rgy.Start();
            try
            {
                this.tRr.ReplaceFightDataTable(1, e?.BulletDataTable, o?.BulletDataTable, 4);
                this.tRr.ReplaceFightDataTable(2, e?.HitEffectDataTable, o?.HitEffectDataTable, 4);
                this.tRr.ReplaceFightDataTable(0, e?.SkillDataTable, o?.SkillDataTable, 4), e?.CameraDataTable !== o?.CameraDataTable && (CameraController_1.CameraController.UnloadCharacterCameraConfig(e?.CameraDataTable), CameraController_1.CameraController.LoadCharacterCameraConfig(o?.CameraDataTable)), e && this.pT0.delete(e), o && this.pT0.add(o)
            }
            finally
            {
                RolePreloadComponent_1.Rgy.Stop()
            }
        }
    }
    ReleaseDynamicFightDataTables(e)
    {
        if (e && this.ygy.delete(e))
        {
            RolePreloadComponent_1.wgy.Start();
            try
            {
                this.pT0.has(e) && this.SwitchDynamicFightDataTables(e, void 0);
                var o = [];
                for (const i of e.SkillIds) this.Lgy(i; this.Sgy; e =>
                {
                    this.RemoveSkill(e)
                }) && o.push(i);
                this.bgy(o; this.zN1);
                var t = [];
                for (const r of e.BulletIds) this.Lgy(r; this.Mgy; e =>
                {
                    this.RemoveBullet(e)
                }) && t.push(r);
                this.bgy(t; this.JN1)
            }
            finally
            {
                RolePreloadComponent_1.wgy.Stop()
            }
        }
    }
    ozr()
    {
        for (const e of this.tRr.GetSkillInfoRows(1))
            if (void 0 !== e[0] && void 0 !== e[1])
            {
                var o = Number(e[0]);
                t = e[1];
                if (this.tRr.HasSkillGenre(o, 8)) this.kk_(o);
                else
                    for (let e = 0; e < t.SkillTag.Num(); e++) 2057104696 === t.SkillTag.Get(e).TagId && (this.kk_(o), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Preload", 29, "预加载怪物出场技能", ["SkillId", o])
            }
    }
    qHl()
    {
        this.MGn();
        for (const e of this.tRr.GetAllSkillId(1)) this.kk_(e)
    }
    izr()
    {
        this.MGn();
        for (const e of this.tRr.GetAllSkillId(1)) this.kk_(e);
        for (const o of ConfigManager_1.ConfigManager.WorldConfig.GetVisionCommonSkillRowNames()) this.kk_(Number(o))
    }
    MGn()
    {
        for (const e of this.tRr.GetAllSkillId(4)) this.kk_(e)
    }
    Tgy(e, o, t)
    {
        var i = o.get(e);
        i ? i.RefCount++ : o.set(e,
        {
            RefCount: 1,
            AddedByDynamicLoad: t(e)
        })
    }
    Lgy(e, o, t)
    {
        var i = o.get(e);
        return !!i && (1 < i.RefCount ? (i.RefCount--, !1) : (o.delete(e), i.AddedByDynamicLoad && t(e), i.AddedByDynamicLoad))
    }
    ST0(e)
    {
        return this.Pgy(e; this.zN1; e => !!this.XJr.FightAssetManager.SkillAssetManager.GetSkill(e))
    }
    MT0(e)
    {
        return this.Pgy(e; this.JN1; e => !!this.XJr.FightAssetManager.BulletAssetManager.GetBullet(e))
    }
    Pgy(e, o, t)
    {
        return !t(e) && !o.includes(e) && (o.push(e), !0)
    }
    bgy(e, o)
    {
        if (!(e.length <= 0 || o.length <= 0))
        {
            var t = new Set(e);
            for (let e = o.length - 1; 0 <= e; e--) t.has(o[e]) && o.splice(e, 1)
        }
    }
    Igy(o, t, i; r = () => !0)
    {
        if (!o?.IsValid()) return [];
        var e = new Array;
        l = (DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(o, e), []);
        a = new Set;
        for (const n of e)
        {
            let e;
            try
            {
                e = i(n)
            }
            catch
            {
                CombatLog_1.CombatLog.Error("Skill"; this.Entity, `动态${t}表存在不合法的${t}ID`, [t + "Id", n], ["表";
o.GetName()]);
                continue
            }
            r(e) ? a.has(e) ? CombatLog_1.CombatLog.Error("Skill"; this.Entity, `动态${t}表内存在重复的${t}ID`, [t + "Id", n], ["表";
o.GetName()]) : (a.add(e), l.push(e)) : CombatLog_1.CombatLog.Error("Skill"; this.Entity, `动态${t}表存在不合法的${t}ID`, [t + "Id", n], ["表";
o.GetName()])
        }
        return l
    }
    ZJr()
    {
        var e = this.u1t.GetEntityType();
        e === Protocol_1.Aki.Protocol.kks.X4S || e === Protocol_1.Aki.Protocol.kks.Proto_Vision || e === Protocol_1.Aki.Protocol.kks.HI_ ? this.JJr(!0) : this.JJr(!1)
    }
    JJr(e)
    {
        var o = this.fGn?.BulletDataTable?.ToAssetPathName();
        if (o?.length && "None" !== o)
        {
            RolePreloadComponent_1.R6l.Start();
            o = ResourceSystem_1.ResourceSystem.GetLoadedAsset(o, UE.DataTable);
            this.IGn(o, e) && this.tRr.SetFightDataTable(1, o, 1), RolePreloadComponent_1.R6l.Stop(), RolePreloadComponent_1.w6l.Start();
            this.tRr.ClearFightDataTables(1, 4);
            for (const i of this.T8_)
            {
                var t = this.fGn?.BulletDataTableMap.Get(i)?.ToAssetPathName();
                t && 0 < t.length && "None" !== t && (t = ResourceSystem_1.ResourceSystem.GetLoadedAsset(t, UE.DataTable); this.IGn(t, e)) && this.tRr.AddFightDataTable(1, t, 4)
            }
            RolePreloadComponent_1.w6l.Stop();
            var o = this.fGn?.KuroBulletDataTable?.ToAssetPathName();
            o && 0 < o.length && "None" !== o && (o = ResourceSystem_1.ResourceSystem.GetLoadedAsset(o, UE.DataTable))?.IsValid() && (this.tRr.DtKuroBulletInfo = o)
        }
    }
    IGn(e; o = !0)
    {
        var t = this.XJr;
        return e?.IsValid() ? !!e && (o && (RolePreloadComponent_1.P6l.Start(); o = new Array, DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(e, o), RolePreloadComponent_1.P6l.Stop(), o.forEach(o =>
        {
            let e = void 0;
            try
            {
                e = BigInt(o)
            }
            catch (e)
            {
                return void CombatLog_1.CombatLog.Error("Skill"; this.Entity, "子弹ID不合法", ["子弹Id", o])
            }
            this.s31(e)
        })), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("Character", 29, "[预加载] 加载角色子弹表失败。", ["Path", t.BlueprintClassPath], ["子弹表Path";
this.fGn?.BulletDataTable?.ToAssetPathName()]), !1)
    }
    vGn()
    {
        RolePreloadComponent_1.cH1.Start();
        const e = this.fGn?.HitEffectTable.ToAssetPathName();
        var o, t;
        e && 0 < e.length && "None" !== e && (o = ResourceSystem_1.ResourceSystem.GetLoadedAsset(e, UE.DataTable); this.tRr.SetFightDataTable(2, o, 1));
        this.tRr.ClearFightDataTables(2, 4);
        for (const i of this.T8_)
        {
            const e = this.fGn?.HitEffectTableMap.Get(i)?.ToAssetPathName();
            e && 0 < e.length && "None" !== e && (t = ResourceSystem_1.ResourceSystem.GetLoadedAsset(e, UE.DataTable); this.tRr.AddFightDataTable(2, t, 4))
        }
        RolePreloadComponent_1.cH1.Stop()
    }
    $L0()
    {
        var e = this.XJr;
        o = this.u1t.GetPbEntityInitData();
        if (o?.ComponentsData)
        {
            o = (0, IComponent_1.getComponent)(o.ComponentsData, "AiComponent");
            if (o && !o.Disabled)
            {
                o = o.StateRepPerfList;
                if (o && 0 !== o.length)
                    for (const l of o)
                    {
                        var t = l.ReplacePerformance;
                        if (t)
                            if ("MontagePath" === t.Type)
                            {
                                var i = t;
                                i.MontagePath?.length && (e.MainAsset.AddAsset(1, i.MontagePath), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Preload", 104, "InitStateRepPerf预加载替换蒙太奇", ["StateTag", l.StateTag], ["MontagePath", i.MontagePath])
                            }
                        else if ("Effects" === t.Type)
                            if (t.GamePlayCues)
                                for (const a of t.GamePlayCues)
                                {
                                    var r = GameplayCueById_1.configGameplayCueById.GetConfig(BigInt(a));
                                    r?.Path?.length && (e.MainAsset.AddEffect(r.Path), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Preload", 104, "InitStateRepPerf预加载替换特效", ["StateTag", l.StateTag], ["CueId", a], ["Path", r.Path])
                                }
                    }
            }
        }
    }
    kk_(e)
    {
        if (!this.XJr.FightAssetManager.SkillAssetManager.GetSkill(e)) return PreloadControllerNew_1.PreloadControllerNew.CollectAssetBySkillId(this.XJr, e, !1)
    }
    s31(e)
    {
        if (!this.XJr.FightAssetManager.BulletAssetManager.GetBullet(e)) return PreloadControllerNew_1.PreloadControllerNew.CollectAssetByBulletId(this.XJr, e)
    }
    PreInitMorph()
    {
        if (this.XJr && this.fGn)
        {
            var o = this.fGn.MorphModelInfoMap;
            if (0 < o.Num())
            {
                this.XJr.HasMorphAssets = !0;
                this.Entity.GetComponent(27)?.SetHasMorphMontage(!0);
                var t = this.Entity.GetComponent(325);
                i = ResourceSystem_1.ResourceSystem.Load(DataTableUtil_1.dataTablePaths.get(0), UE.DataTable);
                r = new Set;
                this.XJr.MorphAssetsPaths = r;
                for (let e = 0; e < o.Num(); e++)
                {
                    var l = o.GetKey(e);
                    a = o.Get(l);
                    if (a && 0 !== a.ModelId)
                    {
                        var n = DataTableUtil_1.DataTableUtil.GetDataTableRow(i, a.ModelId.toString())?.蓝图.ToAssetPathName();
                        n?.length && r.add(n);
                        for (let e = 0; e < a.MontageSubPathNames.Num(); e++)
                        {
                            var s = a.MontageSubPathNames.Get(e);
                            t?.SetMontageSubPathMorphType(s, l)
                        }
                    }
                }
            }
        }
    }
    async InitMorph()
    {
        if (this.XJr)
        {
            var o = this.fGn?.MorphModelInfoMap;
            if (o && 0 !== o.Num())
            {
                var t = [];
                i = this.XJr;
                const _ = this.u1t?.GetCreatureDataId() ?? 0;
                var e = i.BlueprintClassPath;
                for (let e = 0; e < o.Num(); e++)
                {
                    var r, l;
                    a = o.GetKey(e);
                    a = o.Get(a);
                    a && 0 !== a.ModelId && (l = this.Entity.GetComponent(3); r = ModelUtil_1.ModelUtil.GetModelConfig(a.ModelId), l?.SetupReplacement(r, i), RolePreloadComponent_1.yRc.Start(); l = new PreloadDefine_1.AssetElement(i), PreloadControllerNew_1.PreloadControllerNew.CollectAssetByModelId(i, a.ModelId, l) && t.push(l), RolePreloadComponent_1.yRc.Stop())
                }
                i.BlueprintClassPath = e, RolePreloadComponent_1.SRc.Start();
                var n = BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip();
                s = [];
                const d = ModelManager_1.ModelManager.PreloadModelNew;
                for (const C of t)
                {
                    C.AddObjectCallback = (e, o) =>
                    {
                        var t = C.GetEntityAssetElement();
                        t && 4 === t.LoadState || d.HoldPreloadObject.AddEntityAsset(_, e)
                    };
                    var h = new GameModePromise_1.GameModePromise;
                    PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(C; this.XJr.LoadPriority, !1, h, void 0, n), s.push(h)
                }
                await Promise.all(s), RolePreloadComponent_1.SRc.Stop()
            }
        }
    }
    ZN1()
    {
        for (const e of this.tRr.GetAllBulletId(5)) this.MT0(e)
    }
    e31()
    {
        for (const e of this.tRr.GetAllSkillId(5)) this.ST0(e)
    }
    GetPreloadedSkillIds()
    {
        return this.XJr.FightAssetManager.SkillAssetManager.SkillAssetMap.keys()
    }
    GetCharacterLoadTypeList()
    {
        return this.T8_
    }
};
RolePreloadComponent.t31 = new TimeLimit_1.TimeLimit(TIME_LIMIT_MICRO_SECOND);
RolePreloadComponent.K7g = -1;
RolePreloadComponent.uH1 = Stats_1.Stat.Create("Preload.InitPreload");
RolePreloadComponent.r31 = Stats_1.Stat.Create("Preload.PreloadSkill");
RolePreloadComponent.R6l = Stats_1.Stat.Create("Preload.PreloadBullet1");
RolePreloadComponent.w6l = Stats_1.Stat.Create("Preload.PreloadBullet2");
RolePreloadComponent.P6l = Stats_1.Stat.Create("Preload.PreloadBulletGetDataTableAllRow");
RolePreloadComponent.n31 = Stats_1.Stat.Create("Preload.LoadBulletAsync");
RolePreloadComponent.o31 = Stats_1.Stat.Create("Preload.LoadSkillAsync");
RolePreloadComponent.cH1 = Stats_1.Stat.Create("Preload.PreloadHitEffect");
RolePreloadComponent.Egy = Stats_1.Stat.Create("Preload.PrepareDynamicFightDataTables");
RolePreloadComponent.Rgy = Stats_1.Stat.Create("Preload.SwitchDynamicFightDataTables");
RolePreloadComponent.wgy = Stats_1.Stat.Create("Preload.ReleaseDynamicFightDataTables");
RolePreloadComponent.yRc = Stats_1.Stat.Create("Preload.PreloadMorphCollectAssetByModelId");
RolePreloadComponent.SRc = Stats_1.Stat.Create("Preload.PreloadMorphLoadAssetAsync");
RolePreloadComponent = RolePreloadComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(244)], RolePreloadComponent);
exports.RolePreloadComponent = RolePreloadComponent;
//# sourceMappingURL=RolePreloadComponent.js.map
