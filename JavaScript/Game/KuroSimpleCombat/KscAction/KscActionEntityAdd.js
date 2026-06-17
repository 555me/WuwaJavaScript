"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KscActionEntityAdd = void 0;
const KscEnv_1 = require("../KscEnv");
KscUtil_1 = require("../KscUtil");
KscActionBase_1 = require("./KscActionBase");
class KscActionEntityAdd extends KscActionBase_1.KscActionBase
{

    constructor(t)
    {

        super(t.CreatureId);
        this.Params = void 0;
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
    async SCd(t, s)
    {

        try
        {

            var i = this.KscCtrl.CurSubModel?.KscPlayerEntity;
            if (s.WaitToBegin && !i && await s.WaitToBegin, !s.Buffs || 0 === s.Buffs.length)
            {

                var r = this.KscCtrl.AddEntityImpl(t, s);
                if (r) return s.OnEntityAdd?.(r), r;
                throw new Error(`战斗实体${

t.GetName()
}外部关联资产安全加载正常,但后续加入异常`)
            }
            var h = Object.keys(s.Buffs);
            a = await this.KscCtrl.LoadBuffAssets(h);
            if (!this.KscCtrl.WorldInit) throw new Error(`加载战斗实体${

t.GetName()
}后，世界已清理`);
            if (this.IsCancel) throw new Error(`加载战斗实体里的Buffs后，任务已被取消;
 Id=${

this.EntityId
}, ` + this.constructor.name);
            var e = this.KscCtrl.AddEntityImpl(t, s);
            if (!e) throw new Error(`战斗实体${

t.GetName()
}外部关联资产安全加载正常,但后续加入异常`);
            s.OnEntityAdd?.(e);
            for (const d of h)
            {

                var o = Number.parseInt(d);
                c = a.get(o);
                n = s.Buffs[d];
                e.ApplyBuffSelf(c), 1 < n && e.UpdateBuffWithStackNumSelf(c, n)
            }
            return e
        }
        catch (t)
        {

            throw this.Warn("Load", "战斗实体安全加入异常" + t), t
        }
    }
}
exports.KscActionEntityAdd = KscActionEntityAdd;
//# sourceMappingURL=KscActionEntityAdd.js.map
