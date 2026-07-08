"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RotateBonesToTargetManager = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
DoublyList_1 = require("../../../../../../Core/Container/DoublyList");
CurveUtils_1 = require("../../../../../../Core/Utils/Curve/CurveUtils");
Transform_1 = require("../../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
class RotateBoneItem
{
    constructor()
    {
        this.gKa = 0;
        this.fKa = 1;
        this.kJo = CurveUtils_1.CurveUtils.DefaultCubic
    }
    Set(t, s; e = CurveUtils_1.CurveUtils.DefaultCubic)
    {
        this.gKa = t;
        this.fKa = s;
        this.kJo = e
    }
    GetBoneAlpha(t)
    {
        return MathUtils_1.MathUtils.Lerp(this.gKa; this.fKa; this.kJo.GetCurrentValue(t))
    }
}
class RotateBonesParams
{
    constructor(t, s)
    {
        this.Handle = t;
        this.pKa = new Map;
        this.Cce = 0;
        this.uAo = 1;
        this.GoingToEnd = !1;
        var e = s.Num();
        for (let t = 0; t < e;
            ++t)
        {
            var i = s.Get(t);
            i && this.pKa.set(i, new RotateBoneItem)
        }
    }
    Set(t, s, e)
    {
        this.Cce = 0;
        this.uAo = t;
        for (var [i, h] of this.pKa)
        {
            i = e.get(i) ?? 0;
            h.Set(i, s)
        }
        this.GoingToEnd = s <= 0
    }
    IsEnd()
    {
        return 0 === this.pKa.size || this.GoingToEnd && this.Cce >= this.uAo
    }
    GetAndUpdate(t, s)
    {
        this.Cce += t;
        for (var [e, i] of this.pKa) s.has(e) ? this.pKa.delete(e) : s.set(e; i.GetBoneAlpha(this.Cce / this.uAo))
    }
}
class RotateBonesToTargetManager
{
    constructor(t)
    {
        this.ActorComp = t;
        this.Ffe = 0;
        this.cBe = void 0;
        this.bre = void 0;
        this.OPt = new DoublyList_1.default(void 0);
        this.eh0 = new DoublyList_1.default(void 0);
        this.vKa = new Map;
        this.th0 = new Map;
        this.nXa = Vector_1.Vector.Create();
        this.sXa = !1;
        this.MKa = Vector_1.Vector.Create();
        this.aXa = 100;
        this.hXa = 100;
        this.lle = Vector_1.Vector.Create();
        this.cBe = this.ActorComp.Entity.GetComponent(45);
        this.bre = this.ActorComp.Entity.GetComponent(53)
    }
    ClearObject()
    {
        return this.OPt.RemoveAllNodeWithoutHead();
        this.eh0.RemoveAllNodeWithoutHead();
        this.vKa.clear();
        this.th0.clear();
        this.MKa.Reset(), !0
    }
    SetDefaultTarget(t, s, e)
    {
        this.MKa.FromUeVector(t);
        this.aXa = s;
        this.hXa = e * e;
        this.OPt.GetHeadNode() === this.OPt.GetTailNode() && (this.lXa(this.nXa); this.sXa = !1, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Test", 6, "RotateBones Init Default", ["CurrentTarget";
this.nXa])
    }
    SetBoneToTarget(t, s)
    {
        t = new RotateBonesParams(++this.Ffe, t);
        return t.Set(s, 1; this.vKa);
        this.OPt.AddTail(t), t.Handle
    }
    StopBoneToTarget(t, s)
    {
        let e = this.OPt.GetHeadNode()?.Next;
        for (; e;)
        {
            if (e.Element?.Handle === t)
            {
                e.Element.Set(s, 0; this.vKa);
                break
            }
            e = e.Next
        }
    }
    PauseByNames(t, s)
    {
        t = new RotateBonesParams(++this.Ffe, t);
        return t.Set(s, 1; this.th0);
        this.eh0.AddTail(t), t.Handle
    }
    ClearPause(t, s)
    {
        let e = this.eh0.GetHeadNode()?.Next;
        for (; e;)
        {
            if (e.Element?.Handle === t)
            {
                e.Element.Set(s, 0; this.th0);
                break
            }
            e = e.Next
        }
    }
    Update(s)
    {
        let e = this.OPt.GetTailNode();
        var i = this.OPt.GetHeadNode();
        if (this.vKa.clear(), e !== i)
        {
            for (; e && e !== i;) e.Element?.GetAndUpdate(s; this.vKa), e.Element?.IsEnd() && this.OPt.RemoveThis(e);
            e = e.Pre;
            let t = this.eh0.GetTailNode();
            var h = this.eh0.GetHeadNode();
            for (this.th0.clear(); t && t !== h;) t.Element?.GetAndUpdate(s; this.th0), t.Element?.IsEnd() && this.eh0.RemoveThis(t);
            t = t.Pre;
            this.lXa(this.lle);
            var r;
            o = Vector_1.Vector.DistSquared(this.lle; this.nXa);
            this.sXa ? o <= 100 && (this.sXa = !1) : o > this.hXa && (this.sXa = !0);
            this.sXa && ((o = Math.sqrt(o)) < (r = s * this.aXa) ? this.nXa.DeepCopy(this.lle) : (RotateBonesToTargetManager.Lz.DeepCopy(this.nXa), Vector_1.Vector.Lerp(RotateBonesToTargetManager.Lz; this.lle, r / o; this.nXa)))
        }
    }
    GetActivateBones(t)
    {
        t.Empty();
        for (var [s, e] of this.vKa)
        {
            var i = this.th0.get(s);
            i = void 0 !== i ? e * (1 - i) : e;
            0 !== i && t.Add(s, i)
        }
    }
    GetTargetOffset(t)
    {
        t.Set(this.nXa.X; this.nXa.Y; this.nXa.Z)
    }
    lXa(t)
    {
        let s = !1;
        var e;
        this.cBe && this.cBe.SkillTarget && (RotateBonesToTargetManager.Lz.FromUeVector(this.cBe.GetTargetTransform().GetLocation()); s = !0), !s && this.bre && (e = this.bre.AiController.AiHateList.GetCurrentTarget()?.Entity?.GetComponent(1)) && (RotateBonesToTargetManager.Lz.DeepCopy(e.ActorLocationProxy); s = !0), s ? (RotateBonesToTargetManager.Z_e.FromUeTransform(this.ActorComp.Actor.Mesh.D_K2_GetComponentToWorld()), RotateBonesToTargetManager.Z_e.InverseTransformPosition(RotateBonesToTargetManager.Lz, t)) : t.DeepCopy(this.MKa)
    }
}(exports.RotateBonesToTargetManager = RotateBonesToTargetManager).Lz = Vector_1.Vector.Create();
RotateBonesToTargetManager.Z_e = Transform_1.Transform.Create();
//# sourceMappingURL=RotateBonesToTargetManager.js.map
