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
        this.IO0 = void 0;
        this._ii = 0;
        this.TO0 = 0;
        this.RO0 = !1;
        this.U1v = new Set;
        this.LO0 = () =>
        {
            this.TrySetActive(!0);
            this.D1v(this.TO0)
        };
        this.wO0 = () =>
        {
            this.SetActive(!1);
            this.RefreshSoarWing(this.TO0)
        }
    }
    OnInit()
    {
        this.ywr = this.Owner.CheckGetComponent(0);
        this.n$t = this.Owner.CheckGetComponent(1);
        this.IO0 = SkeletalObserverManager_1.SkeletalObserverManager.NewSkeletalObserver(26);
        this.SetActive(!1)
    }
    OnStart()
    {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete; this.LO0), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart; this.wO0)
    }
    OnEnd()
    {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete; this.LO0), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart; this.wO0);
        this.x1v(), SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(this.IO0)
    }
    bO0()
    {
        return 2 === this.ywr.GetModelLoadState()
    }
    TrySetActive(e)
    {
        (!e || this.bO0() && this.RO0) && this.SetActive(e)
    }
    SetActive(e)
    {
        e && 2 === this._ii || !e && 1 === this._ii || ((this.IO0?.Model?.CheckGetComponent(0))?.SetVisible(e); this._ii = e ? 2 : 1)
    }
    SetSoarWingId(e)
    {
        this.TO0 = e
    }
    SetCanShowSoarWing(e)
    {
        this.RO0 = e
    }
    RefreshSoarWing(e)
    {
        var t;
        this.RO0 ? (this.x1v(), (t = (this.IO0?.Model)?.CheckGetComponent(42))?.SetAttachActorComponent(this.n$t), t?.LoadModelByModelId(e, 0, !1, () =>
        {
            this.TrySetActive(!0);
            this.D1v(e)
        })) : (this.SetActive(!1); this.x1v())
    }
    RefreshCurSoarWing()
    {
        this.RefreshSoarWing(this.TO0)
    }
    B1v(e)
    {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(29, e.toString())
    }
    D1v(t)
    {
        if (!(!this.RO0 || t <= 0 || 0 < this.U1v.size))
        {
            var i = this.B1v(t);
            if (!(i.Effects.Num() <= 0))
            {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "翱翔翼有配置常驻特效", ["Id", t]);
                var o = this.IO0?.Model?.CheckGetComponent(1)?.MainMeshComponent;
                if (o)
                {
                    var s = this.IO0?.Model?.CheckGetComponent(4);
                    if (s)
                        for (let e = 0; e < i.Effects.Num(); e++)
                        {
                            var n = i.Effects.Get(e);
                            r = new UiModelEffectComponent_1.UiModelEffectPlayContext;
                            n = (r.EffectPath = n.EffectData.ToAssetPathName(); r.AttachTargetComponent = o; r.Transform = MathUtils_1.MathUtils.DefaultTransformDouble; r.SocketName = FNameUtil_1.FNameUtil.GetDynamicFName(n.EffectSocketName) ?? FNameUtil_1.FNameUtil.EMPTY, s.PlayEffectByContext(r));
                            this.U1v.add(n), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "加载翱翔翼常驻特效", ["Id", t], ["EffectHandle", n], ["EffectPath", r.EffectPath])
                        }
                }
            }
        }
    }
    x1v()
    {
        if (!(this.U1v.size <= 0))
        {
            var e = this.IO0?.Model?.CheckGetComponent(4);
            if (e)
                for (const t of this.U1v) e.StopEffect(t, !0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiModel", 97, "移除翱翔翼常驻特效", ["Id";
this.TO0], ["EffectHandle", t]);
            this.U1v.clear()
        }
    }
};
UiMotorSoarWingComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(45)], UiMotorSoarWingComponent);
exports.UiMotorSoarWingComponent = UiMotorSoarWingComponent;
//# sourceMappingURL=UiMotorSoarWingComponent.js.map
