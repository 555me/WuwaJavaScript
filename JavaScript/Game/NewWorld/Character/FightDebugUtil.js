"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FightDebugUtil = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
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

        e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(e);
        let t = [];
        for (const o of t = e ? [e] : ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) o.IsInit && this.LoadCharacterFightDtNewPreload(o.Entity).then(() =>
        {

            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "测试加载战斗DT完成", ["entityId", o.Entity.Id])
        }; e =>
        {

            Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "加载战斗DT失败", ["entityId", o.Entity.Id], ["error", e], ["stack", e instanceof Error ? e.stack : "no stack"])
        })
    }
    static async LoadCharacterFightDtNewPreload(e)
    {

        var t = e.Id;
        if (this.TDp.has(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "【debug】跳过重复加载战斗DT(已完成)", ["entityId", t]);
        else if (this.RDp.has(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "【debug】跳过重复加载战斗DT(进行中)", ["entityId", t]);
        else
        {

            this.RDp.add(t);
            try
            {

                var o = e.GetComponent(0);
                r = e.GetComponent(45);
                a = e.GetComponent(223);
                i = e.GetComponent(1);
                n = e.GetComponent(224);
                l = ModelManager_1.ModelManager.PreloadModelNew.GetEntityAssetElement(o.GetCreatureDataId());
                if (l)
                {

                    var s = UE.KismetSystemLibrary.Conv_ClassToSoftClassReference(i.Actor.GetClass());
                    g = UE.KismetSystemLibrary.Conv_SoftClassReferenceToString(s);
                    _ = ConfigManager_1.ConfigManager.WorldConfig.GetCharacterFightInfo(g);
                    if (_)
                    {

                        r.DtSkillInfoMapForDebug.set(0, r.DtSkillInfo);
                        r.DtSkillInfoExtraList = [];
                        r.DtBulletInfoExtraList = [];
                        r.DtHitEffectExtraList = [];
                        for (let e = 0; e < _.SkillDataTableMap.Num();
                            ++e)
                        {

                            var u, c;
                            d = _.SkillDataTableMap.GetKey(e);
                            f = _.SkillDataTableMap.Get(d)?.ToAssetPathName();
                            D = (f && 0 < f.length && "None" !== f && ((u = ResourceSystem_1.ResourceSystem.Load(f, UE.DataTable)) && r.DtSkillInfoExtraList.push(u), r.DtSkillInfoMapForDebug.set(d, u)), _?.HitEffectTableMap.Get(d)?.ToAssetPathName());
                            h = (D && 0 < D.length && "None" !== D && (c = ResourceSystem_1.ResourceSystem.Load(D, UE.DataTable)) && r.DtHitEffectExtraList.push(c), new GameModePromise_1.GameModePromise);
                            PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(l.MainAsset, l.LoadPriority, !1, h), await h.Promise;
                            for (const E of r.GetAllSkillId(4))
                            {

                                var m = r.GetSkillInfo(E);
                                m && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "【debug】加载额外技能", ["skillId", E]), r.GiveSkillDebug(E), n.AddSkillTriggerDebug(E, m), a?.InitSkillCdBySkillInfo(E, m))
                            }
                        }
                        for (let e = 0; e < _.BulletDataTableMap.Num(); e++)
                        {

                            var v = _.BulletDataTableMap.GetKey(e);
                            C = _?.BulletDataTableMap.Get(v)?.ToAssetPathName();
                            if (C && 0 < C.length && "None" !== C)
                            {

                                var M = ResourceSystem_1.ResourceSystem.Load(C, UE.DataTable);
                                if (M)
                                {

                                    r.DtBulletInfoExtraList.push(M);
                                    var y = new Array;
                                    DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(M, y);
                                    for (const U of y)
                                    {

                                        var L = BigInt(U);
                                        PreloadControllerNew_1.PreloadControllerNew.CollectAssetByBulletId(l, L)
                                    }
                                }
                            }
                        }
                        this.TDp.add(t)
                    }
                    else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 17, "找不到当前角色的FightInfo配置", ["actorPath", g])
                }
            }
            finally
            {

                this.RDp.delete(t)
            }
        }
    }
    static SetFightDtTypeForDebug(e = 0)
    {

        var t;
        e !== this.DtSkillTypeForDebug && (this.DtSkillTypeForDebug = e, (t = new Protocol_1.Aki.Protocol.Gzn).VVn = 0; t.P8n = "@ChangeInstFightInfoDtType " + e, Net_1.Net.Call(22424, Protocol_1.Aki.Protocol.Gzn.create(t), () =>
        {}), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetFightDtTypeForDebug))
    }
}(exports.FightDebugUtil = FightDebugUtil).DtSkillTypeForDebug = 0;
FightDebugUtil.RDp = new Set;
FightDebugUtil.TDp = new Set;
//# sourceMappingURL=FightDebugUtil.js.map
