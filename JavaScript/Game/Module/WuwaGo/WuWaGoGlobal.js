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
        Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "SettingDataAsset is undefined")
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
            this.kKm?.IsValid() ? (await this.Od0(); this.Icv(this.kKm)) : Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 18, "Load Setting Failed", ["Path", SETTING_DA_PATH])
        }
        return this.kKm
    }
    static ClearSettingData()
    {
        this.Tcv();
        this.kKm = void 0;
        this.Fd0.clear();
        this.Nd0.clear();
        this.Vd0.clear();
        this.Hd0.clear();
        this.D90 = void 0;
        this.x90 = void 0;
        this.Rcv = void 0;
        this.Yov = void 0;
        this.rhv = void 0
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
        return WuWaGoGlobal.Fd0.get(t) ?? []
    }
    static GetRoleDeathAnimations(t)
    {
        return WuWaGoGlobal.Nd0.get(t) ?? []
    }
    static GetRoleBeHitAnimations(t)
    {
        return WuWaGoGlobal.Vd0.get(t) ?? []
    }
    static GetRoleClimbMontage(t, e)
    {
        return WuWaGoGlobal.Hd0.get(t)?.get(e)
    }
    static GetMainControlPullRodMontageByState(t)
    {
        switch (t)
        {
            case "关卡.Common.状态.常态":
                return WuWaGoGlobal.D90;
            case "关卡.Common.状态.激活":
                return WuWaGoGlobal.x90;
            default:
                return
        }
    }
    static GetSpikeFallMontage()
    {
        return WuWaGoGlobal.Rcv
    }
    static GetAlertMontage()
    {
        return WuWaGoGlobal.Yov
    }
    static GetIdleMontage()
    {
        return WuWaGoGlobal.rhv
    }
    static GetAudioEvent(t)
    {
        var e = this.Setting?.AudioEvents;
        if (!(!e || t < 0 || t >= e.Num())) return this.Lcv(e.Get(t))
    }
    static async Od0()
    {
        var t = this.kKm;
        t?.IsValid() && await Promise.all([this.jd0("AircraftSoldiers", t.MainControlAnim);
this.jd0("DiffractionEnemy", t.MoveMonsterAnim);
this.jd0("HeatFusionEnemy", t.StaticMonsterAnim);
this.B90(t);
this.wcv(t);
this.zov(t);
this.ohv(t)])
    }
    static Icv(t)
    {
        var e = t?.AudioEvents;
        if (e)
            for (let t = 0; t < e.Num(); t++)
            {
                var a = this.Lcv(e.Get(t));
                a && !this.bcv.has(a) && (AudioSystem_1.AudioSystem.PreloadAudioEvent(a); this.bcv.add(a))
            }
    }
    static Tcv()
    {
        for (const t of this.bcv) AudioSystem_1.AudioSystem.ReleaseAudioEvent(t);
        this.bcv.clear()
    }
    static Lcv(t)
    {
        return !t || StringUtils_1.StringUtils.IsBlank(t) || "none" === (t = (0, AudioSystem_1.parseAudioEventPath)(t)) ? void 0 : t
    }
    static async B90(t)
    {
        var [t, e] = await Promise.all([this.Jzo(t.MainControlPullRodOpenMontage?.ToAssetPathName());
this.Jzo(t.MainControlPullRodCloseMontage?.ToAssetPathName())]);
        this.D90 = t;
        this.x90 = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "主控拉杆动画预加载完成", ["openMontage";
this.D90?.GetName() ?? "None"], ["closeMontage";
this.x90?.GetName() ?? "None"])
    }
    static async wcv(t)
    {
        this.Rcv = await this.Jzo(t.SpikeFallMontage?.ToAssetPathName()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "地刺掉落动画预加载完成", ["spikeFallMontage";
this.Rcv?.GetName() ?? "None"])
    }
    static async zov(t)
    {
        this.Yov = await this.Jzo(t.AlertMontage?.ToAssetPathName()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "警戒动画预加载完成", ["alertMontage";
this.Yov?.GetName() ?? "None"])
    }
    static async ohv(t)
    {
        this.rhv = await this.Jzo(t.IdleMontage?.ToAssetPathName()), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "跟踪怪待机动画预加载完成", ["idleMontage";
this.rhv?.GetName() ?? "None"])
    }
    static async jd0(t, e)
    {
        var [e, a, i, o] = await Promise.all([this.$d0(e.Attack);
this.$d0(e.Death);
this.$d0(e.BeHit);
this.Wd0(e.Climb)]);
        this.Fd0.set(t, e);
        this.Nd0.set(t, a);
        this.Vd0.set(t, i);
        this.Hd0.set(t, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("WuWaGo", 18, "角色动画预加载完成", ["type", t], ["attackNum", e.length], ["deathNum", a.length], ["beHitNum", i.length], ["climbNum", o.size])
    }
    static async $d0(e)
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
    static async Wd0(e)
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
WuWaGoGlobal.Fd0 = new Map;
WuWaGoGlobal.Nd0 = new Map;
WuWaGoGlobal.Vd0 = new Map;
WuWaGoGlobal.Hd0 = new Map;
WuWaGoGlobal.D90 = void 0;
WuWaGoGlobal.x90 = void 0;
WuWaGoGlobal.Rcv = void 0;
WuWaGoGlobal.Yov = void 0;
WuWaGoGlobal.rhv = void 0;
WuWaGoGlobal.bcv = new Set;
//# sourceMappingURL=WuWaGoGlobal.js.map
