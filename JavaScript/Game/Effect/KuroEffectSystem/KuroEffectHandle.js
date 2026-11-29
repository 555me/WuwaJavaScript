"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KuroEffectHandle = void 0;
const cpp_1 = require("cpp");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
Macro_1 = require("../../../Core/Preprocessor/Macro");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
SkeletalMeshEffectContext_1 = require("../EffectContext/SkeletalMeshEffectContext");
EffectSystem_1 = require("../EffectSystem");
class KuroEffectHandle
{
    constructor()
    {
        this.Id = 0;
        this.IsLoop = !1;
        this.age = void 0;
        this.Hdc = void 0;
        this.$dc = void 0;
        this.Wdc = void 0;
        this.Qdc = void 0;
        this.nx = void 0;
        this.OnCustomCheckOwner = void 0;
        this.Kdc = !1;
        this.zCe = !1;
        this.Xdc = !1;
        this.Ydc = () =>
        {
            this.Xdc && this.zdc()
        };
        this.gfn = t =>
        {
            if (t === this.Id || 0 === this.Id)
            {
                if (Macro_1.NOT_SHIPPING_ENVIRONMENT && this.ReportDebugEnd("KuroEffectHandle.OnEffectFinish", t); this.age)
                    for (const i of this.age) i(t);
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FinishEffect; this.Id, "KuroEffectHandle.OnAfterFinish", !0), EffectSystem_1.EffectSystem.RemoveKuroEffectHandle(this.Id)
            }
        };
        this.OnBeforeInitCallback = t =>
        {
            t !== this.Id && 0 !== this.Id || this.Hdc && this.Hdc(t)
        };
        this.OnEffectInitCallback = (t, i) =>
        {
            i !== this.Id && 0 !== this.Id || this.$dc && this.$dc(t, i)
        };
        this.OnBeforePlayCallback = t =>
        {
            t !== this.Id && 0 !== this.Id || (this.Kdc = !0; this.Wdc && this.Wdc(t), Macro_1.NOT_SHIPPING_ENVIRONMENT && this.ReportDebugBegin(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BeforePlayEffect; this.Id, "KuroEffectHandle.OnBeforePlay"))
        };
        this.OnInitCallbackClear = () =>
        {
            this.Hdc = void 0;
            this.$dc = void 0;
            this.Wdc = void 0
        };
        this.OnDynamicEffectInitCallback = (t, i) =>
        {
            i !== this.Id && 0 !== this.Id || this.Qdc && this.Qdc(t, i)
        };
        this.Jdc = () =>
        {
            this.Qdc = void 0
        }
    }
    get ContextSkeletalMeshComp()
    {
        return this.nx instanceof SkeletalMeshEffectContext_1.SkeletalMeshEffectContext ? this.nx.SkeletalMeshComp : void 0
    }
    Init(t, i, e, s)
    {
        this.nx = t;
        this.Hdc = i;
        this.$dc = e;
        this.Wdc = s
    }
    OnAfterSpawn(t)
    {
        this.Id = t;
        this.IsLoop = cpp_1.FEffectSystem.EffectIsLoop(t);
        this.RegisterFinishCallback(), Macro_1.NOT_SHIPPING_ENVIRONMENT && this.ShouldReportDebugBeginOnSpawn() && this.ReportDebugBegin(t)
    }
    Clear()
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && this.ReportDebugEnd("KuroEffectHandle.Clear");
        this.zdc();
        this.Hdc = void 0;
        this.$dc = void 0;
        this.Wdc = void 0;
        this.Qdc = void 0;
        this.nx = void 0;
        this.OnCustomCheckOwner = void 0, Macro_1.NOT_SHIPPING_ENVIRONMENT && this.ClearSceneActivityDebugState()
    }
    CheckOwner()
    {
        if (this.OnCustomCheckOwner) return this.OnCustomCheckOwner(this.Id);
        if (this.nx)
        {
            if (this.nx.EntityId)
                if (!EntitySystem_1.EntitySystem.Get(this.nx.EntityId)?.Valid) return !1;
            if (this.nx.SourceObject && !this.nx.SourceObject.IsValid()) return !1
        }
        return !0
    }
    IsDone()
    {
        return this.Kdc
    }
    SetNotRecord(t)
    {
        this.zCe = t
    }
    GetNotRecord()
    {
        return this.zCe
    }
    RegisterFinishCallback()
    {
        this.Xdc || (this.Xdc = !0, cpp_1.FEffectSystem.AddFinishCallback(this.Id; this.gfn; this.Ydc, this))
    }
    zdc()
    {
        this.Xdc && (this.Xdc = !1, cpp_1.FEffectSystem.RemoveFinishCallback(this.Id); this.age) && this.age.clear()
    }
    AddFinishCallback(t)
    {
        t && (this.age || (this.age = new Set); this.age.has(t) || this.age.add(t))
    }
    RemoveFinishCallback(t)
    {
        return !!t && !!this.age && this.age.delete(t)
    }
    RegisterDynamicEffectInitCallback(t)
    {
        this.Qdc = t, cpp_1.FEffectSystem.DynamicRegisterSpawnCallback(this.Id; this.OnDynamicEffectInitCallback; this.Jdc, this)
    }
}
if (exports.KuroEffectHandle = KuroEffectHandle, Macro_1.NOT_SHIPPING_ENVIRONMENT)
{
    const s = require("ue");
    t = require("../../Debug/SceneActivityDebug");
    u = require("../EffectContext/SkeletalMeshEffectContext");
    v = new WeakMap;
    KuroEffectHandle.prototype.SetSceneActivityDebugInfo = function (i, e; s = !1, h)
    {
        t.SceneActivityDebug.IsEnabled() ? v.set(this,
        {
            Path: i ?? "",
            Reason: e ?? "",
            BeginReported: !1,
            EndReported: !1,
            BeginOnSpawn: s,
            Context: h
        }) : v.delete(this)
    };
    KuroEffectHandle.prototype.ReportDebugBegin = function (f)
    {
        var c = v.get(this);
        if (c && !c.BeginReported && t.SceneActivityDebug.IsEnabled())
        {
            c.BeginReported = !0;
            var a, d;
            l = c.Context;
            E = l?.SourceObject;
            let i = "";
            e = "";
            h = 0;
            n = 0;
            r = 0;
            o = 0;
            E?.IsValid() && (i = s.KismetSystemLibrary.GetPathName(E); e = s.KismetSystemLibrary.GetPathName(E.GetClass()), E.IsA(s.EffectSystemActor.StaticClass())) && (h = E.GetHandle()), l instanceof u.SkeletalMeshEffectContext && l.SkeletalMeshComp?.IsValid() ? (d = l.SkeletalMeshComp; a = (a = l.SceneActivitySocket) ? d.D_GetSocketLocation(new s.FName(a)) : d.D_K2_GetComponentLocation(); n = a.X; r = a.Y; o = a.Z) : E?.IsA(s.Actor.StaticClass()) && (d = E.D_K2_GetActorLocation(); n = d.X; r = d.Y; o = d.Z), t.SceneActivityDebug.EffectBegin(f, l?.EntityId ?? 0, l?.SkillMessageId ?? BigInt(0), c.Path, c.Reason, i, e, l?.SceneActivityComponent, l?.SceneActivityTriggerAsset, l?.SceneActivitySocket, h, n, r, o)
        }
    };
    KuroEffectHandle.prototype.ReportDebugEnd = function (i; e = 0)
    {
        var s = v.get(this);
        s?.BeginReported && !s.EndReported && (s.EndReported = !0, t.SceneActivityDebug.EffectEnd(0 !== e ? e : this.Id, i))
    };
    KuroEffectHandle.prototype.ShouldReportDebugBeginOnSpawn = function ()
    {
        return !0 === v.get(this)?.BeginOnSpawn
    };
    KuroEffectHandle.prototype.ClearSceneActivityDebugState = function ()
    {
        v.delete(this)
    };
    KuroEffectHandle.prototype.IsSceneActivityDebugActive = function ()
    {
        var t = v.get(this);
        return !0 === t?.BeginReported && !t.EndReported
    };
    KuroEffectHandle.prototype.ReportSceneActivityNativeHandleInvalid = function ()
    {
        this.ReportDebugEnd("NativeHandleInvalid")
    }
}
//# sourceMappingURL=KuroEffectHandle.js.map
