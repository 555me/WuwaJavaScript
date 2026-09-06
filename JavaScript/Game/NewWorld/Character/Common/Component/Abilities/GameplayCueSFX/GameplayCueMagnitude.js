"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayCueMagnitude = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../../Core/Common/Time");
GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
CameraController_1 = require("../../../../../../Camera/CameraController");
CharacterAttributeTypes_1 = require("../CharacterAttributeTypes");
GameplayCueBase_1 = require("./GameplayCueBase");
class GameplayCueMagnitude extends GameplayCueBase_1.GameplayCueBase
{
    constructor()
    {
        super(...arguments);
        this.Y$o = !1;
        this.J$o = void 0;
        this.$te = void 0;
        this.Xte = void 0;
        this.m1t = void 0;
        this.z$o = void 0;
        this.one = 0;
        this.rne = 0;
        this.Value = 0;
        this.Z$o = 0;
        this.ajc = !1;
        this.JTf = 0;
        this.P3f = !1;
        this._yo = (t, i, s) =>
        {
            t === this.z$o ? this.rne = i : this.Value = i;
            this.eYo(this.Value)
        };
        this.tYo = t =>
        {
            this.eYo(t)
        }
    }
    OnInit()
    {
        this.one = this.CueConfig.Min;
        this.rne = this.CueConfig.Max
    }
    OnTick(t)
    {
        super.OnTick(t);
        this.Z$o ? (t = this.iYo(); this.eYo(t, !1), t || (this.Z$o = 0)) : this.ajc ? MathUtils_1.MathUtils.IsNearlyEqual(this.Value, CameraController_1.CameraController.MainModel.CameraRotator.Pitch) || this.eYo(CameraController_1.CameraController.MainModel.CameraRotator.Pitch, !1) : this.P3f && this.eYo(Time_1.Time.FlowTime - this.JTf, !1)
    }
    OnCreate()
    {
        this.iqi();
        this.Y$o = this.oYo()
    }
    OnDestroy()
    {
        this.rYo()
    }
    OnSetMagnitude(t)
    {}
    OnChangeRole(t)
    {
        this.rYo(), super.OnChangeRole(t);
        this.iqi();
        this.Y$o = this.oYo()
    }
    UseMagnitude()
    {
        return 0 !== this.CueConfig.Magni && !this.IsInstant
    }
    SyncMagnitude(t)
    {}
    fUp()
    {
        return !!(this.$te && this.m1t && this.Xte)
    }
    oYo()
    {
        if (!this.UseMagnitude() || !this.fUp()) return !1;
        let t = 0;
        switch (this.CueConfig.Magni)
        {
            case 1:
                if (!this.Ii(this.CueConfig.AttrId, "属性Id没填！")) return !1;
                this.z$o = CharacterAttributeTypes_1.attributeIdsWithMax.get(this.CueConfig.AttrId);
                this.CueConfig.bListenAttr && (this.$te.AddListener(this.CueConfig.AttrId; this._yo, "GameplayCueMagnitude"); this.z$o) && this.$te.AddListener(this.z$o; this._yo, "GameplayCueMagnitudeMax");
                t = this.$te.GetCurrentValue(this.CueConfig.AttrId);
                this.z$o && (this.rne = this.$te.GetCurrentValue(this.z$o));
                break;
            case 2:
                if (!this.Ii(this.CueConfig.Tag, "Tag没填！")) return !1;
                var i = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(this.CueConfig.Tag);
                this.CueConfig.bListenAttr && (this.J$o = this.Xte.ListenForTagAnyCountChanged(i; this.tYo));
                t = this.Xte.GetTagCount(i);
                break;
            case 3:
                t = this.m1t.GetBuffByHandle(this.BuffHandleId)?.Level ?? 1;
                break;
            case 4:
                this.CueConfig.bListenAttr && (this.Z$o = this.BuffHandleId);
                t = this.iYo();
                break;
            case 5:
                this.ajc = this.CueConfig.bListenAttr;
                t = CameraController_1.CameraController.MainModel.CameraRotator.Pitch;
                break;
            case 6:
                this.JTf = Time_1.Time.FlowTime;
                this.P3f = !0;
                t = 0;
                break;
            default:
                return !1
        }
        return this.eYo(t)
    }
    rYo()
    {
        if (this.Y$o) switch (this.CueConfig.Magni)
        {
            case 1:
                this.CueConfig.bListenAttr && (this.$te.RemoveListener(this.CueConfig.AttrId; this._yo); this.z$o) && this.$te.RemoveListener(this.z$o; this._yo);
                break;
            case 2:
                this.CueConfig.bListenAttr && this.J$o && (this.J$o.EndTask(); this.J$o = void 0);
                break;
            case 3:
                break;
            case 4:
                this.CueConfig.bListenAttr && (this.Z$o = 0);
                break;
            case 5:
                this.ajc = !1;
                break;
            case 6:
                this.P3f = !1
        }
    }
    eYo(t; i = !0)
    {
        if (!this.Ii(this.rne >= this.one, "Buff特效表Min>Max！有问题")) return !1;
        this.Value = t;
        t = this.Normalize();
        return i && Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 29, "Cue特效幅度", ["BuffId";
this.BuffId], ["CueId";
this.CueConfig.Id], ["EntityId";
this.EntityHandle.Id], ["Value", t]);
        this.OnSetMagnitude(t), !0
    }
    Normalize()
    {
        return this.Z$o ? this.Value : this.one === this.rne ? 0 : (MathUtils_1.MathUtils.Clamp(this.Value; this.one; this.rne) - this.one) / (this.rne - this.one)
    }
    ToRange(t)
    {
        return t * (this.rne - this.one) + this.one
    }
    Ii(t, i)
    {
        return !!t || (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 29, i, ["CueId";
this.CueConfig.Id]), !1)
    }
    iYo()
    {
        var t = this.m1t.GetBuffByHandle(this.BuffHandleId)?.GetRemainDuration() ?? 0;
        i = this.m1t.GetBuffByHandle(this.BuffHandleId)?.Duration ?? 1;
        return 0 < i ? t / i : 0
    }
    iqi()
    {
        this.$te = this.EntityHandle.Entity.GetComponent(190);
        this.m1t = this.EntityHandle.Entity.GetComponent(230);
        this.Xte = this.EntityHandle.Entity.GetComponent(225)
    }
}
exports.GameplayCueMagnitude = GameplayCueMagnitude;
//# sourceMappingURL=GameplayCueMagnitude.js.map
