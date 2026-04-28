"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightDebugUtil = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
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
        e = ModelManager_1.ModelManager.CharacterModel?.GetHandle(e);
        let o = [];
        for (const r of o = e ? [e] : ModelManager_1.ModelManager.CreatureModel.GetAllEntities()) r.IsInit && this.LoadCharacterFightDtNewPreload(r.Entity).then(() => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "测试加载战斗DT完成", ["entityId", r.Entity.Id])
        }, e => {
            Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "加载战斗DT失败", ["entityId", r.Entity.Id], ["error", e], ["stack", e instanceof Error ? e.stack : "no stack"])
        })
    }
    static async LoadCharacterFightDtNewPreload(e) {
        var o = e.GetComponent(0),
            r = e.GetComponent(45),
            t = e.GetComponent(223),
            a = e.GetComponent(1),
            n = e.GetComponent(224),
            i = ModelManager_1.ModelManager.PreloadModelNew.GetEntityAssetElement(o.GetCreatureDataId());
        if (i) {
            var e = UE.KismetSystemLibrary.Conv_ClassToSoftClassReference(a.Actor.GetClass()),
                o = UE.KismetSystemLibrary.Conv_SoftClassReferenceToString(e),
                l = ConfigManager_1.ConfigManager.WorldConfig.GetCharacterFightInfo(o);
            if (l) {
                r.DtSkillInfoMapForDebug.set(0, r.DtSkillInfo), r.DtSkillInfoExtraList = [], r.DtBulletInfoExtraList = [], r.DtHitEffectExtraList = [];
                for (let e = 0; e < l.SkillDataTableMap.Num(); ++e) {
                    var s = l.SkillDataTableMap.GetKey(e),
                        g = l.SkillDataTableMap.Get(s)?.ToAssetPathName(),
                        g = (g && 0 < g.length && "None" !== g && ((g = ResourceSystem_1.ResourceSystem.Load(g, UE.DataTable)) && r.DtSkillInfoExtraList.push(g), r.DtSkillInfoMapForDebug.set(s, g)), l?.HitEffectTableMap.Get(s)?.ToAssetPathName()),
                        g = (g && 0 < g.length && "None" !== g && (s = ResourceSystem_1.ResourceSystem.Load(g, UE.DataTable)) && r.DtHitEffectExtraList.push(s), new GameModePromise_1.GameModePromise);
                    PreloadControllerNew_1.PreloadControllerNew.LoadAssetAsync(i.MainAsset, i.LoadPriority, !1, g), await g.Promise;
                    for (const f of r.GetAllSkillId(4)) {
                        var _ = r.GetSkillInfo(f);
                        _ && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "【debug】加载额外技能", ["skillId", f]), r.GiveSkillDebug(f), n.AddSkillTriggerDebug(f, _), t?.InitSkillCdBySkillInfo(f, _))
                    }
                }
                for (let e = 0; e < l.BulletDataTableMap.Num(); e++) {
                    var c = l.BulletDataTableMap.GetKey(e),
                        c = l?.BulletDataTableMap.Get(c)?.ToAssetPathName();
                    if (c && 0 < c.length && "None" !== c) {
                        c = ResourceSystem_1.ResourceSystem.Load(c, UE.DataTable);
                        if (c) {
                            r.DtBulletInfoExtraList.push(c);
                            var u = new Array;
                            DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(c, u);
                            for (const m of u) {
                                var d = BigInt(m);
                                PreloadControllerNew_1.PreloadControllerNew.CollectAssetByBulletId(i, d)
                            }
                        }
                    }
                }
            } else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 17, "找不到当前角色的FightInfo配置", ["actorPath", o])
        }
    }
    static SetFightDtTypeForDebug(e = 0) {
        var o;
        e !== this.DtSkillTypeForDebug && (this.DtSkillTypeForDebug = e, (o = new Protocol_1.Aki.Protocol.Gzn).VVn = 0, o.P8n = "@ChangeInstFightInfoDtType " + e, Net_1.Net.Call(23035, Protocol_1.Aki.Protocol.Gzn.create(o), () => {}), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetFightDtTypeForDebug))
    }
}(exports.FightDebugUtil = FightDebugUtil).DtSkillTypeForDebug = 0;
//# sourceMappingURL=FightDebugUtil.js.map