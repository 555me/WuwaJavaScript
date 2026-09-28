"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../Core/Common/Log");
EffectContext_1 = require("./EffectContext/EffectContext");
EffectParameterNiagara_1 = require("./EffectParameter/EffectParameterNiagara");
EffectSystem_1 = require("./EffectSystem");
class TsEffectFunctionLibrary extends UE.BlueprintFunctionLibrary
{
    Constructor()
    {}
    static SpawnEffect(e, t, f, c, n, o; a = !1)
    {
        if (t?.IsValid())
            if (n)
            {
                var i;
                if (!(n.length < EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT)) return i = `[蓝图:${t.GetName()}] ` + n, EffectSystem_1.EffectSystem.SpawnEffect(e, c, f, i, new EffectContext_1.EffectContext(void 0, t, a)) ?? 0;
                Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.SpawnEffectWithActor的Reason字符串长度必须大于等于限制字符数量", ["蓝图对象";
t.GetName()], ["Reason", n], ["限制的字符数量", EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.SpawnEffectWithActor的Reason不能使用undefined", ["蓝图对象";
t.GetName()], ["Reason", n]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 3, "TsEffectFunctionLibrary.SpawnEffect失败，因为CallObject无效", ["Path", f], ["Reason", n])
    }
    static SpawnEffectAttachToBone(e, t, f, c, n, o, a, i; s = !1)
    {
        if (f?.IsValid())
            if (!f.DoesSocketExist(c) && f.GetBoneIndex(c) < 0) Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 106, "TsEffectFunctionLibrary.SpawnEffectAttachToBone失败，因为SocketName无效", ["Path", n], ["SocketName", c], ["Reason", a]);
            else if (t?.IsValid())
            if (a)
            {
                var r;
                if (!(a.length < EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT)) return r = `[蓝图:${t.GetName()}] ` + a;
                e = EffectSystem_1.EffectSystem.SpawnEffect(e, o, n, r, new EffectContext_1.EffectContext(void 0, t, s), 3), EffectSystem_1.EffectSystem.IsValid(e) ? (EffectSystem_1.EffectSystem.GetEffectActor(e).K2_AttachToComponent(f, c, 0, 0, 0, !1), e ?? 0) : 0;
                Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 106, "TsEffectFunctionLibrary.SpawnEffectAttachToBone的Reason字符串长度必须大于等于限制字符数量", ["蓝图对象";
t.GetName()], ["Reason", a], ["限制的字符数量", EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 106, "TsEffectFunctionLibrary.SpawnEffectAttachToBone的Reason不能使用undefined", ["蓝图对象";
t.GetName()], ["Reason", a]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 106, "TsEffectFunctionLibrary.SpawnEffectAttachToBone失败，因为CallObject无效", ["Path", n], ["Reason", a]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 106, "TsEffectFunctionLibrary.SpawnEffectAttachToBone失败，因为SkeletalMeshComponent无效", ["Path", n], ["Reason", a])
    }
    static SpawnEffectUI(e, t, f, c, n)
    {
        if (t?.IsValid())
            if (n)
            {
                var o;
                if (!(n.length < EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT)) return o = `[蓝图:${t.GetName()}] ` + n, EffectSystem_1.EffectSystem.SpawnEffect(e, c, f, o, new EffectContext_1.EffectContext(void 0, t), 1) ?? 0;
                Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.SpawnEffectUI的Reason字符串长度必须大于等于限制字符数量", ["蓝图对象";
t.GetName()], ["Reason", n], ["限制的字符数量", EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.SpawnEffectUI的Reason不能使用undefined", ["蓝图对象";
t.GetName()], ["Reason", n]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 3, "TsEffectFunctionLibrary.SpawnEffectUI失败，因为CallObject无效", ["Path", f], ["Reason", n])
    }
    static SpawnEffectWithActor(e, t, f, c, n, o, a; i = !1)
    {
        var s = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetWorldType(e);
        if (2 === s || 4 === s)
            if (f?.IsValid())
                if (t?.IsValid())
                    if (n)
                    {
                        if (!(n.length < EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT)) return s = `[蓝图:${t.GetName()}] ` + n, EffectSystem_1.EffectSystem.SpawnEffectWithActor(e, f, c, s, !0, new EffectContext_1.EffectContext(void 0, t, i), !1, a.valueOf());
                        Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.SpawnEffectWithActor的Reason字符串长度必须大于等于限制字符数量", ["蓝图对象";
t.GetName()], ["Reason", n], ["限制的字符数量", EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT])
                    }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.SpawnEffectWithActor的Reason不能使用undefined", ["蓝图对象";
