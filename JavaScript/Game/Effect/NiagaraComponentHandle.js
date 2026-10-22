"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NiagaraComponentHandle = void 0;
const UE = require("ue");
class EmitterFloatParam
{
    constructor()
    {
        this.EmitterName = "";
        this.VariableName = "";
        this.FloatValue = 0
    }
}
class EmitterVector4Param
{
    constructor()
    {
        this.EmitterName = "";
        this.VariableName = "";
        this.Vector4Value = void 0
    }
}
class EmitterCustomTextureParam
{
    constructor()
    {
        this.EmitterName = "";
        this.VariableName = "";
        this.TextureValue = void 0
    }
}
class NiagaraComponentHandle
{
    constructor()
    {
        this.Upe = void 0;
        this.Ape = void 0;
        this.gAl = void 0;
        this.AkM = void 0;
        this.Ppe = void 0;
        this.xpe = void 0;
        this.wpe = void 0;
        this.nvl = void 0;
        this.vN1 = void 0;
        this.svl = void 0;
        this.avl = void 0;
        this.CAl = void 0;
        this.bForceSolo = void 0;
        this._Kl = void 0;
        this.lF_ = void 0;
        this.gUc = void 0
    }
    IsValid()
    {
        return !0
    }
    SetNiagaraVariableFloat(t, i)
    {
        this.Upe || (this.Upe = new Map);
        this.Upe.set(t, i)
    }
    SetNiagaraVariableVec3(t, i)
    {
        this.Ape || (this.Ape = new Map);
        this.Ape.set(t, i)
    }
    SetIntParameter(t, i)
    {
        this.Ppe || (this.Ppe = new Map);
        this.Ppe.set(t, i)
    }
    SetFloatParameter(t, i)
    {
        this.xpe || (this.xpe = new Map);
        this.xpe.set(t, i)
    }
    SetColorParameter(t, i)
    {
        this.wpe || (this.wpe = new Map);
        this.wpe.set(t, i)
    }
    SetVectorParameter(t, i)
    {
        this.nvl || (this.nvl = new Map);
        this.nvl.set(t, i)
    }
    SetVectorArrayParameter(t, i)
    {
        this.vN1 || (this.vN1 = new Map);
        this.vN1.set(t, i)
    }
    SetKuroNiagaraEmitterFloatParam(t, i, s)
    {
        this.svl || (this.svl = new Array);
        var a = new EmitterFloatParam;
        a.EmitterName = t;
        a.VariableName = i;
        a.FloatValue = s;
        this.svl.push(a)
    }
    SetKuroNiagaraEmitterVectorParam(t, i, s)
    {
        this.avl || (this.avl = new Array);
        var a = new EmitterVector4Param;
        a.EmitterName = t;
        a.VariableName = i;
        a.Vector4Value = s;
        this.avl.push(a)
    }
    SetNiagaraVariableLinearColor(t, i)
    {
        this.gAl || (this.gAl = new Map);
        this.gAl.set(t, i)
    }
    SetVariableTypedObject(t, i, s)
    {
        this.AkM || (this.AkM = new Map);
        this.AkM.set(t, [i, s])
    }
    SetCastShadow(t)
    {
        this._Kl = t
    }
    SetEnviInteractionComp(t)
    {
        this.lF_ = t
    }
    SetKuroNiagaraEmitterCustomTexture(t, i, s)
    {
        this.CAl || (this.CAl = new Array);
        var a = new EmitterCustomTextureParam;
        a.EmitterName = t;
        a.VariableName = i;
        a.TextureValue = s;
        this.CAl.push(a)
    }
    SetEmitterQualityLevelBias(t)
    {
        this.gUc = t
    }
    InitNiagaraComponent(t)
    {
        if (t)
        {
            if (this.Upe)
                for (var [i, s] of this.Upe) t.SetNiagaraVariableFloat(i, s);
            if (this.Ape)
                for (var [a, r] of this.Ape) t.SetNiagaraVariableVec3(a, r);
            if (this.Ppe)
                for (var [h, o] of this.Ppe) t.SetIntParameter(h, o);
            if (this.xpe)
                for (var [e, n] of this.xpe) t.SetFloatParameter(e, n);
            if (this.wpe)
                for (var [v, f] of this.wpe) t.SetColorParameter(v, f);
            if (this.nvl)
                for (var [m, d] of this.nvl) t.SetVectorParameter(m, d);
            if (this.vN1)
                for (var [c, l] of this.vN1) UE.NiagaraDataInterfaceArrayFunctionLibrary.SetNiagaraArrayVector(t, c, l);
            if (this.svl)
                for (const E of this.svl) t.SetKuroNiagaraEmitterFloatParam(E.EmitterName, E.VariableName, E.FloatValue);
            if (this.avl)
                for (const P of this.avl) t.SetKuroNiagaraEmitterVectorParam(P.EmitterName, P.VariableName, P.Vector4Value);
            if (this.gAl)
                for (var [u, p] of this.gAl) t.SetNiagaraVariableLinearColor(u, p);
            if (this.AkM)
                for (var [w, S] of this.AkM) t.SetVariableTypedObject(w, S[0], S[1]);
            if (this.CAl)
                for (const V of this.CAl) t.SetKuroNiagaraEmitterCustomTexture(V.EmitterName, V.VariableName, V.TextureValue);
            void 0 !== this._Kl && t.SetCastShadow(this._Kl), void 0 !== this.bForceSolo && (t.bForceSolo = this.bForceSolo), void 0 !== this.lF_ && this.lF_.SetNiagaraCompShiftColor(t), void 0 !== this.gUc && t.SetEmitterQualityLevelBias(this.gUc)
        }
    }
}
exports.NiagaraComponentHandle = NiagaraComponentHandle;
//# sourceMappingURL=NiagaraComponentHandle.js.map
