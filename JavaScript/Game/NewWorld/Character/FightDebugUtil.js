"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightDebugUtil = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
Net_1 = require("../../../Core/Net/Net");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
PreloadControllerNew_1 = require("../../World/Controller/PreloadControllerNew");
GameModePromise_1 = require("../../World/Define/GameModePromise");
class FightDebugUtil
{
    static LoadSkillFightDtDebug(t; e = 0)
    {
        var o = [];
        if (0 < e)
        {
            var r = EntitySystem_1.EntitySystem.Get(e);
            if (!r) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 36, "【debug】未找到指定entity", ["entityId", e]));
            o.push(r)
        }
        else
            for (const a of ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) a.IsInit && a.Entity && o.push(a.Entity);
        for (const i of o) this.LoadSkillFightDtNewPreload(i, t).then(() =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 36, "测试加载技能DT完成", ["entityId", i.Id], ["loadType", t])
        }; e =>
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 36, "加载技能DT失败", ["entityId", i.Id], ["loadType", t], ["error", e], ["stack", e instanceof Error ? e.stack : "no stack"])
        })
    }
    static async LoadSkillFightDtNewPreload(e, t)
    {
        var o = e.Id;
        if (this.HmS.has(o)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 36, "【debug】跳过重复加载技能DT(进行中)", ["entityId", o], ["loadType", t]);
        else
        {
            this.HmS.add(o);
            try
            {
                var r = e.GetComponent(0);
                a = e.GetComponent(45);
                i = e.GetComponent(230);
                n = e.GetComponent(231);
                l = e.GetComponent(242);
                s = e.GetComponent(1);
                g = ModelManager_1.ModelManager.PreloadModelNew.GetEntityAssetElement(r.GetCreatureDataId());
                if (g)
                {
                    var _ = UE.KismetSystemLibrary.Conv_ClassToSoftClassReference(s.Owner.GetClass());
                    d = UE.KismetSystemLibrary.Conv_SoftClassReferenceToString(_);
                    f = ConfigManager_1.ConfigManager.WorldConfig.GetCharacterFightInfo(d);
                    if (f)
                    {
                        var c = new Set(a.GetAllSkillId());
                        R = new Set(a.GetAllBulletId());
                        for (const T of c) l?.RemoveSkill(T);
                        for (const I of R) l?.RemoveBullet(I);
                        a.ClearFightDataTables(0, 4), a.ClearFightDataTables(1, 4), a.ClearFightDataTables(2, 4);
                        var y = new Set;
                        u = new Set;
                        v = 0 === t ? f.SkillDataTable.ToAssetPathName() : f.SkillDataTableMap.Get(t)?.ToAssetPathName();
                        if (v && 0 < v.length && "None" !== v)
                        {
                            var L = ResourceSystem_1.ResourceSystem.Load(v, UE.DataTable);
                            if (L)
                            {
                                a.AddFightDataTable(0, L, 4);
                                a.SetDebugFightDataTable(0, t, L);
                                var m = new Array;
                                DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(L, m);
                                for (const F of m)
                                {
                                    var h = Number(F);
                                    Number.isSafeInteger(h) && y.add(h)
                                }
                            }
                        }
                        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 36, "【debug】找不到指定类型技能DT", ["entityId", o], ["loadType", t]);
                        var D;
                        w = 0 === t ? f.HitEffectTable.ToAssetPathName() : f.HitEffectTableMap.Get(t)?.ToAssetPathName();
                        C = (w && 0 < w.length && "None" !== w && (D = ResourceSystem_1.ResourceSystem.Load(w, UE.DataTable), a.AddFightDataTable(2, D, 4)); 0 === t ? f.BulletDataTable.ToAssetPathName() : f.BulletDataTableMap.Get(t)?.ToAssetPathName());
                        if (C && 0 < C.length && "None" !== C)
                        {
                            var E = ResourceSystem_1.ResourceSystem.Load(C, UE.DataTable);
                            if (E)
                            {
                                a.AddFightDataTable(1, E, 4);
                                var N = new Array;
                                DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(E, N);
                                for (const B of N) u.add(BigInt(B))
                            }
                        }
                        for (const q of u) l?.QueueBulletLoadDebug(q);
                        var S = new GameModePromise_1.GameModePromise;
                        P = (PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(g.MainAsset, g.LoadPriority, !1, S), await S.Promise, []);
                        for (const p of y)
                        {
                            PreloadControllerNew_1.PreloadControllerNew.RemoveSkill(g, p);
                            var b;
                            M = PreloadControllerNew_1.PreloadControllerNew.CollectAllSkillAssetsBySkillIdForDebug(g, p, [t]);
                            U = (M && (b = new GameModePromise_1.GameModePromise, PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(M, 105, !1, b), P.push(b.Promise)); a.GetSkillInfo(p));
                            U && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 36, "【debug】加载指定类型的技能", ["skillId", p], ["loadType", t]), a.GiveSkillDebug(p), n?.AddSkillTriggerDebug(p, U), i?.InitSkillCdBySkillInfo(p, U))
                        }
                        await Promise.all(P)
                    }
                    else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 36, "找不到当前角色的FightInfo配置", ["actorPath", d])
                }
            }
            finally
            {
                this.HmS.delete(o)
            }
        }
    }
    static LoadFightDtDebug(e = 0)
    {
        var t = [];
        if (0 < e)
        {
            var o = EntitySystem_1.EntitySystem.Get(e);
            if (!o) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 17, "【debug】未找到指定的entity", ["entityId", e]));
            t.push(o)
        }
        else
            for (const r of ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) r.IsInit && r.Entity && t.push(r.Entity);
        for (const a of t) this.LoadFightDtNewPreload(a).then(() =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "测试加载战斗DT完成", ["entityId", a.Id])
        }; e =>
        {
            Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "加载战斗DT失败", ["entityId", a.Id], ["error", e], ["stack", e instanceof Error ? e.stack : "no stack"])
        })
    }
    static async LoadCharacterFightDtNewPreload(e)
    {
        return this.LoadFightDtNewPreload(e)
    }
    static async LoadFightDtNewPreload(e)
    {
        var t = e.Id;
        if (this.x2p.has(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "【debug】跳过重复加载战斗DT(已完成)", ["entityId", t]);
        else if (this.B2p.has(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "【debug】跳过重复加载战斗DT(进行中)", ["entityId", t]);
        else
        {
            this.B2p.add(t);
            try
            {
                var o = e.GetComponent(0);
                r = e.GetComponent(45);
                a = e.GetComponent(230);
                i = e.GetComponent(231);
                n = e.GetComponent(1);
                l = ModelManager_1.ModelManager.PreloadModelNew.GetEntityAssetElement(o.GetCreatureDataId());
                if (l)
                {
                    var s = UE.KismetSystemLibrary.Conv_ClassToSoftClassReference(n.Owner.GetClass());
                    g = UE.KismetSystemLibrary.Conv_SoftClassReferenceToString(s);
                    _ = ConfigManager_1.ConfigManager.WorldConfig.GetCharacterFightInfo(g);
                    if (_)
                    {
                        var d = [];
                        for (let e = 0; e < _.SkillDataTableMap.Num();
                            ++e) d.push(_.SkillDataTableMap.GetKey(e));
                        r.SetDebugFightDataTable(0, 0; r.GetFightDataTable(0, 1)), r.ClearFightDataTables(0, 4), r.ClearFightDataTables(1, 4), r.ClearFightDataTables(2, 4);
                        for (let e = 0; e < _.SkillDataTableMap.Num();
                            ++e)
                        {
                            var f, c;
                            y = _.SkillDataTableMap.GetKey(e);
                            u = _.SkillDataTableMap.Get(y)?.ToAssetPathName();
                            v = (u && 0 < u.length && "None" !== u && (f = ResourceSystem_1.ResourceSystem.Load(u, UE.DataTable), r.AddFightDataTable(0, f, 4); r.SetDebugFightDataTable(0, y, f)), _?.HitEffectTableMap.Get(y)?.ToAssetPathName());
                            v && 0 < v.length && "None" !== v && (c = ResourceSystem_1.ResourceSystem.Load(v, UE.DataTable), r.AddFightDataTable(2, c, 4))
                        }
                        var L = new GameModePromise_1.GameModePromise;
                        m = (PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(l.MainAsset, l.LoadPriority, !1, L), await L.Promise, new Set(r.GetAllSkillId(4)));
                        for (const S of m)
                        {
                            PreloadControllerNew_1.PreloadControllerNew.RemoveSkill(l, S), PreloadControllerNew_1.PreloadControllerNew.CollectAllSkillAssetsBySkillIdForDebug(l, S, d);
                            var h = r.GetSkillInfo(S);
                            h && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "【debug】加载技能", ["skillId", S]), r.GiveSkillDebug(S), i?.AddSkillTriggerDebug(S, h), a?.InitSkillCdBySkillInfo(S, h))
                        }
                        for (let e = 0; e < _.BulletDataTableMap.Num(); e++)
                        {
                            var D = _.BulletDataTableMap.GetKey(e);
                            w = _?.BulletDataTableMap.Get(D)?.ToAssetPathName();
                            if (w && 0 < w.length && "None" !== w)
                            {
                                var C = ResourceSystem_1.ResourceSystem.Load(w, UE.DataTable);
                                if (C)
                                {
                                    r?.AddFightDataTable(1, C, 4);
                                    var E = new Array;
                                    DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(C, E);
                                    for (const P of E)
                                    {
                                        var N = BigInt(P);
                                        PreloadControllerNew_1.PreloadControllerNew.CollectAssetByBulletId(l, N)
                                    }
                                }
                            }
                        }
                        this.x2p.add(t)
                    }
                    else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 17, "找不到当前角色的FightInfo配置", ["actorPath", g])
                }
            }
            finally
            {
                this.B2p.delete(t)
            }
        }
    }
    static SetFightDtTypeForDebug(e = 0)
    {
        var t;
        e !== this.DtSkillTypeForDebug && (this.DtSkillTypeForDebug = e, (t = new Protocol_1.Aki.Protocol.Gzn).VVn = 0; t.P8n = "@ChangeInstFightInfoDtType " + e, Net_1.Net.Call(28634, Protocol_1.Aki.Protocol.Gzn.create(t), () =>
        {}), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetFightDtTypeForDebug))
    }
}(exports.FightDebugUtil = FightDebugUtil).DtSkillTypeForDebug = 0;
FightDebugUtil.B2p = new Set;
FightDebugUtil.HmS = new Set;
FightDebugUtil.x2p = new Set;
//# sourceMappingURL=FightDebugUtil.js.map
