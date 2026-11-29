"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscActionEntityAdd = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EffectSystem_1 = require("../../Effect/EffectSystem");
GlobalData_1 = require("../../GlobalData");
KscEnv_1 = require("../KscEnv");
KscUtil_1 = require("../KscUtil");
KscActionBase_1 = require("./KscActionBase");
class KscActionEntityAdd extends KscActionBase_1.KscActionBase
{
    constructor(t)
    {
        super(t.CreatureId);
        this.Params = void 0;
        this.zh0 = void 0;
        this.BXu = void 0;
        this.Jh0 = 0;
        this.ajd = t =>
        {
            this.KscCtrl.WorldInit ? t?.IsValid() ? this.IsCancel ? (this.Warn("Load", "战斗实体加载完成任务被取消", ["Id";
this.EntityId], ["Class";
this.constructor.name]); this.SetResult()) : (this.Debug("Load", "生成战斗实体时加载成功", ["Path";
this.Params.AssetPath]); this.SCd(t; this.Params).then(t =>
            {
                this.Debug("Load", "安全加入战斗实体", ["Path";
this.Params.AssetPath]);
                this.Params.FinishCallback && t && this.Params.FinishCallback(t)
            }).catch(t =>
            {
                this.Warn("Load", "安全加入战斗实体失败", ["Path";
this.Params.AssetPath], ["reason", t?.message])
            }).finally(() =>
            {
                this.SetResult()
            })) : (this.Warn("Load", "战斗实体加载失败", ["Path";
this.Params.AssetPath]); this.SetResult()) : (this.Warn("Load", "战斗实体加载失败，KSC世界已清理"); this.SetResult())
        };
        this.hjd = () =>
        {
            this.SetResult()
        };
        this.Params = t
    }
    CancelContent()
    {
        this.BXu && (TimerSystem_1.TimerSystem.Remove(this.BXu); this.BXu = void 0);
        this.Zh0();
        this.zh0?.SetResult()
    }
    async RunContent()
    {
        KscUtil_1.KscUtil.AsyncLoadKscAsset(
        {
            Context: KscEnv_1.KscEnv.KscWorld,
            Id: this.Params.SimpleCombatId,
            Path: this.Params.AssetPath,
            NativeContainer: KscEnv_1.KscEnv.KscWorld?.LoadedEntityDa,
            Callback: this.ajd,
            FailCallback: this.hjd,
            KscWorldHandle: KscEnv_1.KscEnv.KscWorldHandle
        }), await this.Promise?.Promise
    }
    async SCd(t, i)
    {
        var s = this.KscCtrl.CurSubModel?.KscPlayerEntity;
        if (i.WaitToBegin && !s && await i.WaitToBegin, await this.el0(t, i); this.IsCancel || !this.KscCtrl.WorldInit) this.Debug("Load", "战斗实体预警阶段后已取消或世界已清理", ["Path";
this.Params.AssetPath]);
        else
        {
            if (!i.Buffs || 0 === i.Buffs.length)
            {
                const r = this.KscCtrl.AddEntityImpl(t, i);
                if (r) return i.OnEntityAdd?.(r), r;
                throw new Error(`战斗实体${t.GetName()}外部关联资产安全加载正常,但后续加入异常`)
            }
            var s = Object.keys(i.Buffs);
            e = await this.KscCtrl.LoadBuffAssets(s);
            if (this.KscCtrl.WorldInit)
            {
                if (!this.IsCancel)
                {
                    const r = this.KscCtrl.AddEntityImpl(t, i);
                    if (!r) throw new Error(`战斗实体${t.GetName()}外部关联资产安全加载正常,但后续加入异常`);
                    i.OnEntityAdd?.(r);
                    for (const o of s)
                    {
                        var h = Number.parseInt(o);
                        h = e.get(h);
                        a = i.Buffs[o];
                        r.ApplyBuffSelf(h), 1 < a && r.UpdateBuffWithStackNumSelf(h, a)
                    }
                    return r
                }
                this.Debug("Load", "加载战斗实体里的Buffs后任务已被取消", ["Id";
this.EntityId], ["Class";
this.constructor.name])
            }
            else this.Debug("Load", "加载战斗实体后世界已清理", ["Path";
this.Params.AssetPath])
        }
    }
    async el0(t, i)
    {
        var s = t.AppearDelay;
        if (s && !(s <= 0))
        {
            var e = t.AppearWarningFX?.ToAssetPathName();
            if (e && 0 < e.length && i.Transform && (t = UE.KismetMathLibrary.D_ComposeTransforms(t.AppearWarningFX_Offset, i.Transform); this.Jh0 = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t, e, "KSC_AppearWarning")); this.IsCancel) this.Zh0();
            else
            {
                const h = new CustomPromise_1.CustomPromise;
                if (this.zh0 = h; this.BXu = TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        this.BXu = void 0;
                        h.SetResult()
                    }, 1e3 * s, void 0, "KSC_AppearDelay"); this.BXu)
                {
                    this.KscCtrl.RegisterPendingAdd(this.EntityId, this);
                    try
                    {
                        await h.Promise
                    }
                    finally
                    {
                        this.KscCtrl.UnregisterPendingAdd(this.EntityId, this);
                        this.zh0 = void 0;
                        this.Zh0()
                    }
                }
                else this.zh0 = void 0;
                this.Zh0()
            }
        }
    }
    Zh0()
    {
        this.Jh0 && (EffectSystem_1.EffectSystem.StopEffectById(this.Jh0, "KSC_AppearWarning_Stop", !0, !0); this.Jh0 = 0)
    }
}
exports.KscActionEntityAdd = KscActionEntityAdd;
//# sourceMappingURL=KscActionEntityAdd.js.map
