"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WuWaGoGlobal = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
SETTING_DA_PATH = "/Game/Aki/Data/Gameplay/WuWaGo/DA_WuWaGo.DA_WuWaGo";
class WuWaGoGlobal
{
    static get Setting()
    {
        if (WuWaGoGlobal.kKm) return WuWaGoGlobal.kKm;
        Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "SettingDataAsset is undefined")
    }
    static async LoadSettingData()
    {
        if (!this.kKm?.IsValid())
        {
            const e = new CustomPromise_1.CustomPromise;
            ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_WuWaGo_C", () =>
            {
                ResourceSystem_1.ResourceSystem.LoadAsync(SETTING_DA_PATH, UE.BP_WuWaGo_C; t =>
                {
                    e.SetResult(t)
                })
            });
            this.kKm = await e.Promise;
            this.kKm?.IsValid() ? (await this.Wd0(); this.iMv(this.kKm)) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "Load Setting Failed", ["Path", SETTING_DA_PATH])
        }
        return this.kKm
    }
    static ClearSettingData()
    {
        this.rMv();
        this.kKm = void 0;
        this.Kd0.clear();
        this.Qd0.clear();
        this.Xd0.clear();
        this.Yd0.clear();
        this.GH0 = void 0;
        this.qH0 = void 0;
        this.oMv = void 0;
        this.Xhv = void 0;
        this.$cv = void 0
    }
    static GetRoleClassPath(t)
    {
        let e = void 0;
        switch (t)
        {
            case "AircraftSoldiers":
                e = this.Setting?.MainControlClass.ToAssetPathName();
                break;
            case "HeatFusionEnemy":
                e = this.Setting?.StaticMonsterClass.ToAssetPathName();
                break;
            case "DiffractionEnemy":
                e = this.Setting?.MoveMonsterClass.ToAssetPathName()
        }
        return e
    }
    static GetRoleAnimClassPath(t)
    {
        let e = void 0;
        switch (t)
        {
            case "AircraftSoldiers":
                e = this.Setting?.MainControlAnimationBlueprint.ToAssetPathName();
                break;
            case "HeatFusionEnemy":
                break;
            case "DiffractionEnemy":
                e = this.Setting?.MoveMonsterAnimationBlueprint.ToAssetPathName()
        }
        return e
    }
    static GetMonsterAttackRangeEffect(t)
    {
        let e = void 0;
        switch (t)
        {
            case "AircraftSoldiers":
                break;
            case "HeatFusionEnemy":
                e = this.Setting?.StaticMonsterAttackRangeEffect.ToAssetPathName();
                break;
            case "DiffractionEnemy":
                e = this.Setting?.MoveMonsterAttackRangeEffect.ToAssetPathName()
        }
        return e
    }
    static GetAppliqueMaterialPath(e)
    {
        if (this.Setting)
        {
            let t = void 0;
            switch (e)
            {
                case IComponent_1.EWuWaGoGridLinkType.AllLinkGrid:
                    t = this.Setting.AllLinkGridMaterial.ToAssetPathName();
                    break;
                case IComponent_1.EWuWaGoGridLinkType.SingleLinkGrid:
                    t = this.Setting.SingleLinkGridMaterial.ToAssetPathName();
                    break;
                case IComponent_1.EWuWaGoGridLinkType.RightAngleLinkGrid:
                    t = this.Setting.RightAngleLinkGridMaterial.ToAssetPathName();
                    break;
                case IComponent_1.EWuWaGoGridLinkType.StraightLinkGrid:
                    t = this.Setting.StraightLinkGridMaterial.ToAssetPathName();
                    break;
                case IComponent_1.EWuWaGoGridLinkType.ThreeLinkGrid:
                    t = this.Setting.ThreeLinkGridMaterial.ToAssetPathName()
            }
            return t
        }
    }
    static GetRoleAttackAnimations(t)
    {
        return WuWaGoGlobal.Kd0.get(t) ?? []
    }
    static GetRoleDeathAnimations(t)
    {
        return WuWaGoGlobal.Qd0.get(t) ?? []
    }
    static GetRoleBeHitAnimations(t)
    {
        return WuWaGoGlobal.Xd0.get(t) ?? []
    }
    static GetRoleClimbMontage(t, e)
    {
        return WuWaGoGlobal.Yd0.get(t)?.get(e)
    }
    static GetMainControlPullRodMontageByState(t)
    {
        switch (t)
        {
            case "关卡.Common.状态.常态":
                return WuWaGoGlobal.GH0;
            case "关卡.Common.状态.激活":
                return WuWaGoGlobal.qH0;
            default:
                return
        }
    }
    static GetSpikeFallMontage()
    {
        return WuWaGoGlobal.oMv
    }
    static GetAlertMontage()
    {
        return WuWaGoGlobal.Xhv
    }
    static GetIdleMontage()
    {
        return WuWaGoGlobal.$cv
    }
    static GetAudioEvent(t)
    {
        var e = this.Setting?.AudioEvents;
        if (!(!e || t < 0 || t >= e.Num())) return this.nMv(e.Get(t))
    }
    static async Wd0()
    {
        var t = this.kKm;
        t?.IsValid() && await Promise.all([this.zd0("AircraftSoldiers", t.MainControlAnim);
this.zd0("DiffractionEnemy", t.MoveMonsterAnim);
this.zd0("HeatFusionEnemy", t.StaticMonsterAnim);
this.OH0(t);
this.sMv(t);
this.Yhv(t);
this.Wcv(t)])
    }
    static iMv(t)
    {
        var e = t?.AudioEvents;
        if (e)
            for (let t = 0; t < e.Num(); t++)
            {
                var a = this.nMv(e.Get(t));
                a && !this.aMv.has(a) && (AudioSystem_1.AudioSystem.PreloadAudioEvent(a); this.aMv.add(a))
            }
    }
    static rMv()
    {
        for (const t of this.aMv) AudioSystem_1.AudioSystem.ReleaseAudioEvent(t);
        this.aMv.clear()
    }
    static nMv(t)
    {
        return !t || StringUtils_1.StringUtils.IsBlank(t) || "none" === (t = (0, AudioSystem_1.parseAudioEventPath)(t)) ? void 0 : t
    }
    static async OH0(t)
    {
        var [t, e] = await Promise.all([this.Jzo(t.MainControlPullRodOpenMontage?.ToAssetPathName());
this.Jzo(t.MainControlPullRodCloseMontage?.ToAssetPathName())]);
        this.GH0 = t;
        this.qH0 = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "主控拉杆动画预加载完成", ["openMontage";
this.GH0?.GetName() ?? "None"], ["closeMontage";
this.qH0?.GetName() ?? "None"])
    }
    static async sMv(t)
    {
        this.oMv = await this.Jzo(t.SpikeFallMontage?.ToAssetPathName()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "地刺掉落动画预加载完成", ["spikeFallMontage";
this.oMv?.GetName() ?? "None"])
    }
    static async Yhv(t)
    {
        this.Xhv = await this.Jzo(t.AlertMontage?.ToAssetPathName()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "警戒动画预加载完成", ["alertMontage";
this.Xhv?.GetName() ?? "None"])
    }
    static async Wcv(t)
    {
        this.$cv = await this.Jzo(t.IdleMontage?.ToAssetPathName()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "跟踪怪待机动画预加载完成", ["idleMontage";
this.$cv?.GetName() ?? "None"])
    }
    static async zd0(t, e)
    {
        var [e, a, i, o] = await Promise.all([this.Jd0(e.Attack);
this.Jd0(e.Death);
this.Jd0(e.BeHit);
this.Zd0(e.Climb)]);
        this.Kd0.set(t, e);
        this.Qd0.set(t, a);
        this.Xd0.set(t, i);
        this.Yd0.set(t, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 19, "角色动画预加载完成", ["type", t], ["attackNum", e.length], ["deathNum", a.length], ["beHitNum", i.length], ["climbNum", o.size])
    }
    static async Jd0(e)
    {
        if (!e) return [];
        var a = e.Num();
        i = [];
        for (let t = 0; t < a; t++)
        {
            const o = e.Get(t)?.ToAssetPathName();
            o && !StringUtils_1.StringUtils.IsBlank(o) && i.push(new Promise(e =>
            {
                ResourceSystem_1.ResourceSystem.LoadAsync(o, UE.AnimMontage; t =>
                {
                    e(t)
                })
            }))
        }
        return (await Promise.all(i)).filter(t => !!t && t.IsValid())
    }
    static async Zd0(e)
    {
        var t = new Map;
        if (e)
        {
            var a = e.Num();
            i = [];
            for (let t = 0; t < a; t++)
            {
                const o = e.GetKey(t);
                s = e.Get(o)?.ToAssetPathName();
                s && !StringUtils_1.StringUtils.IsBlank(s) && i.push(new Promise(e =>
                {
                    ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.AnimMontage; t =>
                    {
                        e(
                        {
                            Key: o,
                            Montage: t
                        })
                    })
                }))
            }
            for (const r of await Promise.all(i)) r.Montage?.IsValid() && t.set(r.Key, r.Montage)
        }
        return t
    }
    static async Jzo(t)
    {
        var e;
        return t && !StringUtils_1.StringUtils.IsBlank(t) && (e = await new Promise(e =>
        {
            ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.AnimMontage; t =>
            {
                e(t)
            })
        }))?.IsValid() ? e : void 0
    }
}(exports.WuWaGoGlobal = WuWaGoGlobal).kKm = void 0;
WuWaGoGlobal.Kd0 = new Map;
WuWaGoGlobal.Qd0 = new Map;
WuWaGoGlobal.Xd0 = new Map;
WuWaGoGlobal.Yd0 = new Map;
WuWaGoGlobal.GH0 = void 0;
WuWaGoGlobal.qH0 = void 0;
WuWaGoGlobal.oMv = void 0;
WuWaGoGlobal.Xhv = void 0, WuWaGoGlobal.$cv = void 0;
WuWaGoGlobal.aMv = new Set;
//# sourceMappingURL=WuWaGoGlobal.js.map
