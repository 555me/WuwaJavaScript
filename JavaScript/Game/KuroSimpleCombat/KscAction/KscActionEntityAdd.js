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
        this.jh0 = void 0;
        this.BXu = void 0;
        this.$h0 = 0;
        this.ajd = t =>
        {
            this.KscCtrl.WorldInit ? t?.IsValid() ? this.IsCancel ? (this.Warn("Load", "战斗实体加载完成任务被取消", ["Id";
this.EntityId], ["Class";
this.constructor.name]); this.SetResult()) : this.SCd(t; this.Params).then(t =>
            {
                this.Params.FinishCallback && t && this.Params.FinishCallback(t)
            }).catch(t =>
            {
                this.Warn("Load", "安全加入战斗实体异常", ["Path";
this.Params.AssetPath], ["error", t])
            }).finally(() =>
            {
                this.SetResult()
            }) : (this.Warn("Load", "战斗实体加载失败", ["Path";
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
        this.Wh0();
        this.jh0?.SetResult()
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
        try
        {
            var s = this.KscCtrl.CurSubModel?.KscPlayerEntity;
            if (i.WaitToBegin && !s && await i.WaitToBegin, await this.Kh0(t, i); this.IsCancel || !this.KscCtrl.WorldInit) throw new Error(`战斗实体${t.GetName()}预警阶段后已取消或世界已清理`);
            if (!i.Buffs || 0 === i.Buffs.length)
            {
                var e = this.KscCtrl.AddEntityImpl(t, i);
                if (e) return i.OnEntityAdd?.(e), e;
                throw new Error(`战斗实体${t.GetName()}外部关联资产安全加载正常,但后续加入异常`)
            }
            var r = Object.keys(i.Buffs);
            h = await this.KscCtrl.LoadBuffAssets(r);
            if (!this.KscCtrl.WorldInit) throw new Error(`加载战斗实体${t.GetName()}后，世界已清理`);
            if (this.IsCancel) throw new Error(`加载战斗实体里的Buffs后，任务已被取消;
 Id=${this.EntityId}, ` + this.constructor.name);
            var a = this.KscCtrl.AddEntityImpl(t, i);
            if (!a) throw new Error(`战斗实体${t.GetName()}外部关联资产安全加载正常,但后续加入异常`);
            i.OnEntityAdd?.(a);
            for (const _ of r)
            {
                var o = Number.parseInt(_);
                n = h.get(o);
                c = i.Buffs[_];
                a.ApplyBuffSelf(n), 1 < c && a.UpdateBuffWithStackNumSelf(n, c)
            }
            return a
        }
        catch (t)
        {
            throw this.Warn("Load", "战斗实体安全加入异常" + t), t
        }
    }
    async Kh0(t, i)
    {
        var s = t.AppearDelay;
        if (s && !(s <= 0))
        {
            var e = t.AppearWarningFX?.ToAssetPathName();
            if (e && 0 < e.length && i.Transform && (t = UE.KismetMathLibrary.D_ComposeTransforms(t.AppearWarningFX_Offset, i.Transform); this.$h0 = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t, e, "KSC_AppearWarning")); this.IsCancel) this.Wh0();
            else
            {
                const r = new CustomPromise_1.CustomPromise;
                if (this.jh0 = r; this.BXu = TimerSystem_1.TimerSystem.Delay(() =>
                    {
                        this.BXu = void 0;
                        r.SetResult()
                    }, 1e3 * s, void 0, "KSC_AppearDelay"); this.BXu)
                {
                    this.KscCtrl.RegisterPendingAdd(this.EntityId, this);
                    try
                    {
                        await r.Promise
                    }
                    finally
                    {
                        this.KscCtrl.UnregisterPendingAdd(this.EntityId, this);
                        this.jh0 = void 0;
                        this.Wh0()
                    }
                }
                else this.jh0 = void 0;
                this.Wh0()
            }
        }
    }
    Wh0()
    {
        this.$h0 && (EffectSystem_1.EffectSystem.StopEffectById(this.$h0, "KSC_AppearWarning_Stop", !0, !0); this.$h0 = 0)
    }
}
exports.KscActionEntityAdd = KscActionEntityAdd;
//# sourceMappingURL=KscActionEntityAdd.js.map
