"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemHintPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ListSliderControl_1 = require("./ListSliderControl");
class ItemHintPanel extends UiPanelBase_1.UiPanelBase {
    constructor(i) {
        super(), this.Pe = void 0, this.e0i = void 0, this.Vld = () => {
                var i = this.Pe.CreateProxyFunction();
                return i.SetShiftData(this.jld), i
            }, this.r0i = () => this.Pe?.CheckNext() ?? !1, this.jld = () => this.Pe?.ShiftItem() ?? void 0,
            this.Pe = i
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    OnBeforeDestroy() {
        this.e0i && (this.e0i.DestroyMe(), this.e0i = void 0)
    }
    OnStart() {
        var i;
        this.r0i() ? ((i = this.GetItem(0))
            ?.SetUIActive(void 0 !== this.Pe?.TitleTextId), i?.IsUIActiveSelf() && LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(1), this.Pe.TitleTextId), this.e0i = new ListSliderControl_1
            .ListSliderControl({
                CreateProxyFunction: this.Vld,
                ParentUi: this.GetItem(2),
                CheckNext: this.r0i,
                ChildTemplate: this.Pe?.ChildTemplate,
                ChildResourceId: this.Pe?.ChildResourceId,
                MaxShowCount: this.Pe?.MaxShowCount,
                AddItemTime: this.Pe?.AddItemTime,
                ItemSliderTime: this.Pe?.ItemSliderTime,
                ItemShowTime: this.Pe?.ItemShowTime,
                SliderMode: this.Pe?.SliderMode,
                TickMode: this.Pe?.TickMode,
                FinishCallback: this.Pe?.FinishCallback
            }), this.e0i.DisEnableParentLayout()) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("ItemHint", 8,
            "进包列表为空, 但打开了界面!")
    }
    OnTick(i) {
        this.e0i && this.e0i.Tick(i)
    }
}
exports.ItemHintPanel = ItemHintPanel;
//# sourceMappingURL=ItemHintPanel.js.map
