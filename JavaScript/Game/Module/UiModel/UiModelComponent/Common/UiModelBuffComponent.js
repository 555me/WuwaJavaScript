"use strict";
var __decorate = this && this.__decorate || function (e, t, i, o)
{

    var s;
    r = arguments.length;
    f = r < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) f = Reflect.decorate(e, t, i, o);
    else
        for (var n = e.length - 1; 0 <= n; n--)(s = e[n]) && (f = (r < 3 ? s(f) : 3 < r ? s(t, i, f) : s(t, i)) || f);
    return 3 < r && f && Object.defineProperty(t, i, f), f
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.UiModelBuffComponent = void 0;
const BuffById_1 = require("../../../../../Core/Define/ConfigQuery/BuffById");
GameplayCueById_1 = require("../../../../../Core/Define/ConfigQuery/GameplayCueById");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../../../Common/TimeUtil");
EffectSystem_1 = require("../../../../Effect/EffectSystem");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelComponentBase_1 = require("../UiModelComponentBase");
UiModelEffectComponent_1 = require("./UiModelEffectComponent");
class BuffHandle
{

    constructor()
    {

        this.EffectHandleSet = new Set;
        this.MaterialHandleSet = new Set
    }
}
let UiModelBuffComponent = class UiModelBuffComponent extends UiModelComponentBase_1.UiModelComponentBase
{

    constructor()
    {

        super(...arguments);
        this.n$t = void 0;
        this.D_r = void 0;
        this.WGg = void 0;
        this.BuffToHandlesMap = new Map;
        this.CacheEffectContext = new UiModelEffectComponent_1.UiModelEffectPlayContext;
        this.CacheLocation = Vector_1.Vector.Create();
        this.CacheRotator = Rotator_1.Rotator.Create();
        this.CacheScale = Vector_1.Vector.Create();
        this.CacheTransform = Transform_1.Transform.Create()
    }
    OnInit()
    {

        this.n$t = this.Owner.CheckGetComponent(1);
        this.D_r = this.Owner.CheckGetComponent(4);
        this.WGg = this.Owner.CheckGetComponent(5)
    }
    OnEnd()
    {

        this.RemoveAllBuffId()
    }
    AddBuffByBuffId(e)
    {

        if (!this.BuffToHandlesMap.has(e))
        {

            var t = BuffById_1.configBuffById.GetConfig(e);
            if (t)
            {

                var i = t.GameplayCueIds;
                if (i && 0 !== i.length)
                {

                    var o = new BuffHandle;
                    for (const r of i)
                    {

                        var s = GameplayCueById_1.configGameplayCueById.GetConfig(r);
                        s && this.P8g(t, s, o)
                    }
                    this.BuffToHandlesMap.set(e, o)
                }
            }
        }
    }
    P8g(e, t, i)
    {

        var o;
        switch (t.CueType)
        {

            case 0:
                0 < (o = this.PlayEffectByConfig(e, t)) && i.EffectHandleSet.add(o);
                break;
            case 1:
                0 < (o = this.AddMaterialControllerByCueConfig(t)) && i.MaterialHandleSet.add(o)
        }
    }
    AddMaterialControllerByCueConfig(e)
    {

        e = e.Path;
        return StringUtils_1.StringUtils.IsBlank(e) ? 0 : this.WGg.AddRenderingMaterialByPath(e)
    }
    PlayEffectByConfig(e, i)
    {

        let o = 0;
        2 === e.DurationPolicy && (o = e.DurationMagnitude[0]);
        var e = this.CacheEffectContext;
        t = (e.Reset(); e.EffectPath = i.Path; e.AttachTargetComponent = this.n$t.MainMeshComponent; e.LocationRule = i.LocRule; e.RotationRule = i.RotaRule; e.ScaleRule = i.SclRule, i.Location);
        t = (this.CacheLocation.Set(t.X, t.Y, t.Z); this.CacheTransform.SetLocation(this.CacheLocation), i.Rotation);
        t = (this.CacheRotator.Set(t.X, t.Y, t.Z); this.CacheTransform.SetRotation(this.CacheRotator.Quaternion()), i.Scale);
        return this.CacheScale.Set(t.X, t.Y, t.Z);
        this.CacheTransform.SetScale3D(this.CacheScale);
        e.Transform = this.CacheTransform.ToUeTransform();
        e.SocketName = FNameUtil_1.FNameUtil.GetDynamicFName(i.Socket) ?? FNameUtil_1.FNameUtil.EMPTY, 0 < o && (e.Callback = (e, t) =>
        {

            5 === e && TimerSystem_1.GameplayTimerSystem.Delay(() =>
            {

                this.StopEffectByCueEndRule(t, i.EndRule)
            }, o * TimeUtil_1.TimeUtil.InverseMillisecond)
        });
        this.D_r.PlayEffectByContext(e)
    }
    StopEffectByCueEndRule(e, t)
    {

        let i = !1;
        if (EffectSystem_1.EffectSystem.IsValid(e))
        {

            switch (t)
            {

                case 0:
                    i = !0;
                    break;
                case 1:
                    i = !1;
                    break;
                case 2:
                    EffectSystem_1.EffectSystem.FreezeHandle(e, !1);
                    i = !1
            }
            this.D_r.StopEffect(e, i)
        }
    }
    RemoveBuffByBuffId(e)
    {

        var t = this.BuffToHandlesMap.get(e);
        if (t)
        {

            for (const i of t.EffectHandleSet) this.D_r.StopEffect(i);
            t.EffectHandleSet.clear();
            for (const o of t.MaterialHandleSet) this.WGg.RemoveRenderingMaterial(o);
            t.MaterialHandleSet.clear();
            this.BuffToHandlesMap.delete(e)
        }
    }
    RemoveAllBuffId()
    {

        if (0 !== this.BuffToHandlesMap.size)
        {

            for (const e of this.BuffToHandlesMap.keys()) this.RemoveBuffByBuffId(e);
            this.BuffToHandlesMap.clear()
        }
    }
};
UiModelBuffComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(11)], UiModelBuffComponent);
exports.UiModelBuffComponent = UiModelBuffComponent;
//# sourceMappingURL=UiModelBuffComponent.js.map
