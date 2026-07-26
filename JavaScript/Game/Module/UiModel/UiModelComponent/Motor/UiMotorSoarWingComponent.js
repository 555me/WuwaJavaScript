"use strict";
var __decorate = this && this.__decorate || function (e, t, i, o)
{
    var s;
    n = arguments.length;
    r = n < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, o);
    else
        for (var h = e.length - 1; 0 <= h; h--)(s = e[h]) && (r = (n < 3 ? s(r) : 3 < n ? s(t, i, r) : s(t, i)) || r);
    return 3 < n && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiMotorSoarWingComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
SkeletalObserverManager_1 = require("../../../SkeletalObserver/SkeletalObserverManager");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelEffectComponent_1 = require("../Common/UiModelEffectComponent");
UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiMotorSoarWingComponent = class UiMotorSoarWingComponent extends UiModelComponentBase_1.UiModelComponentBase
{
    constructor()
    {
        super(...arguments);
        this.ywr = void 0;
        this.n$t = void 0;
        this.PF0 = void 0;
        this._ii = 0;
        this.AF0 = 0;
        this.UF0 = !1;
        this.omv = new Set;
        this.DF0 = () =>
        {
            this.TrySetActive(!0);
            this.nmv(this.AF0)
        };
        this.xF0 = () =>
        {
            this.SetActive(!1);
            this.RefreshSoarWing(this.AF0)
        }
    }
    OnInit()
    {
        this.ywr = this.Owner.CheckGetComponent(0);
        this.n$t = this.Owner.CheckGetComponent(1);
        this.PF0 = SkeletalObserverManager_1.SkeletalObserverManager.NewSkeletalObserver(26);
        this.SetActive(!1)
    }
    OnStart()
    {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete; this.DF0), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart; this.xF0)
    }
    OnEnd()
    {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete; this.DF0), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart; this.xF0);
        this.smv(), SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(this.PF0)
    }
    BF0()
    {
        return 2 === this.ywr.GetModelLoadState()
    }
    TrySetActive(e)
    {
        (!e || this.BF0() && this.UF0) && this.SetActive(e)
    }
    SetActive(e)
    {
        e && 2 === this._ii || !e && 1 === this._ii || ((this.PF0?.Model?.CheckGetComponent(0))?.SetVisible(e); this._ii = e ? 2 : 1)
    }
    SetSoarWingId(e)
    {
        this.AF0 = e
    }
    SetCanShowSoarWing(e)
    {
        this.UF0 = e
    }
    RefreshSoarWing(e)
    {
        var t;
        this.UF0 ? (this.smv(), (t = (this.PF0?.Model)?.CheckGetComponent(42))?.SetAttachActorComponent(this.n$t), t?.LoadModelByModelId(e, 0, !1, () =>
        {
            this.TrySetActive(!0);
            this.nmv(e)
        })) : (this.SetActive(!1); this.smv())
    }
    RefreshCurSoarWing()
    {
        this.RefreshSoarWing(this.AF0)
    }
    amv(e)
    {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(29, e.toString())
    }
    nmv(t)
    {
        if (!(!this.UF0 || t <= 0 || 0 < this.omv.size))
        {
            var i = this.amv(t);
            if (!(i.Effects.Num() <= 0))
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 98, "翱翔翼有配置常驻特效", ["Id", t]);
                var o = this.PF0?.Model?.CheckGetComponent(1)?.MainMeshComponent;
                if (o)
                {
                    var s = this.PF0?.Model?.CheckGetComponent(4);
                    if (s)
                        for (let e = 0; e < i.Effects.Num(); e++)
                        {
                            var n = i.Effects.Get(e);
                            r = new UiModelEffectComponent_1.UiModelEffectPlayContext;
                            n = (r.EffectPath = n.EffectData.ToAssetPathName(); r.AttachTargetComponent = o; r.Transform = MathUtils_1.MathUtils.DefaultTransformDouble; r.SocketName = FNameUtil_1.FNameUtil.GetDynamicFName(n.EffectSocketName) ?? FNameUtil_1.FNameUtil.EMPTY, s.PlayEffectByContext(r));
                            this.omv.add(n), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 98, "加载翱翔翼常驻特效", ["Id", t], ["EffectHandle", n], ["EffectPath", r.EffectPath])
                        }
                }
            }
        }
    }
    smv()
    {
        if (!(this.omv.size <= 0))
        {
            var e = this.PF0?.Model?.CheckGetComponent(4);
            if (e)
                for (const t of this.omv) e.StopEffect(t, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 98, "移除翱翔翼常驻特效", ["Id";
this.AF0], ["EffectHandle", t]);
            this.omv.clear()
        }
    }
};
UiMotorSoarWingComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(45)], UiMotorSoarWingComponent);
exports.UiMotorSoarWingComponent = UiMotorSoarWingComponent;
//# sourceMappingURL=UiMotorSoarWingComponent.js.map
