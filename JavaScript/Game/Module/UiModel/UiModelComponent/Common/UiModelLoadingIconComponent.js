"use strict";
var __decorate = this && this.__decorate || function (e, i, t, o)
{
    var n;
    s = arguments.length;
    r = s < 3 ? i : null === o ? o = Object.getOwnPropertyDescriptor(i, t) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, i, t, o);
    else
        for (var h = e.length - 1; 0 <= h; h--)(n = e[h]) && (r = (s < 3 ? n(r) : 3 < s ? n(i, t, r) : n(i, t)) || r);
    return 3 < s && r && Object.defineProperty(i, t, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiModelLoadingIconComponent = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
UiLayerType_1 = require("../../../../Ui/Define/UiLayerType");
UiLayer_1 = require("../../../../Ui/UiLayer");
RoleModelLoadingItem_1 = require("../../../RoleUi/Component/RoleModelLoadingItem");
UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine");
UiModelUtil_1 = require("../../UiModelUtil");
UiModelComponentBase_1 = require("../UiModelComponentBase");
let UiModelLoadingIconComponent = class UiModelLoadingIconComponent extends UiModelComponentBase_1.UiModelComponentBase
{
    constructor()
    {
        super(...arguments);
        this.UiModelActorComponent = void 0;
        this.UiModelDataComponent = void 0;
        this.LoadingItem = void 0;
        this.n6y = void 0;
        this.eBr = () =>
        {
            this.NeedTick = !0;
            this.s6y();
            this.LoadingItem.SetLoadingActive(!0)
        };
        this.Fwr = () =>
        {
            this.NeedTick = !1;
            this.LoadingItem.SetLoadingActive(!1)
        }
    }
    OnInit()
    {
        this.LoadingItem = new RoleModelLoadingItem_1.RoleModelLoadingItem;
        this.LoadingItem.CreateByResourceIdAsync("UiItem_Loading_Prefab", UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Pop));
        this.UiModelActorComponent = this.Owner.CheckGetComponent(1);
        this.UiModelDataComponent = this.Owner.CheckGetComponent(0)
    }
    OnStart()
    {
        EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart; this.eBr), EventSystem_1.EventSystem.AddWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete; this.Fwr)
    }
    OnTick(e)
    {
        this.s6y()
    }
    OnEnd()
    {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.BeforeUiModelLoadStart; this.eBr), EventSystem_1.EventSystem.RemoveWithTarget(this.Owner, EventDefine_1.EEventName.OnUiModelLoadComplete; this.Fwr);
        this.LoadingItem.Destroy()
    }
    SetLoadingOpen(e)
    {
        this.LoadingItem.SetLoadingOpen(e)
    }
    SetLoadingActive(e)
    {
        this.LoadingItem.SetLoadingActive(e)
    }
    SetFollowUiItem(e)
    {
        this.n6y = e;
        this.NeedTick && this.s6y()
    }
    s6y()
    {
        var e = this.n6y;
        if (e)
        {
            if (e.IsValid())
            {
                var i = e.GetLGUISpaceAbsolutePosition();
                t = e.GetPivot();
                o = UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Pop);
                if (!o) return;
                var n = o.GetLGUISpaceAbsolutePosition();
                s = o.GetPivot();
                r = n.X + (.5 - s.X) * o.GetWidth();
                n = n.Y + (.5 - s.Y) * o.GetHeight();
                s = new UE.Vector2D(i.X + (.5 - t.X) * e.GetWidth() - r, i.Y + (.5 - t.Y) * e.GetHeight() - n);
                this.LoadingItem.SetIconPosition(s)
            }
        }
        else this.UiModelDataComponent?.GetLoadingIconFollowState() && this.UiModelActorComponent && (o = UiModelUtil_1.UiModelUtil.GetActorLguiPos(this.UiModelActorComponent.GetActor()); this.LoadingItem.SetIconPosition(o))
    }
};
UiModelLoadingIconComponent = __decorate([(0, UiModelComponentDefine_1.RegisterUiModelComponent)(3)], UiModelLoadingIconComponent);
exports.UiModelLoadingIconComponent = UiModelLoadingIconComponent;
//# sourceMappingURL=UiModelLoadingIconComponent.js.map
