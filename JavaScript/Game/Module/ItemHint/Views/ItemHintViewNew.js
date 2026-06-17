"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ItemHintViewNew = exports.ItemHintViewNewData = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    UiViewData_1 = require("../../../Ui/Define/UiViewData"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    ItemHintItem_1 = require("./ItemHintItem"),
    ItemPriorHintItem_1 = require("./ItemPriorHintItem"),
    ListSliderControl_1 = require("./ListSliderControl");
class ItemHintViewNewData extends UiViewData_1.UiViewData {
    constructor() {
        super(...arguments), this.TitleTextId = void 0, this.CheckNext = void 0, this.ShiftItem = void 0, this
            .MaxShowCount = void 0, this.AddItemTime = void 0, this.ItemSliderTime = void 0, this.ItemShowTime =
            void 0, this.SlotResourceId = void 0, this.CheckPriorNext = void 0, this.ShiftPriorItem = void 0,
            this.PriorMaxShowCount = void 0, this.AddPriorItemTime = void 0, this.PriorItemSliderTime = void 0,
            this.PriorItemShowTime = void 0, this.PriorSlotResourceId = void 0
    }
}
exports.ItemHintViewNewData = ItemHintViewNewData;
class ItemHintViewNew extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.e0i = void 0, this.t0i = void 0, this.Pe = void 0, this.Qld = () => {
                var i = new ItemHintItem_1.ItemHintItem;
                return i.SetShiftData(this.jld), i
            }, this.Kld = () => {
                var i = new ItemPriorHintItem_1.ItemPriorHintItem;
                return i.SetShiftData(this.Xld), i
            }, this.HDe = () => {
                this.t0i && !this.t0i?.IsFinish || this.e0i && !this.e0i?.IsFinish || this.CloseMe()
            }, this.r0i = () => this.Pe?.CheckNext?.() ?? !1, this.jld = () => this.Pe?.ShiftItem?.() ?? void 0,
            this.n0i = () => this.Pe?.CheckPriorNext?.() ?? !1, this.Xld = () => this.Pe?.ShiftPriorItem?.() ??
            void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem],
            [0, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText]
        ]
    }
    OnBeforeCreate() {
        super.OnBeforeCreate(), this.Pe = this.OpenParam
    }
    OnBeforeDestroy() {
        this.e0i && (this.e0i.DestroyMe(), this.e0i = void 0), this.t0i && (this.t0i.DestroyMe(), this.t0i =
            void 0)
    }
    OnStart() {
        var i, t;
        this.r0i() || this.n0i() ? ((i = this.GetItem(2))
            ?.SetUIActive(void 0 !== this.Pe?.TitleTextId), i?.IsUIActiveSelf() && LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(3), this.Pe.TitleTextId), i = this.GetItem(1), t = this.GetItem(
            0), i.SetUIActive(!1), t.SetUIActive(!1), this.r0i() && (this.e0i = new ListSliderControl_1
                .ListSliderControl({
                    CreateProxyFunction: this.Qld,
                    ParentUi: i.GetParentAsUIItem(),
                    CheckNext: this.r0i,
                    ChildResourceId: this.Pe?.SlotResourceId ?? "UiItem_ItemListB",
                    MaxShowCount: this.Pe?.MaxShowCount,
                    AddItemTime: this.Pe?.AddItemTime,
                    ItemShowTime: this.Pe?.ItemShowTime,
                    ItemSliderTime: this.Pe?.ItemSliderTime,
                    SliderMode: 0,
                    FinishCallback: this.HDe
                }), this.e0i.DisEnableParentLayout()), this.n0i() && (this.t0i = new ListSliderControl_1
                .ListSliderControl({
                    CreateProxyFunction: this.Kld,
                    ParentUi: t.GetParentAsUIItem(),
                    CheckNext: this.n0i,
                    ChildResourceId: this.Pe?.PriorSlotResourceId ?? "UiItem_ItemListA",
                    MaxShowCount: this.Pe?.PriorMaxShowCount,
                    AddItemTime: this.Pe?.AddPriorItemTime,
                    ItemShowTime: this.Pe?.PriorItemShowTime,
                    ItemSliderTime: this.Pe?.PriorItemSliderTime,
                    SliderMode: 0,
                    FinishCallback: this.HDe
                }), this.t0i.DisEnableParentLayout())) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "ItemHint", 8, "进包列表为空, 但打开了界面!"), this.CloseMe())
    }
    OnTick(i) {
        this.t0i && this.t0i.Tick(i), this.e0i && this.e0i.Tick(i)
    }
}
exports.ItemHintViewNew = ItemHintViewNew;
//# sourceMappingURL=ItemHintViewNew.js.map
