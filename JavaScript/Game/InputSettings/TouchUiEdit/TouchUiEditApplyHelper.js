"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TouchUiEditApplyHelper = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    CommonTouchUiEditDataFacade_1 = require("./Common/CommonTouchUiEditDataFacade");
class TouchUiEditApplyHelper {
    static RvC(o, t, i, a) {
        var r = o.GetRootActor();
        if (r && r.IsValid()) {
            var l = r.GetComponentByClass(UE.LGUIComponentsRegistry.StaticClass());
            if (l)
                for (let e = -1; e < l.Components.Num(); e++) {
                    var n, c = i.GetStorageId(t, e);
                    if (0 !== c) {
                        let o = void 0;
                        (o = -1 === e ? r : l.Components.Get(e)) && (n = o.GetComponentByClass(UE.UIItem
                            .StaticClass())) && c && a(n, i, c, e)
                    }
                }
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("TouchUiEdit", 74, "遍历触屏键位失败, 传入的Panel可能已经销毁, 请检查调用时机", [
            "Panel", t
        ])
    }
    static ApplyCommonTouchUiEditData(o, e, a) {
        var t;
        Info_1.Info.IsInTouch() && (t = ControllerHolder_1.ControllerHolder.TouchUiEditController.GetDataFacade(
            CommonTouchUiEditDataFacade_1.CommonTouchUiEditDataFacade)) && (t.SetGroup(o), this.RvC(e, a, t, (o,
            e, t, i) => {
            this.bCd.has(t) || this.bCd.set(t, [o.GetAnchorOffsetX(), o.GetAnchorOffsetY()]);
            e = e.GetData(a, i);
            e.Editable && (o.SetUIItemScale(new UE.Vector(e.Scale, e.Scale, e.Scale)), o
                .SetAnchorOffsetX(this.bCd.get(t)[0] + e.OffsetX), o.SetAnchorOffsetY(this.bCd.get(
                    t)[1] + e.OffsetY), o.SetUIItemAlpha(e.Alpha), o.SetHierarchyIndex(e
                    .HierarchyIndex))
        }))
    }
    static CacheTouchUiEditInitData(o, e, t) {
        var i;
        Info_1.Info.IsInTouch() && (i = ControllerHolder_1.ControllerHolder.TouchUiEditController.GetDataFacade(
            CommonTouchUiEditDataFacade_1.CommonTouchUiEditDataFacade)) && (i.SetGroup(o), this.RvC(e, t, i, (o,
            e, t, i) => {
            this.bCd.has(t) || this.bCd.set(t, [o.GetAnchorOffsetX(), o.GetAnchorOffsetY()])
        }))
    }
}(exports.TouchUiEditApplyHelper = TouchUiEditApplyHelper)
.bCd = new Map;
//# sourceMappingURL=TouchUiEditApplyHelper.js.map
