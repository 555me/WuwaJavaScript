"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s)
{

    var o;
    h = arguments.length;
    n = h < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, s);
    else
        for (var r = e.length - 1; 0 <= r; r--)(o = e[r]) && (n = (h < 3 ? o(n) : 3 < h ? o(t, i, n) : o(t, i)) || n);
    return 3 < h && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.UiModelFadeComponent = void 0;
const UE = require("ue");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiModelFadeComponent = class UiModelFadeComponent extends UiModelComponentBase_1.UiModelComponentBase
{

    constructor()
    {

        super(...arguments);
        this.ywr = void 0;
        this.FHt = 0;
        this.zwr = 0;
        this.gle = 0;
        this.r1t = 0;
        this.kJo = void 0;
        this.APn = !1;
        this.hJ = ResourceSystem_1.ResourceSystem.InvalidId;
        this.FadeFinishCallBack = void 0
    }
    OnCreate()
    {

        this.APn = !1
    }
    OnInit()
    {

        this.ywr = this.Owner.CheckGetComponent(0)
    }
    OnEnd()
    {

        this.NeedTick && this.ywr?.SetDitherEffect(this.zwr);
        this.APn = !0;
        this.av()
    }
    Fade(t, i, s, e, o)
    {

        this.APn || (this.av(); e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e); this.hJ = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.CurveFloat; e =>
        {

            e && this.oLm(t, i, s, e, o)
        }, 100, "Ui.UiSceneModel"))
    }
    oLm(e, t, i, s, o)
    {

        this.APn || (this.FHt = e; this.zwr = t; this.r1t = i; this.kJo = s; this.gle = 0; this.NeedTick = !0; this.FadeFinishCallBack = o; this.ywr?.SetDitherEffect(e))
    }
    Tick(e)
    {

        this.gle += 1e3 * e;
        this.kJo && (e = this.kJo.GetFloatValue(this.gle / this.r1t) * (this.zwr - this.FHt) + this.FHt; this.ywr?.SetDitherEffect(e));
        this.gle >= this.r1t && (this.FadeFinishCallBack?.(); this.av())
    }
    StopFade()
    {

        this.av()
    }
    X3i()
    {

        this.hJ !== ResourceSystem_1.ResourceSystem.InvalidId && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.hJ);
        this.hJ = ResourceSystem_1.ResourceSystem.InvalidId
    }
    av()
    {

        this.FHt = 0;
        this.zwr = 0;
        this.r1t = 0;
        this.kJo = void 0;
        this.gle = 0;
        this.NeedTick = !1;
        this.FadeFinishCallBack = void 0;
        this.X3i()
    }
};
UiModelFadeComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(8)], UiModelFadeComponent);
exports.UiModelFadeComponent = UiModelFadeComponent;
//# sourceMappingURL=UiModelFadeComponent.js.map
