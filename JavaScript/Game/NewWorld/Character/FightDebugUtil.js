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
    static LoadFightDtDebug(e = 0)
    {
        var t = [];
        if (0 < e)
        {
            var r = EntitySystem_1.EntitySystem.Get(e);
            if (!r) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 17, "【debug】未找到指定的entity", ["entityId", e]));
            t.push(r)
        }
        else
            for (const o of ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) o.IsInit && o.Entity && t.push(o.Entity);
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
                var r = e.GetComponent(0);
                o = e.GetComponent(44);
                a = e.GetComponent(225);
                i = e.GetComponent(226);
                n = e.GetComponent(1);
                l = ModelManager_1.ModelManager.PreloadModelNew.GetEntityAssetElement(r.GetCreatureDataId());
                if (l)
                {
                    var s = UE.KismetSystemLibrary.Conv_ClassToSoftClassReference(n.Owner.GetClass());
                    g = UE.KismetSystemLibrary.Conv_SoftClassReferenceToString(s);
                    _ = ConfigManager_1.ConfigManager.WorldConfig.GetCharacterFightInfo(g);
                    if (_)
                    {
                        var u = [];
                        for (let e = 0; e < _.SkillDataTableMap.Num();
                            ++e) u.push(_.SkillDataTableMap.GetKey(e));
                        o.SetDebugFightDataTable(0, 0; o.GetFightDataTable(0, 1)), o.ClearFightDataTables(0, 4), o.ClearFightDataTables(1, 4), o.ClearFightDataTables(2, 4);
                        for (let e = 0; e < _.SkillDataTableMap.Num();
                            ++e)
                        {
                            var d, f;
                            c = _.SkillDataTableMap.GetKey(e);
                            y = _.SkillDataTableMap.Get(c)?.ToAssetPathName();
                            v = (y && 0 < y.length && "None" !== y && (d = ResourceSystem_1.ResourceSystem.Load(y, UE.DataTable), o.AddFightDataTable(0, d, 4); o.SetDebugFightDataTable(0, c, d)), _?.HitEffectTableMap.Get(c)?.ToAssetPathName());
                            v && 0 < v.length && "None" !== v && (f = ResourceSystem_1.ResourceSystem.Load(v, UE.DataTable), o.AddFightDataTable(2, f, 4))
                        }
                        var h = new GameModePromise_1.GameModePromise;
                        m = (PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(l.MainAsset, l.LoadPriority, !1, h), await h.Promise, new Set(o.GetAllSkillId(4)));
                        for (const P of m)
                        {
                            PreloadControllerNew_1.PreloadControllerNew.RemoveSkill(l, P), PreloadControllerNew_1.PreloadControllerNew.CollectAllSkillAssetsBySkillIdForDebug(l, P, u);
                            var D = o.GetSkillInfo(P);
                            D && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "【debug】加载技能", ["skillId", P]), o.GiveSkillDebug(P), i?.AddSkillTriggerDebug(P, D), a?.InitSkillCdBySkillInfo(P, D))
                        }
                        for (let e = 0; e < _.BulletDataTableMap.Num(); e++)
                        {
                            var C = _.BulletDataTableMap.GetKey(e);
                            E = _?.BulletDataTableMap.Get(C)?.ToAssetPathName();
                            if (E && 0 < E.length && "None" !== E)
                            {
                                var L = ResourceSystem_1.ResourceSystem.Load(E, UE.DataTable);
                                if (L)
                                {
                                    o?.AddFightDataTable(1, L, 4);
                                    var M = new Array;
                                    DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(L, M);
                                    for (const w of M)
                                    {
                                        var N = BigInt(w);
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
        e !== this.DtSkillTypeForDebug && (this.DtSkillTypeForDebug = e, (t = new Protocol_1.Aki.Protocol.Gzn).VVn = 0; t.P8n = "@ChangeInstFightInfoDtType " + e, Net_1.Net.Call(25544, Protocol_1.Aki.Protocol.Gzn.create(t), () =>
        {}), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetFightDtTypeForDebug))
    }
}(exports.FightDebugUtil = FightDebugUtil).DtSkillTypeForDebug = 0;
FightDebugUtil.B2p = new Set;
FightDebugUtil.x2p = new Set;
//# sourceMappingURL=FightDebugUtil.js.map
