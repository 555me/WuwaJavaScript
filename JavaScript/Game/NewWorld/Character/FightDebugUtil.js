"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightDebugUtil = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    PreloadControllerNew_1 = require("../../World/Controller/PreloadControllerNew"),
    GameModePromise_1 = require("../../World/Define/GameModePromise");
class FightDebugUtil {
    static LoadFightDtDebug(e = 0) {
        var t = [];
        if (0 < e) {
            var r = EntitySystem_1.EntitySystem.Get(e);
            if (!r) return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 17, "【debug】未找到指定的entity", [
                "entityId", e
            ]));
            t.push(r)
        } else
            for (const o of ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) o.IsInit && o.Entity && t
                .push(o.Entity);
        for (const i of t) this.LoadFightDtNewPreload(i)
            .then(() => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "测试加载战斗DT完成", ["entityId", i.Id])
            }, e => {
                Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "加载战斗DT失败", ["entityId", i.Id], [
                    "error", e
                ], ["stack", e instanceof Error ? e.stack : "no stack"])
            })
    }
    static async LoadCharacterFightDtNewPreload(e) {
        return this.LoadFightDtNewPreload(e)
    }
    static async LoadFightDtNewPreload(e) {
        var t = e.Id;
        if (this.x2p.has(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "【debug】跳过重复加载战斗DT(已完成)", [
            "entityId", t
        ]);
        else if (this.B2p.has(t)) Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "【debug】跳过重复加载战斗DT(进行中)",
            ["entityId", t]);
        else {
            this.B2p.add(t);
            try {
                var r = e.GetComponent(0),
                    o = e.GetComponent(44),
                    i = e.GetComponent(224),
                    a = e.GetComponent(225),
                    n = e.GetComponent(1),
                    s = ModelManager_1.ModelManager.PreloadModelNew.GetEntityAssetElement(r.GetCreatureDataId());
                if (s) {
                    var l = UE.KismetSystemLibrary.Conv_ClassToSoftClassReference(n.Owner.GetClass()),
                        g = UE.KismetSystemLibrary.Conv_SoftClassReferenceToString(l),
                        _ = ConfigManager_1.ConfigManager.WorldConfig.GetCharacterFightInfo(g);
                    if (_) {
                        o.DtSkillInfoMapForDebug.set(0, o.DtSkillInfo), o.DtSkillInfoExtraList = [], o
                            .DtBulletInfoExtraList = [], o.DtHitEffectExtraList = [];
                        for (let e = 0; e < _.SkillDataTableMap.Num(); ++e) {
                            var u, d, c = _.SkillDataTableMap.GetKey(e),
                                f = _.SkillDataTableMap.Get(c)
                                ?.ToAssetPathName(),
                                y = (f && 0 < f.length && "None" !== f && ((u = ResourceSystem_1.ResourceSystem
                                            .Load(f, UE.DataTable)) && o.DtSkillInfoExtraList.push(u), o
                                        .DtSkillInfoMapForDebug.set(c, u)), _?.HitEffectTableMap.Get(c)
                                    ?.ToAssetPathName()),
                                h = (y && 0 < y.length && "None" !== y && (d = ResourceSystem_1.ResourceSystem.Load(
                                        y, UE.DataTable)) && o.DtHitEffectExtraList.push(d), new GameModePromise_1
                                    .GameModePromise);
                            PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(s.MainAsset, s.LoadPriority,
                                !1, h), await h.Promise;
                            for (const M of o.GetAllSkillId(4)) {
                                var m = o.GetSkillInfo(M);
                                m && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "【debug】加载额外技能", [
                                        "skillId", M
                                    ]), o.GiveSkillDebug(M), a?.AddSkillTriggerDebug(M, m), i
                                    ?.InitSkillCdBySkillInfo(M, m))
                            }
                        }
                        for (let e = 0; e < _.BulletDataTableMap.Num(); e++) {
                            var v = _.BulletDataTableMap.GetKey(e),
                                D = _?.BulletDataTableMap.Get(v)
                                ?.ToAssetPathName();
                            if (D && 0 < D.length && "None" !== D) {
                                var C = ResourceSystem_1.ResourceSystem.Load(D, UE.DataTable);
                                if (C) {
                                    o.DtBulletInfoExtraList.push(C);
                                    var E = new Array;
                                    DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(C, E);
                                    for (const b of E) {
                                        var L = BigInt(b);
                                        PreloadControllerNew_1.PreloadControllerNew.CollectAssetByBulletId(s, L)
                                    }
                                }
                            }
                        }
                        this.x2p.add(t)
                    } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 17, "找不到当前角色的FightInfo配置", [
                        "actorPath", g
                    ])
                }
            } finally {
                this.B2p.delete(t)
            }
        }
    }
    static SetFightDtTypeForDebug(e = 0) {
        var t;
        e !== this.DtSkillTypeForDebug && (this.DtSkillTypeForDebug = e, (t = new Protocol_1.Aki.Protocol.Gzn)
            .VVn = 0, t.P8n = "@ChangeInstFightInfoDtType " + e, Net_1.Net.Call(22424, Protocol_1.Aki.Protocol
                .Gzn.create(t), () => {}), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .SetFightDtTypeForDebug))
    }
}(exports.FightDebugUtil = FightDebugUtil)
.DtSkillTypeForDebug = 0, FightDebugUtil.B2p = new Set, FightDebugUtil.x2p = new Set;
//# sourceMappingURL=FightDebugUtil.js.map