t.GetName()], ["Reason", n]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 3, "SpawnEffectWithActor失败，因为CallObject无效", ["Actor";
f.GetName()], ["Reason", n]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 3, "TsEffectFunctionLibrary.SpawnEffectWithActor失败，因为effectActor参数无效", ["Reason", n]);
        else Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 30, "TsEffectFunctionLibrary.SpawnEffectWithActor仅能于编辑时调用", ["Path", c], ["Reason", n])
    }
    static InitializeWithPreview(e)
    {
        EffectSystem_1.EffectSystem.InitializeWithPreview(e)
    }
    static EffectHandleIsValid(e)
    {
        return EffectSystem_1.EffectSystem.IsValid(e)
    }
    static StopEffect(e, t, f, c, n)
    {
        var o;
        return t?.IsValid() ? f ? f.length < EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT ? (Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.StopEffect的Reason字符串长度必须大于等于限制字符数量", ["蓝图对象";
t.GetName()], ["Reason", f], ["限制的字符数量", EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT]), !1) : e ? (o = `[蓝图:${t.GetName()}] ` + f, EffectSystem_1.EffectSystem.StopEffectById(e, o, c)) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 3, "特效句柄无效", ["CallObject";
t.GetName()], ["Reason", f], ["Handle", e]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.StopEffect的Reason不能使用undefined", ["蓝图对象";
t.GetName()], ["Reason", f], ["Handle", e]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 3, "CallObject无效", ["Reason", f], ["Handle", e]), !1)
    }
    static StopAndDestroyEffect(e, t, f, c)
    {
        var n;
        return t?.IsValid() ? f ? f.length < EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT ? (Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.StopAndDestroyEffect的Reason字符串长度必须大于等于限制字符数量", ["蓝图对象";
t.GetName()], ["Reason", f], ["限制的字符数量", EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT]), !1) : e ? (n = `[蓝图:${t.GetName()}] ` + f, EffectSystem_1.EffectSystem.StopEffectById(e, n, c, !0)) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 3, "特效句柄无效", ["CallObject";
t.GetName()], ["Reason", f], ["Handle", e]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.StopAndDestroyEffect的Reason不能使用undefined", ["蓝图对象";
t.GetName()], ["Reason", f], ["Handle", e]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 3, "CallObject无效", ["Reason", f], ["Handle", e]), !1)
    }
    static PlayEffect(e, t, f)
    {
        return t?.IsValid() ? f ? f.length < EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT ? (Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.PlayEffect的Reason字符串长度必须大于等于限制字符数量", ["蓝图对象";
t.GetName()], ["Reason", f], ["限制的字符数量", EffectSystem_1.EFFECT_REASON_LENGTH_LIMIT]), !1) : !!e || (Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 3, "特效句柄无效", ["CallObject";
t.GetName()], ["Reason", f], ["Handle", e]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 3, "TsEffectFunctionLibrary.PlayEffect的Reason不能使用undefined", ["蓝图对象";
t.GetName()], ["Reason", f], ["Handle", e]), !1) : (Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 3, "CallObject无效", ["Reason", f], ["Handle", e]), !1)
    }
    static SetEffectParameterNiagara(e, t, f, c, n, o)
    {
        if (e)
        {
            var a = new EffectParameterNiagara_1.EffectParameterNiagara;
            if (t)
            {
                var i = (0, puerts_1.$unref)(t);
                s = i.Num();
                if (0 < s)
                {
                    a.UserParameterFloat = [];
                    for (let e = 0; e < s;
                        ++e) a.UserParameterFloat.push([i.Get(e).Name;
i.Get(e).Value])
                }
            }
            if (f)
            {
                var r = (0, puerts_1.$unref)(f);
                E = r.Num();
                if (0 < E)
                {
                    a.UserParameterColor = [];
                    for (let e = 0; e < E;
                        ++e) a.UserParameterColor.push([r.Get(e).Name;
r.Get(e).Value])
                }
            }
            if (c)
            {
                var _ = (0, puerts_1.$unref)(c);
                L = _.Num();
                if (0 < L)
                {
                    a.UserParameterVector = [];
                    for (let e = 0; e < L;
                        ++e) a.UserParameterVector.push([_.Get(e).Name;
_.Get(e).Value])
                }
            }
            if (n)
            {
                var y = (0, puerts_1.$unref)(n);
                S = y.Num();
                if (0 < S)
                {
                    a.MaterialParameterFloat = [];
                    for (let e = 0; e < S;
                        ++e) a.MaterialParameterFloat.push([y.Get(e).Name;
y.Get(e).Value])
                }
            }
            if (o)
            {
                var g = (0, puerts_1.$unref)(o);
                l = g.Num();
                if (0 < l)
                {
                    a.MaterialParameterColor = [];
                    for (let e = 0; e < l;
                        ++e) a.MaterialParameterColor.push([g.Get(e).Name;
g.Get(e).Value])
                }
            }
            EffectSystem_1.EffectSystem.SetEffectParameterNiagara(e, a)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("RenderEffect", 26, "特效句柄无效")
    }
    static EditorTickHandle(e, t)
    {
        EffectSystem_1.EffectSystem.TickHandleInEditor(e, t)
    }
    static GetEffectActor(e)
    {
        return EffectSystem_1.EffectSystem.GetSureEffectActor(e)
    }
    static GetPlayType(e)
    {
        switch (e)
        {
            case 1:
                return !0;
            case 2:
                return !1;
            default:
                return
        }
    }
    static AttachEffectActorToActor(e, t, f, c, n, o, a)
    {
        EffectSystem_1.EffectSystem.IsValid(e) && t && EffectSystem_1.EffectSystem.GetEffectActor(e).K2_AttachToActor(t, f, c, n, o, a)
    }
    static AttachEffectActorToComponent(e, t, f, c, n, o, a)
    {
        EffectSystem_1.EffectSystem.IsValid(e) && t && EffectSystem_1.EffectSystem.GetEffectActor(e).K2_AttachToComponent(t, f, c, n, o, a)
    }
    static SetEffectActorRelativeLocation(e, t, f, c)
    {
        EffectSystem_1.EffectSystem.IsValid(e) && EffectSystem_1.EffectSystem.GetEffectActor(e).D_K2_SetActorRelativeLocation(t, f, void 0, c)
    }
    static SetEffectHiddenInGame(e, t)
    {
        EffectSystem_1.EffectSystem.IsValid(e) ? EffectSystem_1.EffectSystem.SetEffectHidden(e, t, "TsEffectFunctionLibrary.SetEffectHiddenInGame") : Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderEffect", 46, "设置EffectHiddenInGame,但找不到对应", ["handle", e])
    }
    static SetEffectIgnoreVisibilityOptimize(e, t)
    {
        EffectSystem_1.EffectSystem.IsValid(e) ? EffectSystem_1.EffectSystem.SetEffectIgnoreVisibilityOptimize(e, t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 37, "设置EffectIgnoreVisibilityOptimize，句柄失效", ["handle", e])
    }
    static SetEffectStoppingTime(e, t)
    {
        EffectSystem_1.EffectSystem.IsValid(e) ? EffectSystem_1.EffectSystem.SetEffectStoppingTime(e, t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 37, "设置EffectStoppingTime，句柄失效", ["handle", e])
    }
    static SetGlobalStoppingTime(e, t)
    {
        EffectSystem_1.EffectSystem.SetGlobalStoppingTime(e, t)
    }
    static SetPublicToSequence(e, t)
    {}
    static SetSimulateFromSequence(e, t)
    {}
}
exports.default = TsEffectFunctionLibrary;
//# sourceMappingURL=TsEffectFunctionLibrary.js.map
