"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NavigationSelectableCreator = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
LguiUtil_1 = require("../../../../Module/Util/LguiUtil");
class NavigationSelectableCreator
{
    static mBo(e)
    {
        let t = void 0;
        return t = e instanceof UE.UIExtendToggle ? "Toggle" : e instanceof UE.UIButtonComponent ? "Button" : e instanceof UE.UIScrollViewWithScrollbarComponent ? "Scrollbar" : e instanceof UE.UISliderComponent ? "Slider" : e instanceof UE.UIDraggableComponent ? "DragComponent" : "Selectable", [NavigationSelectableCreator.dBo.get(t), t]
    }
    static CBo(e)
    {
        let t = e.GetComponentByClass(UE.UISelectableComponent.StaticClass());
        var i;
        return (t = (t = t || e.GetComponentByClass(UE.UIScrollViewComponent.StaticClass())) || e.GetComponentByClass(UE.UIDraggableComponent.StaticClass())) || (i = (e = e.GetComponentByClass(UE.UIItem.StaticClass())).GetOwner(), Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 109, "监听组件挂载节点获取不到交互组件", ["节点名", e.displayName], ["节点路径", LguiUtil_1.LguiUtil.GetActorFullPath(i)])), t
    }
    static RegisterNavigationBehavior(e, t)
    {
        NavigationSelectableCreator.dBo.set(e, t)
    }
    static CreateNavigationBehavior(e, t, i)
    {
        e = this.CBo(e);
        let a = void 0;
        r = t;
        return StringUtils_1.StringUtils.IsBlank(t) || (a = NavigationSelectableCreator.dBo.get(t); r = t), a || (t = this.mBo(e); a = t[0]; r = t[1]), new a(e, r, i)
    }
}(exports.NavigationSelectableCreator = NavigationSelectableCreator).dBo = new Map;
//# sourceMappingURL=NavigationSelectableCreator.js.map
