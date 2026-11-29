"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscUtil = void 0;
const cpp_1 = require("cpp");
puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../Core/Common/Info");
KSCBasePropertyById_1 = require("../../Core/Define/ConfigQuery/KSCBasePropertyById");
TrapDefenseAuxiliaryById_1 = require("../../Core/Define/ConfigQuery/TrapDefenseAuxiliaryById");
ResourceSystem_1 = require("../../Core/Resource/ResourceSystem");
StringUtils_1 = require("../../Core/Utils/StringUtils");
GlobalData_1 = require("../GlobalData");
ControllerHolder_1 = require("../Manager/ControllerHolder");
KscLog_1 = require("./KscLog");
class KscUtil
{
    static SetKscWorldHandle(e)
    {
        this.ujd = e
    }
    static GetDtRows(e)
    {
        var r = new Array;
        t = (cpp_1.FKuroDataTableFunctionLibrary.GetDataTableAllRowNames(e, r), new Array);
        for (const a of r)
        {
            var o = (0, puerts_1.$ref)(void 0);
            s = cpp_1.FKuroDataTableFunctionLibrary.GetDataTableRowFromName(e, a, o);
            o = (0, puerts_1.$unref)(o);
            s && t.push(o)
        }
        return t
    }
    static LoadDt(e, r, t)
    {
        if (!StringUtils_1.StringUtils.IsEmpty(r))
        {
            r = ResourceSystem_1.ResourceSystem.Load(r, UE.DataTable);
            if (r)
                for (const s of KscUtil.GetDtRows(r))
                {
                    var o = s.RuntimeDA.ToAssetPathName();
                    t?.set(s.Id, [s, o]), KscLog_1.KscLog.Debug("Load", 85, e, "塔防预备记录row信息", ["row Id", s.Id], ["data", s])
                }
        }
    }
    static AssetPath2Name(e)
    {
        if (e) return e.split(".").pop()
    }
    static AsyncLoadKscAsset(s)
    {
        ResourceSystem_1.ResourceSystem.LoadAsync(s.Path, UE.Object, (e, r) =>
        {
            if (e?.IsValid())
                if (s.KscWorldHandle !== this.ujd)
                {
                    var t = `[加载Ksc资产] 场景不一致, ${s.Path}, LoadHandle: ${s.KscWorldHandle}, CurHandle: ` + this.ujd;
                    KscLog_1.KscLog.Info("Load", 70, s.Context, t);
                    const o = e;
                    s.NativeContainer?.Add(o, s.Id), void s.FailCallback?.(t)
                }
            else
            {
                Info_1.Info.IsBuildDevelopmentOrDebug && KscLog_1.KscLog.Debug("Load", 85, s.Context, "[加载Ksc资产] 成功", ["Name", e?.GetName()]);
                const o = e;
                s.NativeContainer?.Add(o, s.Id), s.Callback?.(o)
            }
            else t = "[加载Ksc资产] 失败 " + s.Path, KscLog_1.KscLog.Error("Load", 85, s.Context, t), s.FailCallback?.(t)
        })
    }
    static AsyncLoadKscAssetDt(a, e, i, r, l)
    {
        ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Object, (e, r) =>
        {
            if (e?.IsValid())
            {
                KscLog_1.KscLog.Debug("Load", 85, a, "[DT加载] 成功", ["Path", r]);
                for (const s of KscUtil.GetDtRows(e))
                {
                    var t = s.Id;
                    o = s.RuntimeDA.ToAssetPathName();
                    i && i.set(t, o), KscLog_1.KscLog.Debug("Load", 85, a, "[DT加载] 开始加载Ksc Da", ["Id", t]);
                    this.AsyncLoadKscAsset(
                    {
                        Context: a,
                        Id: t,
                        Path: o,
                        NativeContainer: l,
                        KscWorldHandle: this.ujd
                    })
                }
            }
            else KscLog_1.KscLog.Error("Load", 85, a, "[DT加载] 失败", ["Path", r])
        }, 100)
    }
    static GetFollowerSkillIdsByProxies(e)
    {
        var r = new Map;
        if (0 < e.length)
            for (const o of e)
            {
                var t = TrapDefenseAuxiliaryById_1.configTrapDefenseAuxiliaryById.GetConfig(o)?.InitSkills;
                t && r.set(o, t)
            }
        return r
    }
    static GetFollowerSkillIdsByProxy(e)
    {
        let r = new Array;
        e = TrapDefenseAuxiliaryById_1.configTrapDefenseAuxiliaryById.GetConfig(e)?.InitSkills;
        return r = e ? e : r
    }
    static GetFollowerCdSkillByProxy(e)
    {
        return TrapDefenseAuxiliaryById_1.configTrapDefenseAuxiliaryById.GetConfig(e)?.CDSkill
    }
    static GetFollowerCueIds(e)
    {
        return TrapDefenseAuxiliaryById_1.configTrapDefenseAuxiliaryById.GetConfig(e)?.CueIds
    }
    static GetFollowerCdCueIds(e, r)
    {
        e = TrapDefenseAuxiliaryById_1.configTrapDefenseAuxiliaryById.GetConfig(e);
        if (e) return 1 === r ? e.CDCueId : 2 === r ? e.ReadyCueId : void 0
    }
    static GetFollowerPropertyIdByProxy(e)
    {
        return TrapDefenseAuxiliaryById_1.configTrapDefenseAuxiliaryById.GetConfig(e)?.InitProperty
    }
    static GetFollowerAttrsByProxy(e)
    {
        var r = new Map;
        t = this.GetFollowerPropertyIdByProxy(e);
        return void 0 === t ? (KscLog_1.KscLog.Warn("Attr", 85, GlobalData_1.GlobalData.GameInstance, "塔防获取辅助机属性配置异常", ["辅助机proxy id", e]), r) : (e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController) ? e.GetAttrsDefault(t) : (r = KSCBasePropertyById_1.configKSCBasePropertyById.GetConfig(t)) ? this.GetAttrsDataByPropertyConfig(r) : void KscLog_1.KscLog.Error("Attr", 17, GlobalData_1.GlobalData.GameInstance, "KSC获取属性配置异常", ["propertyId", t])
    }
    static GetAttrsDataByPropertyConfig(e)
    {
        var r = new Map;
        return r.set(1, e.Lv), r.set(2, e.LifeMax), r.set(13, e.LifeMax), r.set(3, e.Life), r.set(4, e.Sheild), r.set(7, e.Atk), r.set(8, e.Crit), r.set(9, e.CritDamage), r.set(10, e.Def), r.set(190, e.MoveSpeed), r.set(117, e.SkillCoolDown), r.set(119, e.SkillCoolDownChangeMin), r.set(21, e.DamageChangePhys), r.set(22, e.DamageChangeElement1), r.set(23, e.DamageChangeElement2), r.set(24, e.DamageChangeElement3), r.set(25, e.DamageChangeElement4), r.set(26, e.DamageChangeElement5), r.set(27, e.DamageChangeElement6), r.set(28, e.DamageResistancePhys), r.set(29, e.DamageResistanceElement1), r.set(30, e.DamageResistanceElement2), r.set(31, e.DamageResistanceElement3), r.set(32, e.DamageResistanceElement4), r.set(33, e.DamageResistanceElement5), r.set(34, e.DamageResistanceElement6), r.set(35, e.HealChange), r.set(36, e.HealedChange), r.set(37, e.DamageReducePhys), r.set(38, e.DamageReduceElement1), r.set(39, e.DamageReduceElement2), r.set(40, e.DamageReduceElement3), r.set(41, e.DamageReduceElement4), r.set(42, e.DamageReduceElement5), r.set(43, e.DamageReduceElement6), r.set(99, e.IgnoreDefRate), r.set(100, e.IgnoreDamageResistancePhys), r.set(101, e.IgnoreDamageResistanceElement1), r.set(102, e.IgnoreDamageResistanceElement2), r.set(103, e.IgnoreDamageResistanceElement3), r.set(104, e.IgnoreDamageResistanceElement4), r.set(105, e.IgnoreDamageResistanceElement5), r.set(106, e.IgnoreDamageResistanceElement6), r.set(44, e.DamageAmplify1), r.set(45, e.DamageAmplify2), r
    }
    static ToBuffParam(e, r)
    {
        var t = {};
        for (const o of e) t[o.toString()] = 1;
        if (r)
            for (const s of r) t[s.toString()] = 1;
        return t
    }
}(exports.KscUtil = KscUtil).ujd = 0;
//# sourceMappingURL=KscUtil.js.map
